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

export async function hashPassword(password: string) {
  try {
    console.log('Hashing password...');
    // Use a consistent salt length
    const salt = randomBytes(16).toString('hex');
    const buf = (await scryptAsync(password, salt, 64)) as Buffer;
    const hashedResult = `${buf.toString('hex')}.${salt}`;
    console.log('Password hashed successfully');
    return hashedResult;
  } catch (error) {
    console.error('❌ Error hashing password:', error);
    throw new Error('Failed to hash password');
  }
}

async function verifyLegacyPassword(supplied: string, stored: string): Promise<boolean> {
  try {
    // First try direct comparison (oldest format)
    if (supplied === stored) {
      console.log('✅ Direct legacy password match');
      return true;
    }

    // Try all possible legacy formats
    const formats = [
      // Try raw scrypt with original salt
      async () => {
        if (!stored.includes('.')) return false;
        const [hash, salt] = stored.split('.');
        if (!salt || !hash) return false;
        const buf = (await scryptAsync(supplied, salt, 64)) as Buffer;
        return buf.toString('hex') === hash;
      },
      // Try hex-decoded salt
      async () => {
        if (!stored.includes('.')) return false;
        const [hash, salt] = stored.split('.');
        if (!salt || !hash) return false;
        const decodedSalt = Buffer.from(salt, 'hex');
        const buf = (await scryptAsync(supplied, decodedSalt, 64)) as Buffer;
        return buf.toString('hex') === hash;
      }
    ];

    // Try each format
    for (const format of formats) {
      if (await format()) {
        console.log('✅ Legacy password match found');
        return true;
      }
    }

    return false;
  } catch (error) {
    console.error('❌ Error verifying legacy password:', error);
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
      maxAge: 24 * 60 * 60 * 1000,
      sameSite: 'lax'
    }
  };

  app.use(session(sessionSettings));
  app.use(passport.initialize());
  app.use(passport.session());

  passport.use(
    new LocalStrategy(async (username, password, done) => {
      try {
        console.log('\n=== Login Attempt Debug ===');
        console.log('👤 Identifier (username/email/phone):', username);

        const user = await storage.getUserByIdentifier(username);
        if (!user) {
          console.log('❌ User not found');
          return done(null, false, { message: 'Invalid credentials' });
        }

        // Check if user has legacy password
        if (user.legacy_password) {
          console.log('⚠️ Legacy password detected, attempting legacy verification');
          const legacyMatch = await verifyLegacyPassword(password, user.password);

          if (legacyMatch) {
            // If legacy password matches, update to new format
            console.log('✅ Legacy password matched, updating to new format');
            const newHash = await hashPassword(password);
            await storage.updateUserPassword(user.id, newHash);
            await storage.setLegacyPasswordFlag(user.id, false);
            return done(null, user);
          }
        } else {
          // Handle normal password verification
          const [storedHash, salt] = user.password.split('.');
          if (!salt || !storedHash) {
            console.error('❌ Invalid password format');
            return done(null, false, { message: 'Invalid username or password' });
          }

          const buf = (await scryptAsync(password, salt, 64)) as Buffer;
          const suppliedHash = buf.toString('hex');

          if (suppliedHash === storedHash) {
            console.log('✅ Password match found');
            return done(null, user);
          }
        }

        console.log('❌ Password mismatch');
        return done(null, false, { message: 'Invalid username or password' });
      } catch (error) {
        console.error('❌ Login error:', error);
        return done(error);
      }
    })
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
        console.log('❌ User not found');
        return done(new Error('User not found'));
      }
      console.log('✅ User deserialized successfully');
      done(null, user);
    } catch (error) {
      console.error('❌ Deserialization error:', error);
      done(error);
    }
  });

  app.post("/api/register", async (req, res) => {
    try {
      console.log('\n=== Registration Request Debug ===');
      const { username, password, name, email, phone } = req.body;

      // Validate request body
      let userData: InsertUser;
      try {
        userData = insertUserSchema.parse({
          username,
          password,
          name,
          email,
          phone,
          role: "employee"
        });
      } catch (error) {
        if (error instanceof ZodError) {
          return res.status(400).json({ error: error.errors[0].message });
        }
        throw error;
      }

      // Check if username exists
      const existingUser = await storage.getUserByUsername(userData.username);
      if (existingUser) {
        return res.status(400).json({ error: "Username already exists" });
      }

      // Hash password and create user
      const hashedPassword = await hashPassword(userData.password);
      const user = await storage.createUser({
        username: userData.username,
        password: hashedPassword,
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
        role: userData.role
      });

      console.log('✅ User created successfully');

      // Log user in immediately
      req.login(user, (err) => {
        if (err) {
          return res.status(500).json({ error: "Failed to login after registration" });
        }
        res.status(201).json(user);
      });
    } catch (error) {
      console.error('❌ Registration error:', error);
      res.status(500).json({ error: "Registration failed" });
    }
  });

  app.post("/api/login", (req, res, next) => {
    console.log('\n=== Login Request Debug ===');
    console.log('Login attempt:', req.body.username);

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
        console.log('✅ User logged in successfully');
        return res.json(user);
      });
    })(req, res, next);
  });

  app.post("/api/logout", (req, res, next) => {
    req.logout((err) => {
      if (err) {
        return next(err);
      }
      req.session.destroy((err) => {
        if (err) {
          return next(err);
        }
        res.sendStatus(200);
      });
    });
  });

  app.get("/api/user", (req, res) => {
    if (!req.isAuthenticated()) {
      return res.sendStatus(401);
    }
    res.json(req.user);
  });
}