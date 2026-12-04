import type { Game } from "@/app/lib/schema";

const STATUS_COLORS: Record<string, string> = {
  Playing: "bg-sky-400/15 text-sky-300",
  Finished: "bg-emerald-400/15 text-emerald-300",
  Backlog: "bg-zinc-400/15 text-zinc-300",
  Dropped: "bg-rose-400/15 text-rose-300",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_COLORS[status] ?? STATUS_COLORS.Backlog}`}>
      {status}
    </span>
  );
}

export function Stars({ score }: { score: number }) {
  return (
    <span className="relative inline-block whitespace-nowrap tracking-wider" role="img" aria-label={`Nota ${score} de 5`}>
      <span className="text-line">★★★★★</span>
      <span className="absolute inset-0 overflow-hidden text-accent" style={{ width: `${score * 20}%` }}>
        ★★★★★
      </span>
    </span>
  );
}

// Capa: usa a imagem (URL ou arquivo em /public); se não carregar, fica o degradê.
export function Cover({ game, className }: { game: Game; className: string }) {
  const src = /^https?:\/\//.test(game.image) ? game.image : `/${game.image}`;
  const gradient = "linear-gradient(135deg, #3b2a8c, #16103a 60%, #6b3a5e)";
  return (
    <div
      aria-hidden
      className={`bg-cover bg-center ${className}`}
      style={{ backgroundImage: game.image ? `url(${JSON.stringify(src)}), ${gradient}` : gradient }}
    />
  );
}
