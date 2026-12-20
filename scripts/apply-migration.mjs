// Build-time database migration runner for I'm Alive.
//
// Runs during `npm run build` (locally, in CI, and on Vercel). The ONLY
// credential it uses is POSTGRES_URL_NON_POOLING / POSTGRES_URL from the
// process environment — on Vercel those are injected by the Supabase
// integration (integration-managed secrets; never read, logged, or stored
// by the repo). Without them (local dev, CI) it skips instantly.
//
// Guarantees:
//   * never prints connection strings, passwords, or URLs;
//   * NEVER fails the build — the app must ship with or without the backend;
//   * the SQL in supabase/migrations/ is idempotent, so re-running is safe.

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import pg from 'pg';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const MARKER = '[migrate]';

function sanitize(msg) {
  return String(msg)
    .replace(/postgres(ql)?:\/\/[^\s"']+/gi, '<redacted-connection-string>')
    .replace(/\bpostgres\.[a-z0-9-]+\.supabase\.co\b/gi, '<redacted-host>');
}

async function main() {
  const conn =
    process.env.POSTGRES_URL_NON_POOLING || process.env.POSTGRES_URL || '';
  if (!conn) {
    console.log(`${MARKER} skipped: no POSTGRES_URL in environment (local/CI build)`);
    return;
  }

  const dir = join(root, 'supabase', 'migrations');
  const files = readdirSync(dir)
    .filter((f) => f.endsWith('.sql'))
    .sort();

  // Strip sslmode from the URL: modern pg treats sslmode=require as
  // verify-full, which fails against the Supabase DB cert chain
  // ("self-signed certificate in certificate chain"). We pass our own ssl
  // config instead — TLS encryption on, certificate verification off.
  const parsed = new URL(conn);
  parsed.searchParams.delete('sslmode');

  const client = new pg.Client({
    connectionString: parsed.toString(),
    ssl: { rejectUnauthorized: false },
    connectionTimeoutMillis: 15_000,
  });

  try {
    await client.connect();
    for (const f of files) {
      const sql = readFileSync(join(dir, f), 'utf8');
      await client.query(sql);
      console.log(`${MARKER} applied supabase/migrations/${f} OK`);
    }
  } catch (err) {
    // Non-fatal by design: log a sanitized reason and keep building.
    console.warn(`${MARKER} failed (non-fatal): ${sanitize(err?.message ?? err)}`);
  } finally {
    await client.end().catch(() => {});
  }
}

main().catch((err) => {
  console.warn(`${MARKER} failed (non-fatal): ${sanitize(err?.message ?? err)}`);
  process.exitCode = 0;
});
