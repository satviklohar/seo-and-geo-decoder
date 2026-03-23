import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import axios from "axios";
import * as cheerio from "cheerio";
import cors from "cors";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // API Routes
  app.post("/api/seo", async (req, res) => {
    const { url } = req.body;
    if (!url) {
      return res.status(400).json({ error: "URL is required" });
    }

    try {
      const targetUrl = url.startsWith("http") ? url : `https://${url}`;
      const response = await axios.get(targetUrl, {
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
        },
        timeout: 10000,
      });

      const $ = cheerio.load(response.data);
      
      const metadata = {
        title: $("title").text() || $('meta[property="og:title"]').attr("content") || "",
        description: $('meta[name="description"]').attr("content") || $('meta[property="og:description"]').attr("content") || "",
        keywords: $('meta[name="keywords"]').attr("content") || "",
        ogImage: $('meta[property="og:image"]').attr("content") || "",
        ogType: $('meta[property="og:type"]').attr("content") || "",
        twitterCard: $('meta[name="twitter:card"]').attr("content") || "",
        canonical: $('link[rel="canonical"]').attr("href") || "",
        headings: {
          h1: $("h1").map((i, el) => $(el).text().trim()).get(),
          h2: $("h2").map((i, el) => $(el).text().trim()).get(),
        },
      };

      res.json(metadata);
    } catch (error: any) {
      console.error("SEO Fetch Error:", error.message);
      res.status(500).json({ error: "Failed to fetch or parse the URL. Make sure it's accessible and correct." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
