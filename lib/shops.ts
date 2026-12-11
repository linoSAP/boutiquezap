import fs from "node:fs";
import path from "node:path";
import type { Shop } from "./types";
import { SERVICE_WHATSAPP } from "./config";

const DIR = path.join(process.cwd(), "shops");

export function getAllShops(): Shop[] {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".json") && !f.startsWith("_"))
    .map((f) => JSON.parse(fs.readFileSync(path.join(DIR, f), "utf8")) as Shop)
    // Les boutiques de démo envoient les commandes au WhatsApp du service : un prospect qui teste t'écrit.
    .map((s) => (s.demo ? { ...s, whatsapp: SERVICE_WHATSAPP } : s));
}

export function getShop(slug: string): Shop | undefined {
  return getAllShops().find((s) => s.slug === slug);
}

