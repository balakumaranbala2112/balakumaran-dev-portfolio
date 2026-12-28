import { useEffect } from "react";

export function SEO({
  title = "Balakumaran K | Full-Stack MERN Engineer",
  description = "Balakumaran K — Full-Stack MERN Engineer building scalable React apps, REST APIs, and real-time WebSocket systems.",
}) {
  useEffect(() => {
    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && description) {
      metaDesc.setAttribute("content", description);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle && title) {
      ogTitle.setAttribute("content", title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && description) {
      ogDesc.setAttribute("content", description);
    }
  }, [title, description]);

  return null;
}
