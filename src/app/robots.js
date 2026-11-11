export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: [
          "GPTBot",
          "ChatGPT-User",
          "Google-Extended",
          "GoogleOther",
          "anthropic-ai",
          "Claude-Web",
          "ClaudeBot",
          "PerplexityBot",
          "CCBot",
          "Applebot-Extended",
          "cohere-ai",
        ],
        allow: "/",
      },
    ],
    sitemap: "https://formamun.org/sitemap.xml",
  };
}
