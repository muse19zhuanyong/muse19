// supabase/functions/10wa-hello/index.ts
// Smoke-test Edge Function for 10wa: proves the GitHub Actions -> Supabase
// deploy pipeline works. Deployed with --no-verify-jwt.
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
