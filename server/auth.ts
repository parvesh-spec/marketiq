import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Express } from "express";
import session from "express-session";
import { randomBytes, pbkdf2Sync } from "crypto";
import { storage } from "./storage";
import { User as SelectUser, insertUserSchema, type InsertUser } from "@shared/schema";
import { ZodError } from "zod";

declare global {
  namespace Express {
    interface User extends SelectUser {}
  }
}

async function hashPassword(password: string) {
  const salt = randomBytes(32).toString('hex');
  const hash = pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex');
  return `${hash}.${salt}`;
}

async function comparePasswords(supplied: string, stored: string) {
  try {
    console.log('Comparing passwords');
    console.log('Supplied password length:', supplied.length);
    console.log('Stored password format:', stored.includes('.') ? 'valid' : 'invalid');

    const [hash, salt] = stored.split('.');
    const suppliedHash = pbkdf2Sync(supplied, salt, 10000, 64, 'sha512').toString('hex');

    console.log('Comparing hashes:');
    console.log('Stored hash:', hash);
    console.log('Generated hash:', suppliedHash);

    const matches = hash === suppliedHash;
    console.log('Password match result:', matches);

    return matches;
  } catch (error) {
    console.error('Error comparing passwords:', error);
    if (error instanceof Error) {
      console.error('Error stack:', error.stack);
    }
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
      secure: false,
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000, // 24 hours
      sameSite: 'lax'
    }
  };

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

        console.log('Found user:', { 
          id: user.id,
          username: user.username,
          role: user.role,
          hasPassword: !!user.password
        });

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
        if (error instanceof Error) {
          console.error('Error stack:', error.stack);
        }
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
      if (error instanceof Error) {
        console.error('Error stack:', error.stack);
      }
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

      // Check if username exists
      const existingUser = await storage.getUserByUsername(userData.username);
      if (existingUser) {
        console.log('❌ Registration failed: Username exists:', userData.username);
        return res.status(400).json({ error: "Username already exists" });
      }

      // Hash password and create user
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