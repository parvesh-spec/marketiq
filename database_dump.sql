-- Create tables
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'employee',
    is_active BOOLEAN NOT NULL DEFAULT true
);

CREATE TABLE IF NOT EXISTS channels (
    id SERIAL PRIMARY KEY,
    uuid TEXT NOT NULL,
    name TEXT NOT NULL,
    nickname TEXT,
    subscribers INTEGER NOT NULL,
    logo TEXT NOT NULL,
    invite_link TEXT NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    user_id INTEGER NOT NULL REFERENCES users(id),
    custom_pixel_id TEXT,
    custom_access_token TEXT,
    deleted BOOLEAN NOT NULL DEFAULT false,
    template TEXT NOT NULL DEFAULT 'default'
);

CREATE TABLE IF NOT EXISTS pixel_settings (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id),
    pixel_id TEXT NOT NULL,
    access_token TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Export data
\copy users TO 'users.csv' WITH (FORMAT CSV, HEADER);
\copy channels TO 'channels.csv' WITH (FORMAT CSV, HEADER);
\copy pixel_settings TO 'pixel_settings.csv' WITH (FORMAT CSV, HEADER);

-- Import data
\copy users FROM 'users.csv' WITH (FORMAT CSV, HEADER);
\copy channels FROM 'channels.csv' WITH (FORMAT CSV, HEADER);
\copy pixel_settings FROM 'pixel_settings.csv' WITH (FORMAT CSV, HEADER);
