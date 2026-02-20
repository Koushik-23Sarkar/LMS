"use client"
import { signOut } from "next-auth/react";
import Image from "next/image";

export default function Home() {
  const handleSignOut = ()=>{
    signOut({callbackUrl:"/auth/signin"})
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <button onClick={handleSignOut}>sign out</button>
    </div>
  );
}
