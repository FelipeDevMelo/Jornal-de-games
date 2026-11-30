import { redirect } from "next/navigation";
import { isAdmin } from "@/app/lib/auth";
import LoginForm from "./LoginForm";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/");
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-8">Entrar</h1>
      <LoginForm />
    </main>
  );
}
