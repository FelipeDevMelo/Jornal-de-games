import { notFound, redirect } from "next/navigation";
import GameForm from "@/app/components/GameForm";
import { updateGame } from "@/app/actions";
import { isAdmin } from "@/app/lib/auth";
import { getGame } from "@/app/lib/games";

export default async function EditGamePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!(await isAdmin())) redirect("/login");
  const { id } = await params;
  const game = await getGame(id);
  if (!game) notFound();

  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-10">
      <h1 className="text-3xl font-bold mb-8">Editar: {game.title}</h1>
      <GameForm action={updateGame.bind(null, id)} game={game} />
    </main>
  );
}
