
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

        // If the any of the value passed is void
        if (!credentials?.email || !credentials?.password) {
          return null;
        }


        try {

          // Get the user from the DB
          const user = getUser(credentials?.email as string);


          // Check for the password
          const isPasswordValid = credentials?.password === user?.password;
          if (!isPasswordValid) {
            return null;
          }
          // SUCCESS
          console.log("Reached here and returning a user object");
          return {
            id: String(user.id),
            email: user.email,
            name: user.name,
          };
        } catch (error) {
          console.log("Error occured at Nextauth");
          return null
        }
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
