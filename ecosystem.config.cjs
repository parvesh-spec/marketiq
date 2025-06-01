module.exports = {
  apps: [{
    name: "cribonix-market",
    script: "dist/index.js",
    instances: 1,
    exec_mode: "fork",
    env: {
      NODE_ENV: "production",
      PORT: "5010",
      DATABASE_URL: "postgresql://neondb_owner:npg_XHPIF0Q3WrqL@ep-yellow-voice-a8okb4rg-pooler.eastus2.azure.neon.tech/neondb?sslmode=require",
      SESSION_SECRET: "437807389f3ec50c8297df35693c96a7a2b6971f16603f9d0ec0171d10beb534",
      CLOUDINARY_CLOUD_NAME: "da99sooy5",
      CLOUDINARY_API_KEY: "645888713255769",
      CLOUDINARY_API_SECRET: "iGvvO3_itqJCBoxPGsw0jBbGCog",
      FACEBOOK_ACCESS_TOKEN: "EAA1zI0YjjjkBOZCZCUuU672ArSsZA5AH918ZCQgzMjoTSVr3Gpnc0M0V4Q2ZAFZBPDADtdq0voVXitHNkqZA2mgr02aymH3weSQ86ZBme8pCwk3k2JuTpx8L6wDYEvkwgCR3OBmQjMV6Fd3zowZB2jwZASij04ksZBKlBi3JY02jAMljz7NYeW7aWBiZBZBOyuzJDjZAZCq5wZDZD"
    },
    watch: false,
    max_memory_restart: "1G",
    autorestart: true,
    error_file: "logs/err.log",
    out_file: "logs/out.log",
    log_date_format: "YYYY-MM-DD HH:mm Z"
  }]
};