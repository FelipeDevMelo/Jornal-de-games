"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { checkPassword, createSession, destroySession, isAdmin } from "@/app/lib/auth";
import { getGames, saveGames, slugify } from "@/app/lib/games";
import { REVIEW_FIELDS, type Game } from "@/app/lib/schema";

export type FormState = { error?: string } | undefined;

function parseForm(formData: FormData): Omit<Game, "id"> | string {
  const str = (k: string) => String(formData.get(k) ?? "").trim();
  const title = str("title");
  if (!title) return "O título é obrigatório.";
  const score = Number(str("personalScore") || 0);
  if (!Number.isFinite(score) || score < 0 || score > 5)
    return "A nota deve estar entre 0 e 5.";

  const review: Game["review"] = {};
  for (const s of REVIEW_FIELDS) {
    review[s.section] = {};
    for (const [key] of s.fields) review[s.section][key] = str(`${s.section}.${key}`);
  }
  return {
    title,
    status: str("status") || "Backlog",
    platform: str("platform"),
    finishedDate: str("finishedDate"),
    personalScore: score,
    image: str("image"),
    review,
  };
}

async function requireAdmin() {
  if (!(await isAdmin())) redirect("/login");
}

export async function login(_: FormState, formData: FormData): Promise<FormState> {
  if (!checkPassword(String(formData.get("password") ?? "")))
    return { error: "Senha incorreta." };
  await createSession();
  redirect("/");
}

export async function logout() {
  await destroySession();
  redirect("/");
}

export async function createGame(_: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const data = parseForm(formData);
  if (typeof data === "string") return { error: data };

  const games = await getGames();
  const base = slugify(data.title);
  let id = base;
  for (let i = 2; games.some((g) => g.id === id); i++) id = `${base}-${i}`;

  await saveGames([{ id, ...data }, ...games]);
  revalidatePath("/");
  redirect(`/games/${id}`);
}

export async function updateGame(id: string, _: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const data = parseForm(formData);
  if (typeof data === "string") return { error: data };

  const games = await getGames();
  if (!games.some((g) => g.id === id)) return { error: "Jogo não encontrado." };

  await saveGames(games.map((g) => (g.id === id ? { id, ...data } : g)));
  revalidatePath("/");
  revalidatePath(`/games/${id}`);
  redirect(`/games/${id}`);
}

export async function deleteGame(id: string) {
  await requireAdmin();
  const games = await getGames();
  await saveGames(games.filter((g) => g.id !== id));
  revalidatePath("/");
  redirect("/");
}
