/**
 * Configuration de iron-session pour la gestion des sessions admin.
 * Le cookie est httpOnly et signé avec SESSION_SECRET.
 */

import { SessionOptions } from "iron-session";

export interface SessionData {
  isAdmin: boolean;
}

export const sessionOptions: SessionOptions = {
  password: process.env.SESSION_SECRET as string,
  cookieName: "tc-vincennes-session",
  cookieOptions: {
    secure: process.env.NODE_ENV === "production",
    httpOnly: true,
    sameSite: "lax",
  },
};
