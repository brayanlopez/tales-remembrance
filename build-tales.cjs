const { readFileSync, writeFileSync } = require("node:fs");
const { join } = require("node:path");
const { talesEpisodes, isValidTalesEpisode } = require("./tales-episodes.js");

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function renderCard({ videoId, publishedOn, title, synopsis }) {
  return `            <article class="card" data-video-id="${videoId}" data-year="${publishedOn.slice(0, 4)}">
              <div class="card-media thumbnail">
                <img
                  class="card-image"
                  src="https://i.ytimg.com/vi/${videoId}/oardefault.jpg"
                  alt=""
                  width="1080"
                  height="1350"
                  loading="lazy"
                />
              </div>
              <div class="card-copy">
                <h3>
                  <a
                    class="card-title"
                    href="https://www.youtube.com/watch?v=${videoId}"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    ${escapeHtml(title)}
                  </a>
                </h3>
                <p>${escapeHtml(synopsis)}</p>
              </div>
            </article>`;
}

function build(checkOnly) {
  if (!Array.isArray(talesEpisodes) || !talesEpisodes.length) {
    throw new Error("The Tales catalog must contain at least one episode.");
  }

  const ids = new Set();
  for (const [index, episode] of talesEpisodes.entries()) {
    if (!isValidTalesEpisode(episode)) {
      throw new Error(
        `Invalid episode at position ${index + 1} in tales-episodes.js.`,
      );
    }
    if (ids.has(episode.videoId)) {
      throw new Error(`Duplicate video ID ${episode.videoId}.`);
    }
    ids.add(episode.videoId);
  }

  const episodes = [...talesEpisodes].sort((a, b) =>
    b.publishedOn.localeCompare(a.publishedOn),
  );
  const count = episodes.length;
  const oldestYear = episodes.at(-1).publishedOn.slice(0, 4);
  const newestYear = episodes[0].publishedOn.slice(0, 4);
  const years =
    oldestYear === newestYear ? oldestYear : `${oldestYear}–${newestYear}`;
  const seconds = episodes.reduce(
    (total, episode) => total + episode.durationSeconds,
    0,
  );
  const episodeLabel = count === 1 ? "episode" : "episodes";
  const htmlPath = join(__dirname, "tales.html");
  const html = readFileSync(htmlPath, "utf8");
  const catalog =
    /(<!-- BEGIN GENERATED EPISODES -->)\n[\s\S]*?( {12}<!-- END GENERATED EPISODES -->)/;

  if (!catalog.test(html))
    throw new Error("Missing episode markers in tales.html.");

  const updated = html
    .replace(
      catalog,
      (_, start, end) =>
        `${start}\n${episodes.map(renderCard).join("\n")}\n${end}`,
    )
    .replace(
      /(\bdata-episode-count>)\d+(?=<)/g,
      (_, start) => `${start}${count}`,
    )
    .replace(
      /(\bdata-episode-count>\d+<\/span>) episodes?\b/,
      (_, start) => `${start} ${episodeLabel}`,
    )
    .replace(
      /(id="episode-status" role="status">)[^<]*/,
      (_, start) =>
        `${start}\n            ${count} ${episodeLabel}.\n          `,
    )
    .replace(
      /(id="total-runtime">)[^<]*/,
      (_, start) => `${start}${Math.round(seconds / 60)} min`,
    )
    .replace(
      /(id="publication-years">)[^<]*/,
      (_, start) => `${start}${years}`,
    );

  if (updated === html) return;
  if (checkOnly)
    throw new Error(
      "The catalog is out of date. Run node experiments/build-tales.cjs.",
    );
  writeFileSync(htmlPath, updated);
}

try {
  build(process.argv.includes("--check"));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
