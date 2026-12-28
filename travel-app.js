(function () {
  "use strict";

  const allTrips = Array.isArray(TRAVEL_DATA) ? TRAVEL_DATA : [];
  const KOREA_AIRPORTS = {
    ICN: { code: "ICN", name: "인천공항", lat: 37.4602, lng: 126.4407 },
    GMP: { code: "GMP", name: "김포공항", lat: 37.5587, lng: 126.7945 },
    PUS: { code: "PUS", name: "김해공항", lat: 35.1795, lng: 128.9382 },
    TAE: { code: "TAE", name: "대구공항", lat: 35.8941, lng: 128.6589 }
  };

  let currentPurpose = "전체";
  let currentCountry = "전체";
  let filteredTrips = [];
  let activeIndex = -1;
  let playTimer = null;

  let cards = [];
  let spotMarkers = new Map(); // coordKey -> { marker, group }
  let activeRouteLayers = [];
  let pathBounds = null;

  // 1. 헤더 초기화
  const titleEl = document.getElementById("page-title");
  const subtitleEl = document.getElementById("page-subtitle");
  if (typeof TRAVEL_CONFIG !== "undefined") {
    if (TRAVEL_CONFIG.title) {
      titleEl.textContent = TRAVEL_CONFIG.title;
      document.title = `${TRAVEL_CONFIG.title} — 靑雲浮生記`;
    }
    if (TRAVEL_CONFIG.subtitle) {
      subtitleEl.textContent = TRAVEL_CONFIG.subtitle;
    }
  }

  // 2. 세계 지도 초기화
  const map = L.map("map", {
    zoomControl: true,
    scrollWheelZoom: true,
    worldCopyJump: true
  }).setView([25, 118], 4);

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

  const markersLayer = L.layerGroup().addTo(map);
  const routesLayer = L.layerGroup().addTo(map);
  const airportsLayer = L.layerGroup().addTo(map);

  function escapeHtml(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function coordKey(lat, lng) {
    return `${Number(lat).toFixed(4)},${Number(lng).toFixed(4)}`;
  }

  function getTripOrigin(trip) {
    return KOREA_AIRPORTS[trip.origin || "ICN"] || KOREA_AIRPORTS.ICN;
  }

  function getTripStops(trip) {
    if (Array.isArray(trip.stops) && trip.stops.length > 0) {
      return trip.stops;
    }
    return [{ name: trip.city || trip.country, lat: trip.lat, lng: trip.lng }];
  }

  function buildCurvePoints(p1, p2, bowFactor = 0.14, steps = 26) {
    const lat1 = p1[0], lng1 = p1[1];
    const lat2 = p2[0], lng2 = p2[1];
    const dLat = lat2 - lat1;
    const dLng = lng2 - lng1;
    const dist = Math.hypot(dLat, dLng);
    if (dist < 0.01) return [p1, p2];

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

  // 3. 필터 UI 구성
  const purposeFiltersEl = document.getElementById("purpose-filters");
  const countryFilterEl = document.getElementById("country-filter");
  const timelineListEl = document.getElementById("timeline-list");

  const purposeOrder = ["전체", "여행", "출장", "연수", "미상"];
  const availablePurposes = purposeOrder.filter(
    (p) => p === "전체" || allTrips.some((t) => (t.purpose || t.tag) === p)
  );

  function renderPurposeFilters() {
    purposeFiltersEl.innerHTML = "";
    availablePurposes.forEach((p) => {
      const count = p === "전체"
        ? allTrips.length
        : allTrips.filter((t) => (t.purpose || t.tag) === p).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `travel-chip-btn${p === currentPurpose ? " active" : ""}`;
      btn.textContent = `${p} (${count})`;
      btn.addEventListener("click", () => {
        stopPlayback();
        currentPurpose = p;
        renderPurposeFilters();
        applyFiltersAndRender(true);
      });
      purposeFiltersEl.appendChild(btn);
    });
  }

  function renderCountrySelect() {
    const counts = new Map();
    allTrips.forEach((t) => {
      if (!t.country) return;
      counts.set(t.country, (counts.get(t.country) || 0) + 1);
    });
    const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);

    countryFilterEl.innerHTML = "";
    const allOpt = document.createElement("option");
    allOpt.value = "전체";
    allOpt.textContent = `전체 국가 (${counts.size}개국 · ${allTrips.length}회)`;
    countryFilterEl.appendChild(allOpt);

    sorted.forEach(([country, cnt]) => {
      const opt = document.createElement("option");
      opt.value = country;
      opt.textContent = `${country} (${cnt}회)`;
      countryFilterEl.appendChild(opt);
    });

    countryFilterEl.value = currentCountry;
    countryFilterEl.addEventListener("change", () => {
      stopPlayback();
      currentCountry = countryFilterEl.value;
      applyFiltersAndRender(true);
    });
  }

  // 4. 필터 적용 및 타임라인 + 지도 마커 렌더링
  function applyFiltersAndRender(fitMap) {
    filteredTrips = allTrips.filter((t) => {
      const pMatch = currentPurpose === "전체" || (t.purpose || t.tag) === currentPurpose;
      const cMatch = currentCountry === "전체" || t.country === currentCountry;
      return pMatch && cMatch;
    });

    // 타임라인 카드 렌더링
    timelineListEl.innerHTML = "";
    cards = [];

    filteredTrips.forEach((trip, idx) => {
      const card = document.createElement("article");
      card.className = "move-card";
      card.dataset.order = trip.order ?? idx + 1;
      card.tabIndex = 0;

      const highlightsHtml = Array.isArray(trip.highlights) && trip.highlights.length > 0
        ? `<div class="highlights">${trip.highlights
            .map((h) => `<span class="highlight-chip"># ${escapeHtml(h)}</span>`)
            .join("")}</div>`
        : "";

      const tagClass = (trip.purpose || trip.tag) === "출장" ? " card-tag-business" : "";

      card.innerHTML = `
        <div class="card-meta">
          <span class="card-period">${escapeHtml(trip.period)}${trip.years ? ` · ${escapeHtml(trip.years)}` : ""}</span>
          ${trip.tag ? `<span class="card-tag${tagClass}">${escapeHtml(trip.tag)}</span>` : ""}
        </div>
        <h2 class="card-title">${escapeHtml(trip.title)}</h2>
        <div class="card-region">${escapeHtml(trip.region)}</div>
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
    });

    // 지도 마커(모든 방문 도시별 그룹화) 렌더링
    markersLayer.clearLayers();
    routesLayer.clearLayers();
    airportsLayer.clearLayers();
    activeRouteLayers = [];
    spotMarkers = new Map();

    const usedAirports = new Set();
    filteredTrips.forEach((trip) => {
      usedAirports.add(getTripOrigin(trip).code);
      if (trip.returnAirport && KOREA_AIRPORTS[trip.returnAirport]) {
        usedAirports.add(trip.returnAirport);
      }
    });

    usedAirports.forEach((code) => {
      const ap = KOREA_AIRPORTS[code];
      const apIcon = L.divIcon({
        className: "",
        html: `<div class="travel-home-dot" title="${escapeHtml(ap.name)} (${escapeHtml(ap.code)})"></div>`,
        iconSize: [10, 10],
        iconAnchor: [5, 5]
      });
      L.marker([ap.lat, ap.lng], { icon: apIcon, interactive: false, zIndexOffset: -100 })
        .bindTooltip(escapeHtml(ap.name), {
          permanent: true,
          direction: "top",
          offset: [0, -6],
          className: "city-label-tooltip airport-label"
        })
        .addTo(airportsLayer);
    });

    const groups = new Map();
    filteredTrips.forEach((trip, idx) => {
      const stops = getTripStops(trip);
      const seenInTrip = new Set();
      stops.forEach((stop) => {
        const key = coordKey(stop.lat, stop.lng);
        if (seenInTrip.has(key)) return;
        seenInTrip.add(key);

        if (!groups.has(key)) {
          groups.set(key, {
            lat: stop.lat,
            lng: stop.lng,
            label: stop.name || trip.city || trip.country,
            country: trip.country,
            tripIndices: []
          });
        }
        groups.get(key).tripIndices.push(idx);
      });
    });

    // 통계 업데이트
    const uniqueCountries = new Set(filteredTrips.map((t) => t.country).filter(Boolean));
    const totalDays = filteredTrips.reduce((acc, t) => acc + (Number(t.days) || 0), 0);
    document.getElementById("stat-countries").textContent = `${uniqueCountries.size}개국`;
    const citiesEl = document.getElementById("stat-cities");
    if (citiesEl) citiesEl.textContent = `${groups.size}곳`;
    document.getElementById("stat-trips").textContent = `${filteredTrips.length}회`;
    const daysEl = document.getElementById("stat-days");
    if (daysEl) daysEl.textContent = `${totalDays.toLocaleString()}일`;

    const allPoints = [];

    groups.forEach((group, key) => {
      allPoints.push([group.lat, group.lng]);
      const count = group.tripIndices.length;

      // 해당 도시를 방문한 여정들의 출국 공항에서 향하는 은은한 배경 곡선
      const originsForGroup = new Set(
        group.tripIndices.map((tIdx) => getTripOrigin(filteredTrips[tIdx]).code)
      );
      originsForGroup.forEach((code) => {
        const originAp = KOREA_AIRPORTS[code];
        const bgPts = buildCurvePoints([originAp.lat, originAp.lng], [group.lat, group.lng], 0.14, 22);
        L.polyline(bgPts, {
          color: "#2c5545",
          weight: 1.2,
          opacity: 0.2,
          dashArray: "4, 6",
          interactive: false
        }).addTo(routesLayer);
      });

      const tier = count >= 10 ? "tier-3" : count >= 3 ? "tier-2" : "tier-1";
      const size = count >= 10 ? 18 : count >= 3 ? 14 : 11;
      const icon = L.divIcon({
        className: "",
        html: `<div class="travel-dot-pin ${tier}" data-spot-key="${escapeHtml(key)}" title="${escapeHtml(group.label)} (${count}회)"></div>`,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
        popupAnchor: [0, -(size / 2 + 4)]
      });

      const marker = L.marker([group.lat, group.lng], { icon }).addTo(markersLayer);
      marker.bindTooltip(escapeHtml(group.label), {
        permanent: true,
        direction: "top",
        offset: [0, -(size / 2 + 3)],
        className: "city-label-tooltip"
      });

      marker.on("click", () => {
        stopPlayback();
        const posInGroup = group.tripIndices.indexOf(activeIndex);
        const nextTripIdx =
          posInGroup >= 0 && posInGroup < group.tripIndices.length - 1
            ? group.tripIndices[posInGroup + 1]
            : group.tripIndices[0];
        selectTrip(nextTripIdx, { fly: false, scroll: true });
      });

      spotMarkers.set(key, { marker, group });
    });

    if (allPoints.length > 0) {
      usedAirports.forEach((code) => {
        const ap = KOREA_AIRPORTS[code];
        allPoints.push([ap.lat, ap.lng]);
      });
      pathBounds = L.latLngBounds(allPoints);
    } else {
      pathBounds = null;
    }

    activeIndex = -1;
    if (filteredTrips.length > 0) {
      selectTrip(0, { fly: false, scroll: false, openPopup: false });
    }
    if (fitMap && pathBounds) {
      map.fitBounds(pathBounds, { padding: [44, 44] });
    }
  }

  function selectTrip(idx, options = { fly: true, scroll: true, openPopup: true }) {
    if (idx < 0 || idx >= filteredTrips.length) return;
    activeIndex = idx;

    cards.forEach((card, i) => {
      card.classList.toggle("active", i === idx);
    });

    const target = filteredTrips[idx];
    const stops = getTripStops(target);
    const activeKeys = new Set(stops.map((s) => coordKey(s.lat, s.lng)));

    document.querySelectorAll(".travel-dot-pin[data-spot-key]").forEach((pin) => {
      pin.classList.toggle("active", activeKeys.has(pin.dataset.spotKey));
    });

    spotMarkers.forEach(({ marker }, key) => {
      const tooltip = marker.getTooltip();
      if (tooltip && tooltip.getElement()) {
        tooltip.getElement().classList.toggle("active", activeKeys.has(key));
      }
    });

    // 이전 강조 경로 제거 후 출국공항 -> 도시1 -> 도시2 -> ... (필요 시 귀국공항) 순서로 연결
    activeRouteLayers.forEach((layer) => routesLayer.removeLayer(layer));
    activeRouteLayers = [];

    const originAp = getTripOrigin(target);
    const arcColor = (target.purpose || target.tag) === "출장" ? "#9a2424" : "#2c5545";
    let prevPt = [originAp.lat, originAp.lng];
    stops.forEach((stop, sIdx) => {
      const currPt = [stop.lat, stop.lng];
      const arcPts = buildCurvePoints(prevPt, currPt, sIdx === 0 ? 0.14 : 0.18, 28);
      const line = L.polyline(arcPts, {
        color: arcColor,
        weight: 2.8,
        opacity: 0.92,
        dashArray: "8, 6",
        className: "flowing-line"
      }).addTo(routesLayer);
      activeRouteLayers.push(line);
      prevPt = currPt;
    });

    if (target.returnAirport && target.returnAirport !== originAp.code && KOREA_AIRPORTS[target.returnAirport]) {
      const retAp = KOREA_AIRPORTS[target.returnAirport];
      const retPts = buildCurvePoints(prevPt, [retAp.lat, retAp.lng], 0.16, 26);
      const retLine = L.polyline(retPts, {
        color: arcColor,
        weight: 2.0,
        opacity: 0.65,
        dashArray: "4, 6"
      }).addTo(routesLayer);
      activeRouteLayers.push(retLine);
    }

    const primaryKey = coordKey(stops[0].lat, stops[0].lng);
    const primarySpot = spotMarkers.get(primaryKey);
    if (primarySpot) {
      const visitCount = primarySpot.group.tripIndices.length;
      const countLabel = visitCount > 1 ? ` · ${primarySpot.group.label} 총 ${visitCount}회` : "";
      const retLabel = target.returnAirport && KOREA_AIRPORTS[target.returnAirport]
        ? ` → ${KOREA_AIRPORTS[target.returnAirport].name} 귀국`
        : "";
      primarySpot.marker.bindPopup(`
        <div class="popup-content">
          <div class="popup-period">#${escapeHtml(target.order)} · ${escapeHtml(target.period)} (${escapeHtml(target.years)})</div>
          <div class="popup-title">${escapeHtml(target.title)}</div>
          <div class="popup-region">${escapeHtml(originAp.name)} 출발${escapeHtml(retLabel)} · ${escapeHtml(target.tag || "")}${escapeHtml(countLabel)}</div>
        </div>
      `);
      if (options.openPopup !== false) {
        primarySpot.marker.openPopup();
      }
    }

    if (options.fly) {
      if (stops.length > 1) {
        const stopBounds = L.latLngBounds(stops.map((s) => [s.lat, s.lng]));
        map.flyToBounds(stopBounds, { padding: [80, 80], maxZoom: 9, duration: 0.85 });
      } else {
        map.flyTo([stops[0].lat, stops[0].lng], 6, { duration: 0.85 });
      }
    }

    if (options.scroll && cards[idx]) {
      cards[idx].scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  // 5. 컨트롤 버튼
  const btnFitAll = document.getElementById("btn-fit-all");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const btnPlay = document.getElementById("btn-play");

  function fitAllBounds() {
    if (pathBounds) {
      map.flyToBounds(pathBounds, { padding: [44, 44], duration: 0.8 });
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
    if (filteredTrips.length === 0) return;
    stopPlayback();

    let step = activeIndex >= 0 && activeIndex < filteredTrips.length - 1 ? activeIndex : 0;
    btnPlay.textContent = "■ 재생 중지";
    btnPlay.classList.add("playing");
    selectTrip(step, { fly: true, scroll: true, openPopup: true });

    playTimer = setInterval(() => {
      step += 1;
      if (step >= filteredTrips.length) {
        stopPlayback();
        fitAllBounds();
        return;
      }
      selectTrip(step, { fly: true, scroll: true, openPopup: true });
    }, 1800);
  }

  btnFitAll.addEventListener("click", () => {
    stopPlayback();
    fitAllBounds();
  });

  btnPrev.addEventListener("click", () => {
    stopPlayback();
    if (filteredTrips.length === 0) return;
    const nextIdx = activeIndex > 0 ? activeIndex - 1 : filteredTrips.length - 1;
    selectTrip(nextIdx, { fly: true, scroll: true, openPopup: true });
  });

  btnNext.addEventListener("click", () => {
    stopPlayback();
    if (filteredTrips.length === 0) return;
    const nextIdx = activeIndex < filteredTrips.length - 1 ? activeIndex + 1 : 0;
    selectTrip(nextIdx, { fly: true, scroll: true, openPopup: true });
  });

  btnPlay.addEventListener("click", () => {
    if (playTimer !== null) {
      stopPlayback();
    } else {
      startPlayback();
    }
  });

  renderPurposeFilters();
  renderCountrySelect();
  applyFiltersAndRender(true);
})();
