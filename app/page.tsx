import Link from "next/link";
import { Cover, Stars, StatusBadge } from "@/app/components/GameMeta";
import { getGames } from "@/app/lib/games";

export default async function Home() {
  const games = await getGames();

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-12">
      <h1 className="text-4xl font-bold tracking-tight">Bem-vindo!</h1>
      <p className="mt-2 mb-10 text-muted">Diário de bordo dos jogos que passaram por aqui.</p>
      {games.length === 0 && <p className="card text-muted">Nenhum post ainda. Crie o primeiro!</p>}
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {games.map((game) => (
          <li key={game.id}>
            <Link
              href={`/games/${game.id}`}
              className="card group flex h-full flex-col overflow-hidden p-0! transition hover:-translate-y-1 hover:border-accent"
            >
              <Cover game={game} className="aspect-video" />
              <div className="flex flex-1 flex-col gap-3 p-5">
                <h2 className="text-lg font-bold leading-snug group-hover:text-accent">{game.title}</h2>
                <div className="mt-auto flex items-center justify-between gap-2">
                  <StatusBadge status={game.status} />
                  <Stars score={game.personalScore} />
                </div>
                <p className="text-sm text-muted">{game.platform}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
