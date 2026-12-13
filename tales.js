(() => {
  function hideFailedThumbnail(image) {
    if (
      image.hasAttribute("src") &&
      image.complete &&
      image.naturalWidth === 0
    ) {
      image.hidden = true;
    }
  }

  for (const image of document.querySelectorAll(".thumbnail img")) {
    image.addEventListener("error", () => {
      image.hidden = true;
    });
    hideFailedThumbnail(image);
  }

  const grid = document.getElementById("episode-grid");
  const cards = [...grid.querySelectorAll(".card")];
  const controls = document.querySelector(".controls");
  const status = document.getElementById("episode-status");
  const sortButton = document.getElementById("sort-order");
  const sortLabel = document.getElementById("sort-label");
  const sortArrow = sortButton.querySelector(".arrow");
  const filterGroup = document.getElementById("episode-filters");

  const yearCounts = new Map();
  for (const card of cards) {
    const { year } = card.dataset;
    yearCounts.set(year, (yearCounts.get(year) ?? 0) + 1);
  }

  let selectedYear = "all";
  let oldestFirst = false;
  let visibleCount = cards.length;
  const filterOptions = [
    ["all", `All ${cards.length}`],
    ...[...yearCounts].map(([year, count]) => [year, `${year} · ${count}`]),
  ];
  const filters = filterOptions.map(([year, label]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter";
    button.textContent = label;
    button.setAttribute("aria-pressed", String(year === selectedYear));
    button.addEventListener("click", () => {
      selectedYear = year;
      visibleCount = 0;

      for (const card of cards) {
        card.hidden = year !== "all" && card.dataset.year !== year;
        if (!card.hidden) visibleCount += 1;
      }

      for (const filter of filters) {
        filter.setAttribute("aria-pressed", String(filter === button));
      }

      announceResults();
    });
    return button;
  });
  filterGroup.append(...filters);

  function announceResults() {
    const label = visibleCount === 1 ? "episode" : "episodes";
    const period = selectedYear === "all" ? "" : ` from ${selectedYear}`;
    status.textContent = `${visibleCount} ${label}${period}. ${sortLabel.textContent}.`;
  }

  sortButton.addEventListener("click", () => {
    oldestFirst = !oldestFirst;
    grid.append(...(oldestFirst ? [...cards].reverse() : cards));
    sortButton.toggleAttribute("data-oldest-first", oldestFirst);
    sortLabel.textContent = oldestFirst ? "Oldest first" : "Newest first";
    sortArrow.textContent = oldestFirst ? "↑" : "↓";
    announceResults();
  });

  controls.hidden = false;

  const dialog = document.getElementById("episode-modal");
  const canOpenDialog = typeof dialog.showModal === "function";
  const modalContent = dialog.querySelector(".modal-content");
  const modalClose = document.getElementById("modal-close");
  const modalImage = document.getElementById("modal-image");
  const modalEp = document.getElementById("modal-ep");
  const modalTitle = document.getElementById("modal-title");
  const modalSynopsis = document.getElementById("modal-synopsis");
  const modalTags = document.getElementById("modal-tags");
  const modalDate = document.getElementById("modal-date");
  const modalDuration = document.getElementById("modal-duration");
  const modalLink = document.getElementById("modal-link");
  const scriptDialog = document.getElementById("script-modal");
  const scriptContent = scriptDialog.querySelector(".script-modal-content");
  const scriptButton = document.getElementById("modal-script-open");
  const scriptBack = document.getElementById("modal-script-back");
  const scriptEpisode = document.getElementById("modal-script-episode");
  const scriptOriginal = document.getElementById("modal-script-original");
  const scriptSpanish = document.getElementById("modal-script-es");
  const scriptEnglish = document.getElementById("modal-script-en");
  let lastTrigger;

  function formatDuration(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainder = String(seconds % 60).padStart(2, "0");
    return `${minutes}:${remainder}`;
  }

  function showDialog(target, scrollArea) {
    target.classList.remove("is-closing");
    target.showModal();
    scrollArea.scrollTop = 0;
    document.body.classList.add("modal-open");
  }

  function renderScreenplay(container, script, missingText) {
    let inDialogue = false;
    const text = script?.trim() || missingText;
    const paragraphs = text.split(/\r?\n/).map((source) => {
      const paragraph = document.createElement("p");
      const line = source.trim();
      paragraph.textContent = source;

      if (!line) {
        inDialogue = false;
        paragraph.setAttribute("aria-hidden", "true");
      } else if (/^(?:INT|EXT|I\/E)\./i.test(line)) {
        inDialogue = false;
        paragraph.className = "screenplay-scene";
      } else if (/^\p{Lu}[\p{Lu}\p{M}\d .’'()-]{1,28}:?$/u.test(line)) {
        inDialogue = true;
        paragraph.className = "screenplay-speaker";
      } else if (/^\(.+\)$/.test(line)) {
        paragraph.className = "screenplay-direction";
      } else if (inDialogue || /^(?:[-–—]\s+|["“].*["”]$)/.test(line)) {
        paragraph.className = "screenplay-dialogue";
      }

      return paragraph;
    });
    container.replaceChildren(...paragraphs);
  }

  function openEpisode(episode, display, trigger) {
    modalImage.hidden = false;
    modalImage.src = display.thumbnailSrc;
    hideFailedThumbnail(modalImage);
    modalImage.alt = episode.imageAlt;
    modalEp.textContent = display.badge;
    modalTitle.textContent = display.title;
    modalSynopsis.textContent = display.synopsis;
    modalTags.replaceChildren(
      ...episode.tags.map((tag) => {
        const item = document.createElement("li");
        item.textContent = tag;
        return item;
      }),
    );
    modalDate.textContent = display.date;
    modalDuration.textContent = display.duration;
    modalLink.href = display.videoUrl;
    modalLink.setAttribute("aria-label", `Watch ${display.title} on YouTube`);
    scriptEpisode.textContent = display.title;
    scriptOriginal.textContent = episode.originalTitle;
    renderScreenplay(
      scriptSpanish,
      episode.script?.es,
      "El guion original aún no está disponible.",
    );
    renderScreenplay(
      scriptEnglish,
      episode.script?.en,
      "The English translation is not available yet.",
    );
    lastTrigger = trigger;
    showDialog(dialog, modalContent);
  }

  function closeDialog(target) {
    if (!target.open || target.classList.contains("is-closing")) return;

    target.classList.add("is-closing");
    const fade = target
      .getAnimations?.()
      .find((animation) => animation.transitionProperty === "opacity");
    const finishClose = () => target.close();
    if (fade) {
      fade.finished.then(finishClose, finishClose);
    } else {
      finishClose();
    }
  }

  function bindDialogDismissal(target, closeButton, returnFocus) {
    closeButton.addEventListener("click", () => closeDialog(target));
    target.addEventListener("click", (event) => {
      if (event.target === target) closeDialog(target);
    });
    target.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeDialog(target);
    });
    target.addEventListener("close", () => {
      if (target.open) return;
      target.classList.remove("is-closing");
      if (!dialog.open && !scriptDialog.open) {
        document.body.classList.remove("modal-open");
      }
      returnFocus()?.focus({ preventScroll: true });
    });
  }

  if (
    !canOpenDialog ||
    typeof talesEpisodes === "undefined" ||
    !Array.isArray(talesEpisodes) ||
    typeof isValidTalesEpisode !== "function"
  ) {
    return;
  }

  const dateFormatter = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
  const detailsById = new Map(
    talesEpisodes
      .filter(isValidTalesEpisode)
      .map((episode) => [episode.videoId, episode]),
  );

  bindDialogDismissal(dialog, modalClose, () =>
    scriptDialog.open ? null : lastTrigger,
  );
  bindDialogDismissal(scriptDialog, scriptBack, () =>
    dialog.open ? scriptButton : lastTrigger,
  );
  scriptButton.addEventListener("click", () =>
    showDialog(scriptDialog, scriptContent),
  );

  for (const [index, card] of cards.entries()) {
    const episode = detailsById.get(card.dataset.videoId);
    if (!episode) continue;

    const link = card.querySelector(".card-title");
    const title = link.textContent.trim();
    const display = {
      title,
      synopsis: card.querySelector(".card-copy p").textContent,
      badge: `EP. ${String(index + 1).padStart(2, "0")}`,
      date: dateFormatter.format(new Date(episode.publishedOn)),
      duration: formatDuration(episode.durationSeconds),
      thumbnailSrc: card.querySelector(".card-image").getAttribute("src"),
      videoUrl: link.href,
    };
    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = link.className;
    trigger.textContent = title;
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.addEventListener("click", () =>
      openEpisode(episode, display, trigger),
    );
    link.replaceWith(trigger);
  }
})();
