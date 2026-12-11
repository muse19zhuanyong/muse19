export default {
  async fetch() {
    return Response.json({ ok: true, message: "hello from wa1", deployed_via: "github-actions" });
  },
};
