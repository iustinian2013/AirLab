
export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "https://iustinian2013.github.io",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }

    if (request.method !== "GET") {
      return Response.json({ error: "GET only" }, {
        status: 405,
        headers: cors
      });
    }

    try {
      const url = new URL(
        `https://api.sumup.com/v0.1/merchants/${encodeURIComponent(env.SUMUP_MERCHANT_CODE)}/readers/${encodeURIComponent(env.SUMUP_READER_ID)}/status`
      );

      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${env.SUMUP_API_KEY}`,
          Accept: "application/json"
        }
      });

      const data = await response.json();

      return Response.json(data, {
        status: response.status,
        headers: cors
      });
    } catch {
      return Response.json({ error: "SumUp request failed" }, {
        status: 502,
        headers: cors
      });
    }
  }
};
