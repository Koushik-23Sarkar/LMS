"use client";
import { useSession, signIn, signOut } from "next-auth/react"

export default function Component() {
  const { data: session } = useSession()
  const handleSignIn = async()=>{
    const result = await signIn('credentials',{
      email: "koushik@gmail.com",
      password: "1234"
    });
    console.log(result);
  }
  if (session) {
    return (
      <>
        Signed in as {session.user.email} <br />
        <button onClick={() => signOut()}>Sign out</button>
      </>
    )
  }
  return (
    <>
      Not signed in <br />
      <button onClick={() => handleSignIn()}>Sign in</button>
    </>
  )
}