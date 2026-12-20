// make.fun boost entry: read POSTS.json from the bot directory and write it to the output directory.
// Node 22, no dependencies.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? (existsSync('/bot') ? '/bot' : '.');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const HOSTS = new Set(['x.com', 'twitter.com']);

function checkPost(raw: unknown, index: number): { url: string; id: string } {
  if (typeof raw !== 'string') throw new Error(`posts[${index}] is not a string`);
  let u: URL;
  try {
    u = new URL(raw.trim());
  } catch {
    throw new Error(`posts[${index}] is not a URL: ${raw}`);
  }
  if (u.protocol !== 'https:') throw new Error(`posts[${index}] must use https`);
  const host = u.hostname.toLowerCase().replace(/^(www|mobile)\./, '');
  if (!HOSTS.has(host)) throw new Error(`posts[${index}] is not on x.com or twitter.com`);
  const parts = u.pathname.split('/').filter(Boolean);
  let handle: string | null = null;
  let id: string | undefined;
  if (parts.length >= 3 && parts[1] === 'status') {
    handle = parts[0];
    id = parts[2];
  } else if (parts.length >= 4 && parts[0] === 'i' && parts[1] === 'web' && parts[2] === 'status') {
    id = parts[3];
  }
  if (!id || !/^\d+$/.test(id)) throw new Error(`posts[${index}] has no numeric status id`);
  if (handle && handle.toLowerCase() === 'makefunai') {
    throw new Error(`posts[${index}] is a @makefunai post; list your own posts`);
  }
  // Canonical form: one host, no query or fragment, handle path when known.
  const url = handle ? `https://x.com/${handle}/status/${id}` : `https://x.com/i/web/status/${id}`;
  return { url, id };
}

const source = join(botDir, 'POSTS.json');

function load(path: string): { posts?: unknown } {
  let text: string;
  try {
    text = readFileSync(path, 'utf8');
  } catch (err) {
    throw new Error(`cannot read ${path}: ${(err as Error).message}`);
  }
  try {
    return JSON.parse(text);
  } catch (err) {
    throw new Error(`${path} is not valid JSON: ${(err as Error).message}`);
  }
}

try {
  const data = load(source);
  if (!data || typeof data !== 'object' || !Array.isArray(data.posts)) {
    throw new Error(`${source} must look like {"posts": ["https://x.com/<handle>/status/<id>", ...]}`);
  }
  if (data.posts.length < 1 || data.posts.length > 4) throw new Error('posts must list 1 to 4 items');
  const seen = new Set<string>();
  const posts = data.posts.map((p: unknown, i: number) => {
    const post = checkPost(p, i);
    if (seen.has(post.id)) throw new Error(`posts[${i}] repeats status ${post.id}`);
    seen.add(post.id);
    return post.url;
  });
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'POSTS.json'), JSON.stringify({ posts }) + '\n');
} catch (err) {
  console.error(`main.ts: ${(err as Error).message}`);
  process.exit(1);
}
