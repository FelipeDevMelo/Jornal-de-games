import Link from "next/link";
import { notFound } from "next/navigation";
import { deleteGame } from "@/app/actions";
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
  return (
    <main className="p-8 font-sans">
      <nav className="flex items-center gap-4 mb-6">
        <Link href="/" className="underline">← Voltar</Link>
        {admin && (
          <>
            <Link href={`/games/${id}/edit`} className="underline">Editar</Link>
            <form action={deleteGame.bind(null, id)}>
              <button type="submit" className="text-red-500 underline">Excluir</button>
            </form>
          </>
        )}
      </nav>
      <h1 className="text-3xl font-bold uppercase mb-2">{game.title}</h1>
      <p className="text-zinc-400 mb-8">
        {game.status} · {game.platform} · {game.finishedDate} · {game.personalScore}/5
      </p>

      {REVIEW_FIELDS.slice(0, 3).map((s, i) => (
        <section key={s.section} className="mb-6">
          <h2 className="text-xl font-bold text-zinc-400 mb-3">
            {i + 1}. {s.label}
          </h2>
          {s.fields.map(([key, label]) =>
            r?.[s.section]?.[key] ? (
              <p key={key} className="mb-2">
                {label}: <strong>{r[s.section][key]}</strong>
              </p>
            ) : null,
          )}
        </section>
      ))}

      <section className="grid grid-cols-2 gap-6 mt-12">
        <div className="text-emerald-950 p-3 bg-emerald-100 rounded-lg border-emerald-200 border-2">
          <h3 className="font-bold">Bug report</h3>
          <p>{r?.gameDevVerdict?.bugReport}</p>
        </div>
        <div className="text-amber-950 p-3 bg-amber-100 rounded-lg border-amber-200 border-2">
          <h3 className="font-bold">Golden ticket</h3>
          <p>{r?.gameDevVerdict?.goldenTicket}</p>
        </div>
      </section>
    </main>
  );
}
