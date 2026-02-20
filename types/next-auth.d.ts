import "next-auth";
import { DefaultSession } from "next-auth";
declare module "next-auth" {
  interface User {
    // extend the User type which is given by "next-auth"
    _id?: string;
    name: string;
  }
  interface Session {
    user: {
        _id?: string
        name?: string | null
    } & DefaultSession['user']
  }
}


declare module 'next-auth/jwt' {
    interface JWT {
        _id?:string
        username?:string
    }
}
