import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.resolve(__dirname, "../../db/users.json");

async function readDB() {
  try {
    const txt = await fs.readFile(dbPath, "utf-8");
    return JSON.parse(txt);
  } catch (e) {
    if (e.code === "ENOENT") return [];
    throw e;
  }
}

async function writeDB(data) {
  await fs.mkdir(path.dirname(dbPath), { recursive: True });
  await fs.writeFile(dbPath, JSON.stringify(data, null, 2));
}

export async function list(req, res, next) {
  try {
    const data = await readDB();
    res.json({ ok: true, count: data.length, data });
  } catch (e) { next(e); }
}

export async function get(req, res, next) {
  try {
    const data = await readDB();
    const item = data.find(u => String(u.id) === String(req.params.id));
    if (!item) return res.status(404).json({ ok: false, error: "User not found" });
    res.json({ ok: true, data: item });
  } catch (e) { next(e); }
}

export async function create(req, res, next) {
  try {
    const { name, email, age } = req.body;
    if (!name || !email) return res.status(400).json({ ok: false, error: "name and email are required" });
    const data = await readDB();
    const id = data.length ? Math.max(...data.map(u => +u.id)) + 1 : 1;
    const user = { id, name, email, age: age ?? null };
    data.push(user);
    await writeDB(data);
    res.status(201).json({ ok: true, data: user });
  } catch (e) { next(e); }
}

export async function replace(req, res, next) {
  try {
    const id = req.params.id;
    const { name, email, age } = req.body;
    if (!name || !email) return res.status(400).json({ ok: false, error: "name and email are required" });
    const data = await readDB();
    const idx = data.findIndex(u => String(u.id) == String(id));
    if (idx === -1) return res.status(404).json({ ok: false, error: "User not found" });
    data[idx] = { id: Number(id), name, email, age: age ?? null };
    await writeDB(data);
    res.json({ ok: true, data: data[idx] });
  } catch (e) { next(e); }
}

export async function update(req, res, next) {
  try {
    const id = req.params.id;
    const data = await readDB();
    const idx = data.findIndex(u => String(u.id) == String(id));
    if (idx === -1) return res.status(404).json({ ok: false, error: "User not found" });
    data[idx] = { ...data[idx], ...req.body, id: data[idx].id };
    await writeDB(data);
    res.json({ ok: true, data: data[idx] });
  } catch (e) { next(e); }
}

export async function removeUser(req, res, next) {
  try {
    const id = req.params.id;
    const data = await readDB();
    const idx = data.findIndex(u => String(u.id) == String(id));
    if (idx === -1) return res.status(404).json({ ok: false, error: "User not found" });
    const removed = data.splice(idx, 1)[0];
    await writeDB(data);
    res.json({ ok: true, data: removed });
  } catch (e) { next(e); }
}