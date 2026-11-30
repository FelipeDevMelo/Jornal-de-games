import Link from "next/link";
import { isAdmin } from "@/app/lib/auth";
import { logout } from "@/app/actions";
import { getGames } from "@/app/lib/games";

export default async function Home() {
  const games = await getGames();
  const admin = await isAdmin();

  return (
    <main className="p-8">
      <header className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="font-bold border rounded p-2">CL</div>
          <div>
            <h3 className="font-bold">Captain&apos;s Log</h3>
            <h6 className="text-sm text-zinc-400">Personal Game Journal</h6>
          </div>
        </div>
        {admin ? (
          <div className="flex items-center gap-4">
            <Link href="/games/new" className="rounded bg-emerald-600 px-4 py-2 font-bold text-white">
              + Novo post
            </Link>
            <form action={logout}>
              <button type="submit" className="underline">Sair</button>
            </form>
          </div>
        ) : (
          <Link href="/login" className="underline">Entrar</Link>
        )}
      </header>
      <h1 className="text-2xl font-bold mb-4">Bem-vindo!</h1>
      {games.length === 0 && <p>Nenhum post ainda. Crie o primeiro!</p>}
      <ul className="flex flex-col gap-2">
        {games.map((game) => (
          <li key={game.id}>
            <Link href={`/games/${game.id}`} className="underline">
              {game.title}
            </Link>{" "}
            <span className="text-sm text-zinc-400">
              {game.status} · {game.platform} · {game.personalScore}/5
            </span>
          </li>
        ))}
      </ul>
    </main>
  );
}
