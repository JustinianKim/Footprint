(function () {
  "use strict";

  const trips = Array.isArray(TRAVEL_DATA) ? TRAVEL_DATA : [];
  let activeIndex = trips.length > 0 ? 0 : -1;
  let playTimer = null;

  const markers = [];
  const cards = [];

  // 1. 헤더 및 통계 초기화
  const titleEl = document.getElementById("page-title");
  const subtitleEl = document.getElementById("page-subtitle");
  if (typeof TRAVEL_CONFIG !== "undefined") {
    if (TRAVEL_CONFIG.title) {
      titleEl.textContent = TRAVEL_CONFIG.title;
      document.title = TRAVEL_CONFIG.title;
    }
    if (TRAVEL_CONFIG.subtitle) {
      subtitleEl.textContent = TRAVEL_CONFIG.subtitle;
    }
  }

  const uniqueCountries = new Set(trips.map((t) => t.country).filter(Boolean));
  document.getElementById("stat-countries").textContent = `${uniqueCountries.size}개국`;
  document.getElementById("stat-trips").textContent = `${trips.length}회`;

  // 2. 세계 지도 초기화
  const map = L.map("map", {
    zoomControl: true,
    scrollWheelZoom: true,
    worldCopyJump: true
  }).setView([25, 100], 3);

  const osmLayer = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19
  });

  const esriLayer = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
    {
      attribution: "Tiles &copy; Esri",
      maxZoom: 19
    }
  );

  osmLayer.addTo(map);
  L.control.layers(
    {
      "OpenStreetMap": osmLayer,
      "Esri 지도": esriLayer
    },
    null,
    { position: "topright" }
  ).addTo(map);

  let osmErrorCount = 0;
  osmLayer.on("tileerror", () => {
    osmErrorCount += 1;
    if (osmErrorCount >= 3 && map.hasLayer(osmLayer)) {
      map.removeLayer(osmLayer);
      esriLayer.addTo(map);
    }
  });

  // 3. 이동 경로 선
  const latLngs = trips.map((t) => [t.lat, t.lng]);
  let pathBounds = null;

  if (latLngs.length > 1) {
    const routeLine = L.polyline(latLngs, {
      color: "#2c5545",
      weight: 2.5,
      opacity: 0.78,
      dashArray: "7, 6"
    }).addTo(map);
    pathBounds = routeLine.getBounds();
  } else if (latLngs.length === 1) {
    pathBounds = L.latLngBounds(latLngs);
  }

  // 4. 타임라인 카드 & 마커
  const timelineListEl = document.getElementById("timeline-list");

  function escapeHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  trips.forEach((trip, idx) => {
    const card = document.createElement("article");
    card.className = "move-card";
    card.dataset.order = trip.order ?? idx + 1;
    card.tabIndex = 0;

    const imageHtml = trip.image
      ? `<img class="card-image" src="${escapeHtml(trip.image)}" alt="${escapeHtml(trip.title)}" loading="lazy" />`
      : "";

    const highlightsHtml = Array.isArray(trip.highlights) && trip.highlights.length > 0
      ? `<div class="highlights">${trip.highlights
          .map((h) => `<span class="highlight-chip"># ${escapeHtml(h)}</span>`)
          .join("")}</div>`
      : "";

    card.innerHTML = `
      <div class="card-meta">
        <span class="card-period">${escapeHtml(trip.period)}${trip.years ? ` · ${escapeHtml(trip.years)}` : ""}</span>
        ${trip.tag ? `<span class="card-tag">${escapeHtml(trip.tag)}</span>` : ""}
      </div>
      <h2 class="card-title">${escapeHtml(trip.title)}</h2>
      <div class="card-region">${escapeHtml(trip.region)}</div>
      ${imageHtml}
      ${trip.summary ? `<p class="card-summary">${escapeHtml(trip.summary)}</p>` : ""}
      ${highlightsHtml}
    `;

    card.addEventListener("click", () => {
      stopPlayback();
      selectTrip(idx, { fly: true, scroll: false });
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        stopPlayback();
        selectTrip(idx, { fly: true, scroll: false });
      }
    });

    timelineListEl.appendChild(card);
    cards.push(card);

    const icon = L.divIcon({
      className: "",
      html: `<div class="custom-pin current" data-pin-idx="${idx}">${trip.order ?? idx + 1}</div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
      popupAnchor: [0, -14]
    });

    const marker = L.marker([trip.lat, trip.lng], { icon }).addTo(map);
    marker.bindPopup(`
      <div class="popup-content">
        <div class="popup-period">${escapeHtml(trip.period)}</div>
        <div class="popup-title">${escapeHtml(trip.title)}</div>
        <div class="popup-region">${escapeHtml(trip.region)}</div>
      </div>
    `);

    marker.on("click", () => {
      stopPlayback();
      selectTrip(idx, { fly: false, scroll: true });
    });

    markers.push(marker);
  });

  function selectTrip(idx, options = { fly: true, scroll: true }) {
    if (idx < 0 || idx >= trips.length) return;
    activeIndex = idx;

    cards.forEach((card, i) => {
      card.classList.toggle("active", i === idx);
    });

    document.querySelectorAll(".custom-pin").forEach((pin) => {
      const pinIdx = Number(pin.dataset.pinIdx);
      pin.classList.toggle("active", pinIdx === idx);
    });

    const target = trips[idx];
    const targetMarker = markers[idx];

    if (options.fly) {
      map.flyTo([target.lat, target.lng], 8, { duration: 1.0 });
    }

    if (targetMarker) {
      targetMarker.openPopup();
    }

    if (options.scroll && cards[idx]) {
      cards[idx].scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  const btnFitAll = document.getElementById("btn-fit-all");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const btnPlay = document.getElementById("btn-play");

  function fitAllBounds() {
    if (pathBounds) {
      map.flyToBounds(pathBounds, { padding: [50, 50], duration: 0.9 });
    }
  }

  function stopPlayback() {
    if (playTimer !== null) {
      clearInterval(playTimer);
      playTimer = null;
      btnPlay.textContent = "▶ 발자취 재생";
      btnPlay.classList.remove("playing");
    }
  }

  function startPlayback() {
    if (trips.length === 0) return;
    stopPlayback();

    let step = 0;
    btnPlay.textContent = "■ 재생 중지";
    btnPlay.classList.add("playing");
    selectTrip(step, { fly: true, scroll: true });

    playTimer = setInterval(() => {
      step += 1;
      if (step >= trips.length) {
        stopPlayback();
        fitAllBounds();
        return;
      }
      selectTrip(step, { fly: true, scroll: true });
    }, 2600);
  }

  btnFitAll.addEventListener("click", () => {
    stopPlayback();
    fitAllBounds();
  });

  btnPrev.addEventListener("click", () => {
    stopPlayback();
    const nextIdx = activeIndex > 0 ? activeIndex - 1 : trips.length - 1;
    selectTrip(nextIdx, { fly: true, scroll: true });
  });

  btnNext.addEventListener("click", () => {
    stopPlayback();
    const nextIdx = activeIndex < trips.length - 1 ? activeIndex + 1 : 0;
    selectTrip(nextIdx, { fly: true, scroll: true });
  });

  btnPlay.addEventListener("click", () => {
    if (playTimer !== null) {
      stopPlayback();
    } else {
      startPlayback();
    }
  });

  if (pathBounds) {
    map.fitBounds(pathBounds, { padding: [50, 50] });
  }
  if (trips.length > 0) {
    cards[0].classList.add("active");
    const firstPin = document.querySelector('.custom-pin[data-pin-idx="0"]');
    if (firstPin) firstPin.classList.add("active");
  }
})();
