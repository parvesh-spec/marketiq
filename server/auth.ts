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
    const salt = randomBytes(16).toString('hex');
    const buf = (await scryptAsync(password, salt, 64)) as Buffer;
    const hashedResult = `${buf.toString('hex')}.${salt}`;
    console.log('Password hashed successfully:', {
      saltLength: salt.length,
      hashedLength: buf.length,
      format: 'hex_hash.salt'
    });
    return hashedResult;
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
    console.log('\n=== Password Comparison Debug ===');
    console.log('Stored password format:', stored.includes('.') ? 'valid (hash.salt)' : 'invalid');

    const [hashed, salt] = stored.split('.');
    console.log('Salt length:', salt?.length);
    console.log('Hash length:', hashed?.length);

    if (!salt || !hashed) {
      console.error('❌ Invalid stored password format');
      return false;
    }

    const hashedBuf = Buffer.from(hashed, 'hex');
    const suppliedBuf = (await scryptAsync(supplied, salt, 64)) as Buffer;
    const isMatch = hashedBuf.equals(suppliedBuf);

    console.log('Password verification result:', {
      isMatch,
      suppliedLength: suppliedBuf.length,
      storedLength: hashedBuf.length
    });

    return isMatch;
  } catch (error) {
    console.error('❌ Error comparing passwords:', error);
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
        console.log('\n=== Login Attempt Debug ===');
        console.log('👤 Username:', username);

        const user = await storage.getUserByUsername(username);
        if (!user) {
          console.log('❌ User not found');
          return done(null, false, { message: 'Invalid username or password' });
        }

        console.log('User found:', {
          id: user.id,
          username: user.username,
          hasPassword: !!user.password
        });

        const passwordMatch = await comparePasswords(password, user.password);

        if (!passwordMatch) {
          console.log('❌ Password mismatch');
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
      done(error);
    }
  });

  // Reset password endpoint
  app.post("/api/reset-password", async (req, res) => {
    try {
      console.log('\n=== Password Reset Request ===');
      const { username, currentPassword, newPassword } = req.body;

      // Get user
      const user = await storage.getUserByUsername(username);
      if (!user) {
        console.log('❌ User not found:', username);
        return res.status(400).json({ error: "User not found" });
      }

      // Verify current password
      const isValid = await comparePasswords(currentPassword, user.password);
      if (!isValid) {
        console.log('❌ Current password verification failed');
        return res.status(400).json({ error: "Current password is incorrect" });
      }

      // Hash new password
      const hashedPassword = await hashPassword(newPassword);
      console.log('✅ New password hashed successfully');

      // Update password in database
      await storage.updateUserPassword(user.id, hashedPassword);
      console.log('✅ Password updated in database');

      res.json({ message: "Password updated successfully" });
    } catch (error) {
      console.error('❌ Password reset error:', error);
      res.status(500).json({ error: "Failed to reset password" });
    }
  });

  app.post("/api/register", async (req, res) => {
    try {
      console.log('\n=== Registration Request Debug ===');
      console.log('Registration data:', {
        username: req.body.username,
        hasPassword: !!req.body.password
      });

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
        console.log('❌ Username exists:', userData.username);
        return res.status(400).json({ error: "Username already exists" });
      }

      // Hash password and create user
      const hashedPassword = await hashPassword(userData.password);
      const user = await storage.createUser({
        username: userData.username,
        password: hashedPassword,
        role: userData.role
      });

      console.log('✅ User created successfully:', {
        id: user.id,
        username: user.username,
        role: user.role
      });

      // Log user in immediately
      req.login(user, (err) => {
        if (err) {
          console.error('❌ Auto-login failed:', err);
          return res.status(500).json({ error: "Failed to login after registration" });
        }
        console.log('✅ Auto-login successful');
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