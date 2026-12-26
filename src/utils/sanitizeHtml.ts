
import sanitizeHtml from "sanitize-html";

export function sanitizeHtmlContent(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: [
      ...sanitizeHtml.defaults.allowedTags,
      "h1",
      "h2",
      "img",
      "figure",
      "figcaption",
      "iframe",
      "video",
      "source",
      "span",
    ],

    allowedAttributes: {
      a: ["href", "name", "target", "rel"],
      img: ["src", "alt", "title", "width", "height", "loading"],
      iframe: ["src", "width", "height", "allow", "allowfullscreen"],
      video: ["src", "controls", "width", "height"],
      source: ["src", "type"],
      "*": ["class", "dir"],
    },

    allowedIframeHostnames: [
      "www.youtube.com",
      "youtube.com",
      "www.youtube-nocookie.com",
    ],

    allowedSchemes: ["http", "https", "mailto"],

    nestingLimit: 30,
  });
}
