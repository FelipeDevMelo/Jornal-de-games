import { redirect } from "next/navigation";
import { isAdmin } from "@/app/lib/auth";
import LoginForm from "./LoginForm";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/");
  return (
    <main className="card mx-auto mt-16 w-[calc(100%-3rem)] max-w-sm">
      <h1 className="text-3xl font-bold mb-6">Entrar</h1>
      <LoginForm />
    </main>
  );
}
