"use client";

import { useActionState } from "react";
import { login } from "@/app/actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined);
  return (
    <form action={action} className="flex flex-col gap-4 ">
      <label>
        Senha
        <input
          type="password"
          name="password"
          required
          autoFocus
          className="field"
        />
      </label>
      {state?.error && <p className="text-rose-300">{state.error}</p>}
      <button
        type="submit"
        disabled={pending}
        className="btn-primary"
      >
        {pending ? "Entrando..." : "Entrar"}
      </button>
    </form>
  );
}
