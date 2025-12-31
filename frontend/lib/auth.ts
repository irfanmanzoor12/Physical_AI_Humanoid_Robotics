import { betterAuth } from "better-auth";
import { Pool } from "postgres";

// Database connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Extended user schema with AI/robotics background fields
export const auth = betterAuth({
  database: {
    provider: "postgres",
    url: process.env.DATABASE_URL!,
  },
  emailAndPassword: {
    enabled: true,
  },
  user: {
    // Additional fields for personalization
    additionalFields: {
      aiLevel: {
        type: "string",
        required: false,
        defaultValue: "beginner",
      },
      roboticsBackground: {
        type: "string",
        required: false,
        defaultValue: "none",
      },
      preferredLanguage: {
        type: "string",
        required: false,
        defaultValue: "en",
      },
    },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // 1 day
  },
  secret: process.env.BETTER_AUTH_SECRET!,
  baseURL: process.env.BETTER_AUTH_URL!,
});

export type Session = typeof auth.$Infer.Session;
export type User = typeof auth.$Infer.User;
