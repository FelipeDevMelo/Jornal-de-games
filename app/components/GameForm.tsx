"use client";

import { useActionState } from "react";
import Link from "next/link";
import { REVIEW_FIELDS, STATUSES, type Game } from "@/app/lib/schema";
import type { FormState } from "@/app/actions";

const input = "w-full rounded border border-zinc-400 bg-transparent p-2";

export default function GameForm({
  action,
  game,
}: {
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  game?: Game;
}) {
  const [state, formAction, pending] = useActionState(action, undefined);

  return (
    <form action={formAction} className="flex flex-col gap-4 max-w-2xl">
      <label>
        Título *
        <input name="title" required defaultValue={game?.title} className={input} />
      </label>
      <div className="grid grid-cols-2 gap-4">
        <label>
          Status
          <select name="status" defaultValue={game?.status ?? "Backlog"} className={input}>
            {STATUSES.map((s) => (
              <option key={s} value={s} className="text-black">{s}</option>
            ))}
          </select>
        </label>
        <label>
          Plataforma
          <input name="platform" defaultValue={game?.platform} className={input} />
        </label>
        <label>
          Data de conclusão
          <input type="date" name="finishedDate" defaultValue={game?.finishedDate} className={input} />
        </label>
        <label>
          Nota (0–5)
          <input type="number" name="personalScore" min={0} max={5} step={0.5}
            defaultValue={game?.personalScore ?? 0} className={input} />
        </label>
      </div>
      <label>
        Imagem (URL ou nome do arquivo)
        <input name="image" defaultValue={game?.image} className={input} />
      </label>

      {REVIEW_FIELDS.map((s) => (
        <fieldset key={s.section} className="flex flex-col gap-3 border border-zinc-400 rounded p-4">
          <legend className="px-2 font-bold">{s.label}</legend>
          {s.fields.map(([key, label]) => (
            <label key={key}>
              {label}
              <textarea
                name={`${s.section}.${key}`}
                rows={3}
                defaultValue={game?.review?.[s.section]?.[key]}
                className={input}
              />
            </label>
          ))}
        </fieldset>
      ))}

      {state?.error && <p className="text-red-500">{state.error}</p>}
      <div className="flex gap-4">
        <button type="submit" disabled={pending}
          className="rounded bg-emerald-600 px-4 py-2 font-bold text-white disabled:opacity-50">
          {pending ? "Salvando..." : "Salvar"}
        </button>
        <Link href={game ? `/games/${game.id}` : "/"} className="px-4 py-2 underline">
          Cancelar
        </Link>
      </div>
    </form>
  );
}
