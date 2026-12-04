"use client";

import { useActionState } from "react";
import Link from "next/link";
import { REVIEW_FIELDS, STATUSES, type Game } from "@/app/lib/schema";
import type { FormState } from "@/app/actions";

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
        <input name="title" required defaultValue={game?.title} className="field" />
      </label>
      <div className="grid grid-cols-2 gap-4">
        <label>
          Status
          <select name="status" defaultValue={game?.status ?? "Backlog"} className="field">
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          Plataforma
          <input name="platform" defaultValue={game?.platform} className="field" />
        </label>
        <label>
          Data de conclusão
          <input type="date" name="finishedDate" defaultValue={game?.finishedDate} className="field" />
        </label>
        <label>
          Nota (0–5)
          <input type="number" name="personalScore" min={0} max={5} step={0.5}
            defaultValue={game?.personalScore ?? 0} className="field" />
        </label>
      </div>
      <label>
        Imagem (URL ou nome do arquivo)
        <input name="image" defaultValue={game?.image} className="field" />
      </label>

      {REVIEW_FIELDS.map((s) => (
        <fieldset key={s.section} className="flex flex-col gap-3 card">
          <legend className="px-2 font-bold text-accent">{s.label}</legend>
          {s.fields.map(([key, label]) => (
            <label key={key}>
              {label}
              <textarea
                name={`${s.section}.${key}`}
                rows={3}
                defaultValue={game?.review?.[s.section]?.[key]}
                className="field"
              />
            </label>
          ))}
        </fieldset>
      ))}

      {state?.error && <p className="text-rose-300">{state.error}</p>}
      <div className="flex gap-4">
        <button type="submit" disabled={pending}
          className="btn-primary">
          {pending ? "Salvando..." : "Salvar"}
        </button>
        <Link href={game ? `/games/${game.id}` : "/"} className="btn-ghost">
          Cancelar
        </Link>
      </div>
    </form>
  );
}
