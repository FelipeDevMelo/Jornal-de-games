import GameForm from "@/app/components/GameForm";
import { redirect } from "next/navigation";
import { isAdmin } from "@/app/lib/auth";
import { createGame } from "@/app/actions";

export default async function NewGamePage() {
  if (!(await isAdmin())) redirect("/login");
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-10">
      <h1 className="text-3xl font-bold mb-8">Novo post</h1>
      <GameForm action={createGame} />
    </main>
  );
}
