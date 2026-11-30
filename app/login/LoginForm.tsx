"use client";

import { useActionState } from "react";
import { login } from "@/app/actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined);
  return (
    <form action={action} className="flex flex-col gap-4 max-w-sm">
      <label>
        Senha
        <input
          type="password"
          name="password"
          required
          autoFocus
          className="w-full rounded border border-zinc-400 bg-transparent p-2"
        />
      </label>
      {state?.error && <p className="text-red-500">{state.error}</p>}
      <button
        type="submit"
        disabled={pending}
        className="rounded bg-emerald-600 px-4 py-2 font-bold text-white disabled:opacity-50"
      >
        {pending ? "Entrando..." : "Entrar"}
      </button>
    </form>
  );
}
