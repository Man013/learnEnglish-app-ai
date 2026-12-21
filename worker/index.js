export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return Response.json({
        status: "ok",
        service: "learnenglish-api",
        message: "Worker opérationnel"
      });
    }

    return Response.json({
      service: "LearnEnglish App AI",
      status: "ready"
    });
  }
};
