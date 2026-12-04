import Link from "next/link";
import { logout } from "@/app/actions";
import { isAdmin } from "@/app/lib/auth";

export default async function SiteHeader() {
  const admin = await isAdmin();

  return (
    <header className="border-b border-line">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-xl bg-accent font-bold text-background">
            CL
          </span>
          <span>
            <span className="block font-bold leading-tight">Captain&apos;s Log</span>
            <span className="block text-xs text-muted">Personal Game Journal</span>
          </span>
        </Link>
        {admin ? (
          <div className="flex items-center gap-2">
            <Link href="/games/new" className="btn-primary">+ Novo post</Link>
            <form action={logout}>
              <button type="submit" className="btn-ghost">Sair</button>
            </form>
          </div>
        ) : (
          <Link href="/login" className="btn-ghost">Entrar</Link>
        )}
      </div>
    </header>
  );
}
