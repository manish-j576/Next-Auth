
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
        
        console.log("Step 6: Request reached here");
        if (!credentials?.email || !credentials?.password) {
          console.log("Step 7: Retuned null as either of the value is blank");
          return null 
        }
        try{
          console.log("Step 8: Get user function called");
          // 2️⃣ User not found
          const user = await getUser(credentials?.email as string);
          console.log("Step 9: User is returend here but still to know what does it returned");
          
          if (!user) {
          console.log("Step 10: User not found to returned undefined");
          throw new Error("User not found")
        }
        console.log("4")
        // 3️⃣ Incorrect password
        const isPasswordValid = credentials?.password === user?.password;
        
        console.log("5")
        
        if (!isPasswordValid) {
          throw new Error("Incorrect password")
        }
        
        console.log("6")
        // ✅ SUCCESS
        return {
          id: String(user.id),
          email: user.email,
          name: user.name,
        };

      }catch(error){
        throw new Error("Invalid Username and Password")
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
