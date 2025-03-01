import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Express } from "express";
import session from "express-session";
import { randomBytes, scrypt } from "crypto";
import { promisify } from "util";
import { storage } from "./storage";
import { User as SelectUser, insertUserSchema, type InsertUser } from "@shared/schema";
import { ZodError } from "zod";

declare global {
  namespace Express {
    interface User extends SelectUser {}
  }
}

const scryptAsync = promisify(scrypt);

async function hashPassword(password: string) {
  try {
    const salt = randomBytes(16).toString('hex');
    const buf = (await scryptAsync(password, salt, 64)) as Buffer;
    console.log('Password hashed successfully');
    return `${buf.toString('hex')}.${salt}`;
  } catch (error) {
    console.error('Error hashing password:', error);
    if (error instanceof Error) {
      console.error('Error stack:', error.stack);
    }
    throw new Error('Failed to hash password');
  }
}

async function comparePasswords(supplied: string, stored: string) {
  try {
    const [hashed, salt] = stored.split('.');
    const hashedBuf = Buffer.from(hashed, 'hex');
    const suppliedBuf = (await scryptAsync(supplied, salt, 64)) as Buffer;
    return hashedBuf.equals(suppliedBuf);
  } catch (error) {
    console.error('Error comparing passwords:', error);
    return false;
  }
}

export function setupAuth(app: Express) {
  const sessionSettings: session.SessionOptions = {
    secret: process.env.SESSION_SECRET || randomBytes(32).toString('hex'),
    resave: true,
    saveUninitialized: true,
    store: storage.sessionStore,
    cookie: {
      secure: process.env.NODE_ENV === 'production', // Only use secure in production
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
      sameSite: 'lax',
      domain: process.env.NODE_ENV === 'production' ? '.adovamarketing.in' : undefined
    },
    name: 'telegramMarketingSession' // Custom session name
  };

  if (process.env.NODE_ENV === 'production') {
    app.set('trust proxy', 1); // Trust first proxy in production
  }

  app.use(session(sessionSettings));
  app.use(passport.initialize());
  app.use(passport.session());

  passport.use(
    new LocalStrategy(async (username, password, done) => {
      try {
        console.log('👤 Attempting login for username:', username);
        const user = await storage.getUserByUsername(username);

        if (!user) {
          console.log('❌ Login failed: User not found');
          return done(null, false, { message: 'Invalid username or password' });
        }

        const passwordMatch = await comparePasswords(password, user.password);
        console.log('Password comparison result:', passwordMatch);

        if (!passwordMatch) {
          console.log('❌ Login failed: Password mismatch');
          return done(null, false, { message: 'Invalid username or password' });
        }

        console.log('✅ Login successful:', {
          id: user.id,
          username: user.username,
          role: user.role
        });
        return done(null, user);
      } catch (error) {
        console.error('❌ Login error:', error);
        return done(error);
      }
    }),
  );

  passport.serializeUser((user, done) => {
    console.log('Serializing user:', user.id);
    done(null, user.id);
  });

  passport.deserializeUser(async (id: number, done) => {
    try {
      console.log('Deserializing user:', id);
      const user = await storage.getUser(id);
      if (!user) {
        console.log('❌ Deserialization failed: User not found');
        return done(new Error('User not found'));
      }
      console.log('✅ User deserialized successfully:', {
        id: user.id,
        username: user.username,
        role: user.role
      });
      done(null, user);
    } catch (error) {
      console.error('❌ Deserialization error:', error);
      done(error);
    }
  });

  app.post("/api/register", async (req, res) => {
    try {
      console.log('Registration request received:', req.body);

      // Validate request body
      let userData: InsertUser;
      try {
        userData = insertUserSchema.parse({
          username: req.body.username,
          password: req.body.password,
          role: "employee" // Set default role
        });
      } catch (error) {
        if (error instanceof ZodError) {
          console.error('❌ Validation error:', error.errors);
          return res.status(400).json({ error: error.errors[0].message });
        }
        throw error;
      }

      // Check if username exists with proper error handling
      try {
        const existingUser = await storage.getUserByUsername(userData.username);
        if (existingUser) {
          console.log('❌ Registration failed: Username exists:', userData.username);
          return res.status(400).json({ error: "Username already exists" });
        }
      } catch (error) {
        console.error('❌ Error checking existing user:', error);
        return res.status(500).json({ error: "Failed to check username availability" });
      }

      // Hash password and create user
      try {
        const hashedPassword = await hashPassword(userData.password);
        const user = await storage.createUser({
          username: userData.username,
          password: hashedPassword,
          role: userData.role
        });

        console.log('✅ User created successfully:', { id: user.id, username: user.username });

        // Log user in immediately
        req.login(user, (err) => {
          if (err) {
            console.error('❌ Auto-login after registration failed:', err);
            return res.status(500).json({ error: "Failed to login after registration" });
          }
          console.log('✅ User logged in after registration');
          res.status(201).json(user);
        });
      } catch (error) {
        console.error('❌ Error creating user:', error);
        return res.status(500).json({ error: "Failed to create user" });
      }
    } catch (error) {
      console.error('❌ Registration error:', error);
      res.status(500).json({ error: "Registration failed" });
    }
  });

  app.post("/api/login", (req, res, next) => {
    console.log('Login request received:', { username: req.body.username });
    passport.authenticate("local", (err: any, user: any, info: any) => {
      if (err) {
        console.error('❌ Authentication error:', err);
        return next(err);
      }
      if (!user) {
        console.log('❌ Authentication failed:', info);
        return res.status(401).json({ message: info?.message || "Invalid username or password" });
      }
      req.logIn(user, (err) => {
        if (err) {
          console.error('❌ Login error:', err);
          return next(err);
        }
        console.log('✅ User logged in successfully:', {
          id: user.id,
          username: user.username,
          role: user.role
        });
        return res.json(user);
      });
    })(req, res, next);
  });

  app.post("/api/logout", (req, res, next) => {
    console.log('Logout request received');
    req.logout((err) => {
      if (err) {
        console.error('❌ Logout error:', err);
        return next(err);
      }
      req.session.destroy((err) => {
        if (err) {
          console.error('❌ Session destroy error:', err);
          return next(err);
        }
        console.log('✅ User logged out successfully');
        res.sendStatus(200);
      });
    });
  });

  app.get("/api/user", (req, res) => {
    if (!req.isAuthenticated()) {
      console.log('❌ Unauthorized access attempt to /api/user');
      return res.sendStatus(401);
    }
    console.log('✅ User data requested:', {
      id: req.user.id,
      username: req.user.username,
      role: req.user.role
    });
    res.json(req.user);
  });
}