import { SignIn } from "@clerk/nextjs"

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-background to-muted/20">
      <div className="w-full max-w-md p-8">
        <SignIn 
          path="/citizen-auth/login/[[...sign-in]]"
          signUpUrl="/citizen-auth/register/[[...sign-up]]"
          afterSignInUrl="/citizen-dashboard"
        />
      </div>
    </div>
  )
}
