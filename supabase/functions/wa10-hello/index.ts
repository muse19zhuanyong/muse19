// supabase/functions/wa10-hello/index.ts
// Smoke-test Edge Function for 10wa: proves the GitHub Actions -> Supabase
// deploy pipeline works. Deployed with --no-verify-jwt.
// Named wa10-hello because Supabase function names must start with a letter.
Deno.serve(async (_req) => {
  return new Response(
    JSON.stringify({
      ok: true,
      message: "hello from 10wa",
      deployed_via: "github-actions",
    }),
    { headers: { "Content-Type": "application/json" } },
  );
});
