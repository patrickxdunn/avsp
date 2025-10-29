export default async (req, res) => {
  try {
    const FEED = "https://feeds.libsyn.com/41056/rss";
    const upstream = await fetch(FEED, { headers: { "user-agent": "Mozilla/5.0" } });
    const text = await upstream.text();

    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Content-Type", upstream.headers.get("content-type") || "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    res.status(200).send(text);
  } catch (err) {
    res.status(502).send("Proxy error");
  }
};
