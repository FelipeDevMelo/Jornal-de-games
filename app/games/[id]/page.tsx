import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteGame } from "@/app/actions";
import { Cover, Stars, StatusBadge } from "@/app/components/GameMeta";
import { REVIEW_FIELDS } from "@/app/lib/schema";
import { isAdmin } from "@/app/lib/auth";
import { getGame } from "@/app/lib/games";

interface GamePageProps {
  params: Promise<{
    id: string;
  }>;
}
export default async function GamePage({ params }: GamePageProps) {
  const { id } = await params;
  const game = await getGame(id);
  if (!game) notFound();

  const admin = await isAdmin();
  const r = game.review;
  const date = game.finishedDate.split("-").reverse().join("/");
  return (
    <main className="mx-auto w-full max-w-3xl px-6 py-8">
      <nav className="mb-6 flex items-center gap-2">
        <Link href="/" className="mr-auto text-sm text-muted hover:text-foreground">← Voltar</Link>
        {admin && (
          <>
            <Link href={`/games/${id}/edit`} className="btn-ghost">Editar</Link>
            <form action={deleteGame.bind(null, id)}>
              <button type="submit" className="btn-ghost text-rose-300!">Excluir</button>
            </form>
          </>
        )}
      </nav>
      <Cover game={game} className="aspect-[21/9] rounded-2xl border border-line" />
      <h1 className="mt-6 text-4xl font-bold tracking-tight">{game.title}</h1>
      <div className="mt-3 mb-10 flex flex-wrap items-center gap-3 text-sm text-muted">
        <StatusBadge status={game.status} />
        <Stars score={game.personalScore} />
        {game.platform && <span>{game.platform}</span>}
        {date && <span>{date}</span>}
      </div>

      {REVIEW_FIELDS.slice(0, 3).map((s, i) => (
        <section key={s.section} className="mb-10">
          <h2 className="mb-4 flex items-baseline gap-3 text-xl font-bold">
            <span className="font-mono text-sm text-accent">0{i + 1}</span>
            {s.label}
          </h2>
          <div className="flex flex-col gap-3">
            {s.fields.map(([key, label]) =>
              r?.[s.section]?.[key] ? (
                <div key={key} className="card">
                  <h3 className="mb-1 text-xs font-semibold uppercase tracking-widest text-muted">{label}</h3>
                  <p className="leading-relaxed">{r[s.section][key]}</p>
                </div>
              ) : null,
            )}
          </div>
        </section>
      ))}

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-5">
          <h3 className="mb-2 font-bold text-emerald-300">Bug report</h3>
          <p className="leading-relaxed">{r?.gameDevVerdict?.bugReport}</p>
        </div>
        <div className="rounded-2xl border border-amber-400/30 bg-amber-400/10 p-5">
          <h3 className="mb-2 font-bold text-amber-300">Golden ticket</h3>
          <p className="leading-relaxed">{r?.gameDevVerdict?.goldenTicket}</p>
        </div>
      </section>
    </main>
  );
}
