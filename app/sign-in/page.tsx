
import { SignIn } from "@stackframe/stack";
import Link from "next/link";
import { stackServerApp } from "@/stack/server";
import { redirect } from "next/navigation";

export default async function SignInPage() {
  const user = await stackServerApp.getUser();
  if (user) {
    redirect("/dashboard");
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-purple-500 to-yellow-600">
      <div className="uppercase text-2xl space-y-8 text-center">
        <SignIn />
      </div>
    </div>
  );
}