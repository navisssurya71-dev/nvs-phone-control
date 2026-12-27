export default {
  async fetch(request) {
    const url = new URL(request.url);

    const headers = {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers });
    }

    if (url.pathname === "/") {
      return Response.json({
        project: "NVS PHONE CONTROL",
        developer: "NVS",
        status: "Backend foundation",
        pairing: "Not implemented"
      }, { headers });
    }

    return Response.json({
      error: "Endpoint tidak ditemukan"
    }, {
      status: 404,
      headers
    });
  }
};
