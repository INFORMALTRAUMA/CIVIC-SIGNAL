import { SignIn } from "@clerk/nextjs"

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-background to-muted/20">
      <div className="w-full max-w-md p-8">
        <h1 className="mb-6 text-2xl font-bold text-center">Government Portal</h1>
        <SignIn 
          path="/gov-auth/login/[[...sign-in]]"
          signUpUrl="/gov-auth/register/[[...sign-up]]"
          afterSignInUrl="/government/dashboard"
          afterSignUpUrl="/government/dashboard"
        />
      </div>
    </div>
  )
}
