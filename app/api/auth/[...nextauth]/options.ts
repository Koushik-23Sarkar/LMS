// Providers
// Credentials
// pages
// callbacks
import CredentialsProvider from "next-auth/providers/credentials";
import { NextAuthOptions } from "next-auth";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";

// ---------------
    // Do this in separate file
    // [types/next-auth.d.ts]

  // import 'next-auth';
  // declare module 'next-auth'{
  //   interface user { // extend the User type which is given by "next-auth"
  //     _id?:string,
  //     username?:string
  //   }
  // }
// -------------


export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      id: "credentials", // these can be any name
      name: "credentials", // these can be any name

      credentials: {
        email: { label: "email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials:any, req): Promise<any>{
        // logic to handle that login/sign-up form
        console.log(credentials.email);
        console.log(credentials.password);
        try {
            const user = await prisma.user.findUnique({
              where: {email: credentials?.email}
            })
            if(!user){
              throw new Error("No user found with this email!")
            }
            const isPasswordCorrect  = await bcrypt.compare(credentials.password,user.password)
            if(isPasswordCorrect){
              return user;
            }else {
              throw new Error("Worng Password!");
            }
            // authentication 
        }catch(err:any){
            throw new Error(err)
        }

      },    
    }),
  ],
  callbacks: {
    async jwt({ token, user}) {  //<---- this "User" comes form "authorize" function of "providers". which we returned.
      if(user){
        token._id = user.id?.toString()
        token.name = user.name
      }
      return token
    },
    async session({ session, token }) {
      if(token){
        session.user._id = token._id
        session.user.name = token.name
      }
      return session
    },
  },
  pages:{
    signIn: "/auth/signin"
  },
  session:{
    strategy: "jwt"
  },
  secret: process.env.NEXTAUTH_SECRET
};

