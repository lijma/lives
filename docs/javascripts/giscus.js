// Inject giscus comment widget after page content loads
function loadGiscus() {
  // Remove any existing giscus container
  var existing = document.getElementById("giscus-container");
  if (existing) existing.remove();

  // Find MD content area
  var article = document.querySelector(".md-content__inner");
  if (!article) return;

  // Create container
  var container = document.createElement("div");
  container.id = "giscus-container";
  container.style.cssText =
    "margin-top:3rem;border-top:1px solid #e0dcd4;padding-top:2rem;";

  var label = document.createElement("p");
  label.textContent = "— 留下你的足迹 —";
  label.style.cssText =
    "color:#999;font-size:0.85em;text-align:center;margin-bottom:1.5rem;letter-spacing:0.1em;";
  container.appendChild(label);

  var script = document.createElement("script");
  script.src = "https://giscus.app/client.js";
  script.setAttribute("data-repo", "lijma/lives");
  script.setAttribute("data-repo-id", "R_kgDORa-88A");
  script.setAttribute("data-category", "Q&A");
  script.setAttribute("data-category-id", "DIC_kwDORa-88M4C3ZP_");
  script.setAttribute("data-mapping", "pathname");
  script.setAttribute("data-strict", "0");
  script.setAttribute("data-reactions-enabled", "1");
  script.setAttribute("data-emit-metadata", "0");
  script.setAttribute("data-input-position", "bottom");
  script.setAttribute("data-theme", "preferred_color_scheme");
  script.setAttribute("data-lang", "zh-CN");
  script.setAttribute("data-loading", "lazy");
  script.setAttribute("crossorigin", "anonymous");
  script.async = true;

  container.appendChild(script);
  article.appendChild(container);
}

// MkDocs Material SPA navigation: reload on each page change
document.addEventListener("DOMContentLoaded", loadGiscus);
document$.subscribe(loadGiscus);
