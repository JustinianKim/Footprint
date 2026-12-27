(function () {
  "use strict";

  const moves = Array.isArray(MOVES_DATA) ? MOVES_DATA : [];
  let activeIndex = moves.length > 0 ? 0 : -1;
  let playTimer = null;

  const markers = [];
  const cards = [];

  // 1. 헤더 및 통계 초기화
  const titleEl = document.getElementById("page-title");
  const subtitleEl = document.getElementById("page-subtitle");
  if (typeof PROFILE_CONFIG !== "undefined") {
    if (PROFILE_CONFIG.title) {
      titleEl.textContent = PROFILE_CONFIG.title;
      document.title = PROFILE_CONFIG.title;
    }
    if (PROFILE_CONFIG.subtitle) {
      subtitleEl.textContent = PROFILE_CONFIG.subtitle;
    }
  }

  document.getElementById("stat-places").textContent = `${moves.length}곳`;
  document.getElementById("stat-moves").textContent = `${Math.max(0, moves.length - 1)}회`;

  // 2. 지도 초기화 (기본 중심: 대한민국)
  const map = L.map("map", {
    zoomControl: true,
    scrollWheelZoom: true
  }).setView([36.5, 127.8], 7);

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

  // 3. 이동 경로 곡선 + 흐르는 점선 + 방향 화살표 그리기
  const latLngs = moves.map((m) => [m.lat, m.lng]);
  let pathBounds = null;

  function buildCurvePoints(p1, p2, bowFactor = 0.16, steps = 22) {
    const lat1 = p1[0], lng1 = p1[1];
    const lat2 = p2[0], lng2 = p2[1];
    const dLat = lat2 - lat1;
    const dLng = lng2 - lng1;
    const dist = Math.hypot(dLat, dLng);
    if (dist < 0.0005) return [p1, p2];

    const midLat = (lat1 + lat2) / 2;
    const midLng = (lng1 + lng2) / 2;
    const ctrlLat = midLat - dLng * bowFactor;
    const ctrlLng = midLng + dLat * bowFactor;

    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const u = 1 - t;
      pts.push([
        u * u * lat1 + 2 * u * t * ctrlLat + t * t * lat2,
        u * u * lng1 + 2 * u * t * ctrlLng + t * t * lng2
      ]);
    }
    return pts;
  }

  function calcAngleDeg(p1, p2) {
    const cosLat = Math.cos(((p1[0] + p2[0]) / 2) * Math.PI / 180);
    const dx = (p2[1] - p1[1]) * cosLat;
    const dy = p2[0] - p1[0];
    return (Math.atan2(dx, dy) * 180) / Math.PI;
  }

  function createArrowIcon(angleDeg, color) {
    const size = 16;
    return L.divIcon({
      className: "arrow-marker",
      html: `<svg width="${size}" height="${size}" viewBox="0 0 20 20" style="transform: rotate(${angleDeg}deg); display:block;">
        <polygon points="10,2 17,17 10,13 3,17" fill="${color}" stroke="#f4ebd7" stroke-width="1.3"/>
      </svg>`,
      iconSize: [size, size],
      iconAnchor: [size / 2, size / 2]
    });
  }

  if (latLngs.length > 1) {
    const allCurvePts = [];
    for (let i = 0; i < moves.length - 1; i++) {
      const p1 = [moves[i].lat, moves[i].lng];
      const p2 = [moves[i + 1].lat, moves[i + 1].lng];
      const dist = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      const pts = buildCurvePoints(p1, p2, 0.16, 22);
      allCurvePts.push(...pts);

      L.polyline(pts, {
        color: "#9a2424",
        weight: 2.5,
        opacity: 0.8,
        dashArray: "8, 6",
        className: "flowing-line"
      }).addTo(map);

      if (dist > 0.012) {
        const midIdx = Math.floor(pts.length / 2);
        const angle = calcAngleDeg(pts[Math.max(0, midIdx - 1)], pts[Math.min(pts.length - 1, midIdx + 1)]);
        L.marker(pts[midIdx], {
          icon: createArrowIcon(angle, "#9a2424"),
          interactive: false
        }).addTo(map);
      }
    }
    pathBounds = L.latLngBounds(allCurvePts);
  } else if (latLngs.length === 1) {
    pathBounds = L.latLngBounds(latLngs);
  }

  // 4. 타임라인 카드 & 지도 마커 생성
  const timelineListEl = document.getElementById("timeline-list");

  function escapeHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  moves.forEach((move, idx) => {
    // 카드 생성
    const card = document.createElement("article");
    card.className = `move-card${move.isCurrent ? " is-current" : ""}`;
    card.dataset.order = move.order ?? idx + 1;
    card.tabIndex = 0;

    const imageHtml = move.image
      ? `<img class="card-image" src="${escapeHtml(move.image)}" alt="${escapeHtml(move.title)}" loading="lazy" />`
      : "";

    const highlightsHtml = Array.isArray(move.highlights) && move.highlights.length > 0
      ? `<div class="highlights">${move.highlights
          .map((h) => `<span class="highlight-chip"># ${escapeHtml(h)}</span>`)
          .join("")}</div>`
      : "";

    card.innerHTML = `
      <div class="card-meta">
        <span class="card-period">${escapeHtml(move.period)}${move.years ? ` · ${escapeHtml(move.years)}` : ""}</span>
        ${move.tag ? `<span class="card-tag">${escapeHtml(move.tag)}</span>` : ""}
      </div>
      <h2 class="card-title">${escapeHtml(move.title)}</h2>
      <div class="card-region">${escapeHtml(move.region)}</div>
      ${imageHtml}
      ${move.summary ? `<p class="card-summary">${escapeHtml(move.summary)}</p>` : ""}
      ${highlightsHtml}
    `;

    card.addEventListener("click", () => {
      stopPlayback();
      selectMove(idx, { fly: true, scroll: false });
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        stopPlayback();
        selectMove(idx, { fly: true, scroll: false });
      }
    });

    timelineListEl.appendChild(card);
    cards.push(card);

    // 마커 생성
    const icon = L.divIcon({
      className: "",
      html: `<div class="custom-pin${move.isCurrent ? " current" : ""}" data-pin-idx="${idx}">${move.order ?? idx + 1}</div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
      popupAnchor: [0, -14]
    });

    const marker = L.marker([move.lat, move.lng], { icon }).addTo(map);
    marker.bindPopup(`
      <div class="popup-content">
        <div class="popup-period">${escapeHtml(move.period)}</div>
        <div class="popup-title">${escapeHtml(move.title)}</div>
        <div class="popup-region">${escapeHtml(move.region)}</div>
      </div>
    `);

    marker.on("click", () => {
      stopPlayback();
      selectMove(idx, { fly: false, scroll: true });
    });

    markers.push(marker);
  });

  // 5. 선택 상태 동기화
  function selectMove(idx, options = { fly: true, scroll: true }) {
    if (idx < 0 || idx >= moves.length) return;
    activeIndex = idx;

    cards.forEach((card, i) => {
      card.classList.toggle("active", i === idx);
    });

    document.querySelectorAll(".custom-pin").forEach((pin) => {
      const pinIdx = Number(pin.dataset.pinIdx);
      pin.classList.toggle("active", pinIdx === idx);
    });

    const targetMove = moves[idx];
    const targetMarker = markers[idx];

    if (options.fly) {
      map.flyTo([targetMove.lat, targetMove.lng], 16, {
        duration: 0.9
      });
    }

    if (targetMarker) {
      targetMarker.openPopup();
    }

    if (options.scroll && cards[idx]) {
      cards[idx].scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  // 6. 컨트롤 버튼 (전체 보기, 이전/다음, 발자취 재생)
  const btnFitAll = document.getElementById("btn-fit-all");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const btnPlay = document.getElementById("btn-play");

  function fitAllBounds() {
    if (pathBounds) {
      map.flyToBounds(pathBounds, { padding: [50, 50], duration: 0.8 });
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
    if (moves.length === 0) return;
    stopPlayback();

    let step = 0;
    btnPlay.textContent = "■ 재생 중지";
    btnPlay.classList.add("playing");
    selectMove(step, { fly: true, scroll: true });

    playTimer = setInterval(() => {
      step += 1;
      if (step >= moves.length) {
        stopPlayback();
        fitAllBounds();
        return;
      }
      selectMove(step, { fly: true, scroll: true });
    }, 2400);
  }

  btnFitAll.addEventListener("click", () => {
    stopPlayback();
    fitAllBounds();
  });

  btnPrev.addEventListener("click", () => {
    stopPlayback();
    const nextIdx = activeIndex > 0 ? activeIndex - 1 : moves.length - 1;
    selectMove(nextIdx, { fly: true, scroll: true });
  });

  btnNext.addEventListener("click", () => {
    stopPlayback();
    const nextIdx = activeIndex < moves.length - 1 ? activeIndex + 1 : 0;
    selectMove(nextIdx, { fly: true, scroll: true });
  });

  btnPlay.addEventListener("click", () => {
    if (playTimer !== null) {
      stopPlayback();
    } else {
      startPlayback();
    }
  });

  // 초기 화면: 전체 경로가 보이도록 맞춤
  if (pathBounds) {
    map.fitBounds(pathBounds, { padding: [50, 50] });
  }
  if (moves.length > 0) {
    cards[0].classList.add("active");
    const firstPin = document.querySelector('.custom-pin[data-pin-idx="0"]');
    if (firstPin) firstPin.classList.add("active");
  }
})();
