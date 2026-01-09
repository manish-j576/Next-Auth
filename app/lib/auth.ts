
import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import { getUser } from "./users";
export const {
  handlers: { GET, POST },
  auth,
  signIn,
  signOut,
} = NextAuth({
  secret: process.env.AUTH_SECRET,
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // 1️⃣ Missing credentials
        if (!credentials?.email || !credentials?.password) {
          throw new Error("MISSING_CREDENTIALS");
        }

        // 2️⃣ User not found
        const user = await getUser(credentials?.email as string);

        if (!user) {
          throw new Error("USER_NOT_FOUND");
        }

        // 3️⃣ Incorrect password
        const isPasswordValid = credentials?.password === user?.password;

        if (!isPasswordValid) {
          throw new Error("INVALID_PASSWORD");
        }

        // ✅ SUCCESS
        return {
          id: user.id,
          email: user.email,
          name: user.name,
        };
      },
    }),
    Google({
      authorization: {
        params: {
          prompt: "consent",
          access_type: "offline",
          response_type: "code",
        },
      },
    }),
  ],
});
