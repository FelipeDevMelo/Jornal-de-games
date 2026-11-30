import { promises as fs } from "fs";
import path from "path";
import type { Game } from "./schema";

const FILE = path.join(process.cwd(), "app", "data", "games.json");

export async function getGames(): Promise<Game[]> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf-8"));
  } catch {
    return [];
  }
}

export async function getGame(id: string) {
  return (await getGames()).find((g) => g.id === id);
}

export async function saveGames(games: Game[]) {
  await fs.writeFile(FILE, JSON.stringify(games, null, 2), "utf-8");
}

export function slugify(text: string) {
  return (
    text
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") || "game"
  );
}
