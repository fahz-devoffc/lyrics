export default async function handler(req, res) {
  try {
    const { q } = req.query;

    if (!q) {
      return res.status(400).json({ error: "Missing query q" });
    }

    const apiUrl = `https://api.zenitsu.web.id/api/search/lyrics?q=${encodeURIComponent(q)}`;

    const response = await fetch(apiUrl);
    const data = await response.text();

    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    res.status(200).send(data);

  } catch (err) {
    res.status(500).json({
      error: "Serverless proxy error",
      message: err.message
    });
  }
}

