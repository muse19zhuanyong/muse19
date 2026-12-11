// supabase/functions/1wa-hello/index.ts
// Smoke-test Edge Function: proves GitHub Actions -> Supabase (1wa) deploy works.
Deno.serve(async (_req) => {
  return new Response(
    JSON.stringify({ ok: true, message: "hello from 1wa", deployed_via: "github-actions" }),
    { headers: { "Content-Type": "application/json" } },
  );
});
