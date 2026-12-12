import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const STATS_PATH = path.resolve(__dirname, '../src/data/github-stats.json');
const OWNER = 'O-O1112';

async function fetchJson(url, token) {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'o-o1112-portal-sync',
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  return res.json();
}

async function main() {
  const existing = JSON.parse(fs.readFileSync(STATS_PATH, 'utf8'));
  const token = process.env.GITHUB_TOKEN || '';
  const repos = { ...existing.repos };

  for (const repoName of Object.keys(repos)) {
    try {
      const meta = await fetchJson(`https://api.github.com/repos/${OWNER}/${repoName}`, token);
      let releaseTag = repos[repoName].release;
      try {
        const rel = await fetchJson(
          `https://api.github.com/repos/${OWNER}/${repoName}/releases/latest`,
          token,
        );
        if (rel?.tag_name) releaseTag = rel.tag_name;
      } catch {
        // Keep configured release label when repo has no GitHub Releases
      }

      repos[repoName] = {
        stars: Number(meta.stargazers_count ?? repos[repoName].stars),
        updatedAt: String(meta.pushed_at ?? repos[repoName].updatedAt).slice(0, 10),
        release: releaseTag,
      };
      console.log(`Synced ${repoName}: ${repos[repoName].stars} stars, ${repos[repoName].updatedAt}`);
    } catch (err) {
      console.warn(`Skipped ${repoName}: ${err.message}`);
    }
  }

  const next = {
    syncedAt: new Date().toISOString(),
    repos,
  };
  fs.writeFileSync(STATS_PATH, JSON.stringify(next, null, 2) + '\n', 'utf8');
}

main().catch((err) => {
  console.warn(`Sync aborted safely: ${err.message}`);
});
