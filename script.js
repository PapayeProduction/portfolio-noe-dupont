/* ==========================================================================
   Noé Dupont — DaVinci Resolve Interactive Timeline & Viewer
   Catégories : clips | fictions | captation | autres
   ========================================================================== */

const INITIAL_PROJECTS = [
  // ---- CLIPS (V1) ----
  {
    id: "one-more-time",
    title: "One More Time — Daft Punk",
    year: "2026",
    category: "clips",
    categoryLabel: "Clip",
    trackLabel: "V1",
    role: "Réalisateur & Monteur",
    description: "Clip non officiel sur la musique des Daft Punk.",
    image: "one-more-time.jpg",
    youtubeId: "b8pDUfyyb6I",
    badge: "Clip",
    startPct: 1,
    widthPct: 11,
  },
  {
    id: "gourmandises",
    title: "Gourmandises — Alizée",
    year: "2026",
    category: "clips",
    categoryLabel: "Clip",
    trackLabel: "V1",
    role: "Monteur",
    description: "Clip non officiel sur la musique d'Alizée (avec Elynn Joly).",
    image: "gourmandises.jpg",
    youtubeId: "J6xCY5auatI",
    badge: "Clip",
    startPct: 13,
    widthPct: 10,
  },
  {
    id: "the-saxophonist",
    title: "The Saxophonist (REVOLV)",
    year: "2025",
    category: "clips",
    categoryLabel: "Clip",
    trackLabel: "V1",
    role: "Co-réalisateur, cadreur & monteur",
    description: "Clip officiel de REVOLV tourné en lumière naturelle.",
    image: "the-saxophonist.jpg",
    youtubeId: "q0RcGBHFGmo",
    badge: "Clip officiel",
    startPct: 24,
    widthPct: 11,
  },
  {
    id: "grace-kelly",
    title: "Grace Kelly",
    year: "2026",
    category: "clips",
    categoryLabel: "Clip",
    trackLabel: "V1",
    role: "Réalisation & Montage",
    description: "Clip musical disponible dans la playlist de mes projets.",
    image: "grace-kelly.jpg",
    youtubeId: "6zWiyPZdF7A",
    badge: "Clip",
    startPct: 36,
    widthPct: 9,
  },
  {
    id: "be-my-baby",
    title: "Be My Baby",
    year: "2026",
    category: "clips",
    categoryLabel: "Clip",
    trackLabel: "V1",
    role: "Réalisation & Montage",
    description: "Clip musical disponible dans la playlist de mes projets.",
    image: "be-my-baby.jpg",
    youtubeId: "WxnWxzDP6FM",
    badge: "Clip",
    startPct: 46,
    widthPct: 9,
  },
  {
    id: "new-soul",
    title: "New Soul — Manon Orlhiac",
    year: "2026",
    category: "clips",
    categoryLabel: "Clip",
    trackLabel: "V1",
    role: "Réalisation & Montage",
    description: "Clip musical sur New Soul avec Manon Orlhiac.",
    image: "new-soul.jpg",
    youtubeId: "ivhi6rIZL78",
    badge: "Clip",
    startPct: 56,
    widthPct: 9,
  },
  {
    id: "ta-fete",
    title: "Ta fête — Stromae",
    year: "2026",
    category: "clips",
    categoryLabel: "Clip",
    trackLabel: "V1",
    role: "Réal. Yaël Verkindt & Victoire Marie Dit Moisson",
    description: "Clip musical sur Ta fête de Stromae.",
    image: "ta-fete.jpg",
    youtubeId: "MUZ7nvBCZ3k",
    badge: "Clip",
    startPct: 66,
    widthPct: 8,
  },
  {
    id: "dis-moi",
    title: "Dis-moi",
    year: "2026",
    category: "clips",
    categoryLabel: "Clip",
    trackLabel: "V1",
    role: "Réalisation & Montage",
    description: "Clip musical disponible dans la playlist de mes projets.",
    image: "dis-moi.jpg",
    youtubeId: "MUzgOZWkKgc",
    badge: "Clip",
    startPct: 75,
    widthPct: 8,
  },
  {
    id: "funky-town",
    title: "Funky Town",
    year: "2023",
    category: "clips",
    categoryLabel: "Clip",
    trackLabel: "V1",
    role: "Réalisation & Montage",
    description: "Clip musical Love, Funk & Disco.",
    image: "love-funk-disco.jpg",
    youtubeId: "6W9u7-kNXN8",
    badge: "Clip",
    startPct: 84,
    widthPct: 8,
  },
  {
    id: "matuidi-charo",
    title: "Matuidi Charo",
    year: "2026",
    category: "clips",
    categoryLabel: "Clip",
    trackLabel: "V1",
    role: "Réalisation & Montage",
    description: "Clip musical disponible dans la playlist de mes projets.",
    image: "matuidi-charo.jpg",
    youtubeId: "_su9wSJKebM",
    badge: "Clip",
    startPct: 93,
    widthPct: 6.5,
  },

  // ---- FICTIONS (V2) ----
  {
    id: "le-temps-dune-lessive",
    title: "Le Temps d'une lessive",
    year: "2026",
    category: "fictions",
    categoryLabel: "Fiction",
    trackLabel: "V2",
    role: "2nd assistant réal. & Monteur",
    description:
      "Comédie musicale (court-métrage). Version de travail en cours de finalisation, pas encore sortie.",
    image: "le-temps-dune-lessive.jpg",
    youtubeId: "mT15e8CZmD8",
    badge: "Comédie musicale · WIP",
    isWip: true,
    startPct: 1,
    widthPct: 13,
  },
  {
    id: "karate-kid",
    title: "Karaté Kid",
    year: "2025",
    category: "fictions",
    categoryLabel: "Fiction",
    trackLabel: "V2",
    role: "Montage & Post-production",
    description: "Court-métrage — reprise de la séquence finale.",
    image: "karate.jpg",
    youtubeId: "YOZ-e30utaw",
    badge: "Court-métrage",
    startPct: 15,
    widthPct: 10,
  },
  {
    id: "scooby-doo",
    title: "Scooby-Doo",
    year: "2026",
    category: "fictions",
    categoryLabel: "Fiction",
    trackLabel: "V2",
    role: "Réalisation & Montage",
    description: "Projet scolaire où la consigne était de reprendre la séquence d'un film.",
    image: "https://i.ytimg.com/vi/kl6WtnmPTQs/hqdefault.jpg",
    youtubeId: "kl6WtnmPTQs",
    badge: "Projet scolaire",
    startPct: 26,
    widthPct: 10,
  },
  {
    id: "running-on-empty",
    title: "Running On Empty",
    year: "2025",
    category: "fictions",
    categoryLabel: "Fiction",
    trackLabel: "V2",
    role: "Réécriture · Projet L2",
    description: "Adaptation et réécriture d'une séquence du film de Sidney Lumet (1988).",
    image: "running-on-empty.jpg",
    youtubeId: "YdFCFooD-GM",
    badge: "Réécriture",
    startPct: 37,
    widthPct: 11,
  },
  {
    id: "la-mouche",
    title: "La Mouche",
    year: "2025",
    category: "fictions",
    categoryLabel: "Fiction",
    trackLabel: "V2",
    role: "Projet L2 · Réal. Lucie Cassou",
    description: "Réécriture d'une séquence librement inspirée de La Mouche de David Cronenberg.",
    image: "la-mouche.jpg",
    youtubeId: "o2VpN3SHik0",
    badge: "Réécriture",
    startPct: 49,
    widthPct: 10,
  },
  {
    id: "blues-brothers",
    title: "The Blues Brothers",
    year: "2025",
    category: "fictions",
    categoryLabel: "Fiction",
    trackLabel: "V2",
    role: "Projet L2 · Réal. Laura Mekhaneg",
    description: "Relecture musicale et rythmée d'une séquence culte des Blues Brothers de John Landis.",
    image: "blues-brothers.jpg",
    youtubeId: "RDEd1uuI0Yw",
    badge: "Réécriture",
    startPct: 60,
    widthPct: 10,
  },
  {
    id: "nikon-beaute-cachee",
    title: "Nikon — Beauté Cachée",
    year: "2026",
    category: "fictions",
    categoryLabel: "Fiction",
    trackLabel: "V2",
    role: "Participation / Montage",
    description: "Court-métrage réalisé pour le Nikon Film Festival.",
    image: "https://i.ytimg.com/vi/K7Fg-dXc2KA/hqdefault.jpg",
    youtubeId: "K7Fg-dXc2KA",
    badge: "Nikon",
    startPct: 71,
    widthPct: 10,
  },
  {
    id: "en-attendant-ton-retour",
    title: "En attendant ton retour",
    year: "2020",
    category: "fictions",
    categoryLabel: "Fiction",
    trackLabel: "V2",
    role: "Réalisation & Montage",
    description: "Court-métrage disponible dans la playlist de mes projets.",
    image: "en-attendant-ton-retour.jpg",
    youtubeId: "NTMHBPw6nq4",
    badge: "Court-métrage",
    startPct: 82,
    widthPct: 10,
  },
  {
    id: "bzzz",
    title: "Bzzz",
    year: "2023",
    category: "fictions",
    categoryLabel: "Fiction",
    trackLabel: "V2",
    role: "Réalisation & Montage",
    description: "Court-métrage disponible dans la playlist de mes projets.",
    image: "bzzz.jpg",
    youtubeId: "vYq99uDwBw0",
    badge: "Court-métrage",
    startPct: 93,
    widthPct: 6.5,
  },

  // ---- CAPTATION (V3) ----
  {
    id: "solare",
    title: "Concert 20 ans Chœurs SoLaRé",
    year: "2026",
    category: "captation",
    categoryLabel: "Captation",
    trackLabel: "V3",
    role: "Cadreur & Monteur",
    description: "Captation live multicaméra réalisée au Hangar Y pour les 20 ans des Chœurs SoLaRé.",
    image: "solare.jpg",
    youtubeId: "fCHuj4Amb0s",
    badge: "Captation live",
    startPct: 18,
    widthPct: 34,
  },

  // ---- AUTRES (V4) ----
  {
    id: "hors-pairs",
    title: "Hors Pairs — Documentaire",
    year: "2025",
    category: "autres",
    categoryLabel: "Autres",
    trackLabel: "V4",
    role: "Co-réalisateur & Monteur",
    description: "Court-métrage documentaire co-réalisé et monté en 2025.",
    image: "hors-pairs.jpg",
    youtubeId: "QvkTDwPtqZ8",
    badge: "Documentaire",
    startPct: 28,
    widthPct: 28,
  },
  {
    id: "boule-orange",
    title: "Boule Orange — VLOG",
    year: "2025",
    category: "autres",
    categoryLabel: "Autres",
    trackLabel: "V4",
    role: "Réalisation & Montage",
    description: "Vlog musical & créatif disponible dans la playlist de mes projets.",
    image: "boule-orange.jpg",
    youtubeId: "nZHVCDXE2fU",
    badge: "Vlog",
    startPct: 60,
    widthPct: 26,
  },
];

let PROJECTS = INITIAL_PROJECTS.map((p) => ({ ...p }));

const TRACK_COLORS = {
  clips: "#8b5cf6",
  fictions: "#38bdf8",
  captation: "#f59e0b",
  autres: "#e8458b",
};

const TRACK_HEADER_WIDTH = 126;
const TOTAL_TIMELINE_SECONDS = 105; // 01:45

function formatTC(totalSeconds) {
  const safe = Math.max(0, totalSeconds);
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = Math.floor(safe % 60);
  const frames = Math.floor((safe % 1) * 24);
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(hrs)}:${pad(mins)}:${pad(secs)}:${pad(frames)}`;
}

function pctToTC(pct) {
  return formatTC((Math.max(0, Math.min(100, pct)) / 100) * TOTAL_TIMELINE_SECONDS);
}

// ==========================================================================
// Scroll Timecode in Header
// ==========================================================================
const scrollTimecode = document.getElementById("scrollTimecode");
window.addEventListener("scroll", () => {
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
  scrollTimecode.textContent = formatTC(3600 + ratio * 134);
});

// ==========================================================================
// DaVinci Resolve Interactive Timeline & Viewer
// ==========================================================================
const trackClips = document.getElementById("trackClips");
const trackFictions = document.getElementById("trackFictions");
const trackCaptation = document.getElementById("trackCaptation");
const trackAutres = document.getElementById("trackAutres");
const trackAudio = document.getElementById("trackAudio");
const rulerTicks = document.getElementById("rulerTicks");
const nleCanvas = document.getElementById("nleCanvas");
const playhead = document.getElementById("playhead");
const playheadCap = document.getElementById("playheadCap");
const tlTimecode = document.getElementById("tlTimecode");
const tlPlayBtn = document.getElementById("tlPlay");
const tlPlayIcon = document.getElementById("tlPlayIcon");
const tlPrevBtn = document.getElementById("tlPrev");
const tlNextBtn = document.getElementById("tlNext");
const resetTimelineBtn = document.getElementById("resetTimelineBtn");
const toggleSafeAreaBtn = document.getElementById("toggleSafeArea");
const safeGuides = document.getElementById("safeGuides");

// Viewer elements
const viewerImg = document.getElementById("viewerImg");
const viewerIframeWrap = document.getElementById("viewerIframeWrap");
const viewerIframe = document.getElementById("viewerIframe");
const viewerStopInline = document.getElementById("viewerStopInline");
const viewerPlayOverlay = document.getElementById("viewerPlayOverlay");
const viewerBadge = document.getElementById("viewerBadge");
const viewerTcOverlay = document.getElementById("viewerTcOverlay");

// Inspector elements
const inspDot = document.getElementById("inspDot");
const inspCategory = document.getElementById("inspCategory");
const inspTitle = document.getElementById("inspTitle");
const inspRole = document.getElementById("inspRole");
const inspDesc = document.getElementById("inspDesc");
const inspTcIn = document.getElementById("inspTcIn");
const inspTcOut = document.getElementById("inspTcOut");
const inspYear = document.getElementById("inspYear");
const inspTrack = document.getElementById("inspTrack");
const inspPlayBtn = document.getElementById("inspPlayBtn");
const inspPlayLabel = document.getElementById("inspPlayLabel");
const inspFullscreenBtn = document.getElementById("inspFullscreenBtn");
const inspExtLink = document.getElementById("inspExtLink");

// VU Meter + Live Waveform Animation
const vuLeft = document.getElementById("vuLeft");
const vuRight = document.getElementById("vuRight");
const mobileSeqTrack = document.getElementById("mobileSeqTrack");
let audioAnimTimer = null;

function bumpVu(active = true) {
  if (!active) {
    vuLeft.style.width = "10%";
    vuRight.style.width = "8%";
    return;
  }
  vuLeft.style.width = `${30 + Math.floor(Math.random() * 64)}%`;
  vuRight.style.width = `${28 + Math.floor(Math.random() * 66)}%`;
}

function startAudioVisual() {
  trackAudio.classList.add("playing");
  if (audioAnimTimer) return;
  const bars = trackAudio.querySelectorAll(".wave-bar");
  audioAnimTimer = setInterval(() => {
    bumpVu(true);
    bars.forEach((bar, i) => {
      const base = waveHeights[i] || 40;
      const factor = 0.45 + Math.random() * 0.95;
      bar.style.height = `${Math.max(12, Math.min(96, Math.round(base * factor)))}%`;
    });
  }, 150);
}

function stopAudioVisual() {
  if (audioAnimTimer) {
    clearInterval(audioAnimTimer);
    audioAnimTimer = null;
  }
  trackAudio.classList.remove("playing");
  bumpVu(false);
  trackAudio.querySelectorAll(".wave-bar").forEach((bar, i) => {
    bar.style.height = `${waveHeights[i] || 40}%`;
  });
}

// Waveform bars
const waveHeights = Array.from({ length: 112 }, (_, i) => {
  const wave = Math.abs(Math.sin(i * 0.37) * 0.55 + Math.cos(i * 0.83) * 0.35 + Math.sin(i * 1.9) * 0.15);
  return Math.max(14, Math.min(92, Math.round(wave * 100)));
});
trackAudio.innerHTML = waveHeights
  .map((h) => `<span class="wave-bar" style="height:${h}%"></span>`)
  .join("");

let activeProjectId = PROJECTS[0].id;
let currentPct = PROJECTS[0].startPct + PROJECTS[0].widthPct * 0.25;
let autoTimer = null;
let isScrubbing = false;
let dragState = null;

function getLaneWidth() {
  return Math.max(1, nleCanvas.clientWidth - TRACK_HEADER_WIDTH);
}

function getOrderedProjects() {
  return [...PROJECTS].sort((a, b) => a.startPct - b.startPct);
}

function renderAllTracks() {
  const map = {
    clips: trackClips,
    fictions: trackFictions,
    captation: trackCaptation,
    autres: trackAutres,
  };
  Object.entries(map).forEach(([category, container]) => {
    const items = PROJECTS.filter((p) => p.category === category);
    container.innerHTML = items
      .map(
        (p) => `
        <div
          class="clip-block clip-${p.category} ${p.id === activeProjectId ? "active" : ""}"
          data-tl-id="${p.id}"
          style="left:${p.startPct}%; width:${p.widthPct}%;"
          title="${p.title} — Glisse pour déplacer, double-clique pour lire"
          role="button"
          tabindex="0"
        >
          <img src="${p.image}" alt="" class="clip-thumb-mini" draggable="false" />
          <strong>${p.title}</strong>
          <span>${p.year} · ${pctToTC(p.startPct).slice(3, 8)}</span>
        </div>
      `
      )
      .join("");
  });
  renderMobileSequence();
}

function renderMobileSequence() {
  if (!mobileSeqTrack) return;
  const ordered = [...PROJECTS].sort((a, b) => Number(b.year) - Number(a.year));
  mobileSeqTrack.innerHTML = ordered
    .map(
      (p) => `
      <button
        type="button"
        class="mobile-seq-card ${p.id === activeProjectId ? "active" : ""}"
        data-mobile-id="${p.id}"
      >
        <img src="${p.image}" alt="${p.title}" loading="lazy" />
        <div class="mobile-seq-info">
          <div class="mobile-seq-meta">
            <span>${p.trackLabel} · ${p.categoryLabel}</span>
            <span>${p.year}</span>
          </div>
          <strong>${p.title}</strong>
        </div>
      </button>
    `
    )
    .join("");
}

if (mobileSeqTrack) {
  mobileSeqTrack.addEventListener("click", (e) => {
    const card = e.target.closest("[data-mobile-id]");
    if (!card) return;
    stopAutoPlay();
    selectProject(card.dataset.mobileId, true);
  });
}

function stopInlineVideo() {
  viewerIframe.src = "";
  viewerIframeWrap.hidden = true;
  viewerPlayOverlay.hidden = false;
  if (!autoTimer) stopAudioVisual();
}

function playInlineVideo(project) {
  stopAutoPlay();
  if (!project.youtubeId) {
    openModal(project.id);
    return;
  }
  viewerIframe.src = `https://www.youtube-nocookie.com/embed/${project.youtubeId}?autoplay=1&rel=0`;
  viewerIframeWrap.hidden = false;
  viewerPlayOverlay.hidden = true;
  startAudioVisual();
}

function setPlayheadPct(pct, instant = false) {
  currentPct = Math.min(100, Math.max(0, pct));
  const leftPx = TRACK_HEADER_WIDTH + (getLaneWidth() * currentPct) / 100;
  playhead.classList.toggle("scrubbing", instant);
  playhead.style.left = `${leftPx}px`;

  const tcString = pctToTC(currentPct);
  tlTimecode.textContent = tcString;
  viewerTcOverlay.textContent = `TC ${tcString}`;
}

function updateInspectorAndViewer(project, keepVideo = false) {
  const changed = activeProjectId !== project.id;
  activeProjectId = project.id;

  if (changed && !keepVideo) {
    stopInlineVideo();
  }

  document.querySelectorAll(".clip-block").forEach((el) => {
    el.classList.toggle("active", el.dataset.tlId === project.id);
  });

  document.querySelectorAll(".mobile-seq-card").forEach((el) => {
    const active = el.dataset.mobileId === project.id;
    el.classList.toggle("active", active);
    if (active && mobileSeqTrack && mobileSeqTrack.offsetParent !== null) {
      const targetLeft = el.offsetLeft - (mobileSeqTrack.clientWidth - el.clientWidth) / 2;
      mobileSeqTrack.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
    }
  });

  viewerImg.src = project.image;
  viewerImg.alt = project.title;
  viewerBadge.textContent = project.badge || "";
  viewerBadge.classList.toggle("wip", Boolean(project.isWip));

  inspTitle.textContent = project.title;
  inspCategory.textContent = project.categoryLabel;
  inspDot.style.background = TRACK_COLORS[project.category] || "#8b5cf6";
  inspRole.textContent = project.role;
  inspDesc.textContent = project.description;
  inspYear.textContent = project.year;
  inspTrack.textContent = project.trackLabel;
  inspTcIn.textContent = pctToTC(project.startPct);
  inspTcOut.textContent = pctToTC(project.startPct + project.widthPct);

  if (project.youtubeId) {
    inspPlayLabel.textContent = "Lire dans le viewer";
    inspExtLink.href = `https://youtu.be/${project.youtubeId}`;
    inspExtLink.style.display = "inline-flex";
    viewerPlayOverlay.hidden = !viewerIframeWrap.hidden;
  } else {
    inspPlayLabel.textContent = "Voir l'aperçu";
    inspExtLink.style.display = "none";
  }
}

function selectProject(projectId, moveHead = true) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;
  updateInspectorAndViewer(project);
  if (moveHead) {
    setPlayheadPct(project.startPct + project.widthPct * 0.2, false);
  }
}

function findProjectAtPct(pct) {
  const hits = PROJECTS.filter(
    (p) => pct >= p.startPct && pct <= p.startPct + p.widthPct
  );
  if (hits.length > 0) {
    hits.sort((a, b) => a.widthPct - b.widthPct);
    return hits[0];
  }
  const ordered = getOrderedProjects();
  return ordered.reduce((best, p) => {
    const centerP = p.startPct + p.widthPct / 2;
    const centerBest = best.startPct + best.widthPct / 2;
    return Math.abs(centerP - pct) < Math.abs(centerBest - pct) ? p : best;
  }, ordered[0]);
}

// ---- Playhead Scrubbing ----
function scrubFromClientX(clientX) {
  const rect = nleCanvas.getBoundingClientRect();
  const xInLane = clientX - rect.left - TRACK_HEADER_WIDTH;
  const pct = (xInLane / getLaneWidth()) * 100;
  setPlayheadPct(pct, true);
  bumpVu(true);

  const match = findProjectAtPct(currentPct);
  if (match && match.id !== activeProjectId) {
    updateInspectorAndViewer(match);
  }
}

function startScrub(e) {
  stopAutoPlay();
  isScrubbing = true;
  try { e.currentTarget.setPointerCapture(e.pointerId); } catch {}
  scrubFromClientX(e.clientX);
}

function moveScrub(e) {
  if (!isScrubbing) return;
  scrubFromClientX(e.clientX);
}

function endScrub() {
  if (!isScrubbing) return;
  isScrubbing = false;
  playhead.classList.remove("scrubbing");
  bumpVu(false);
}

[rulerTicks, playheadCap].forEach((el) => {
  el.addEventListener("pointerdown", startScrub);
  el.addEventListener("pointermove", moveScrub);
  el.addEventListener("pointerup", endScrub);
  el.addEventListener("pointercancel", endScrub);
});

// ---- Draggable Clips (Réorganiser les plans !) ----
nleCanvas.addEventListener("pointerdown", (e) => {
  const clipEl = e.target.closest("[data-tl-id]");
  if (!clipEl) return;
  const project = PROJECTS.find((p) => p.id === clipEl.dataset.tlId);
  if (!project) return;

  stopAutoPlay();
  selectProject(project.id, false);

  dragState = {
    clipEl,
    project,
    startX: e.clientX,
    origStartPct: project.startPct,
    moved: false,
  };
  try { clipEl.setPointerCapture(e.pointerId); } catch {}
});

nleCanvas.addEventListener("pointermove", (e) => {
  if (!dragState) return;
  const dx = e.clientX - dragState.startX;
  if (Math.abs(dx) > 4) {
    dragState.moved = true;
    dragState.clipEl.classList.add("dragging");
  }
  if (!dragState.moved) return;

  const deltaPct = (dx / getLaneWidth()) * 100;
  const maxStart = 100 - dragState.project.widthPct;
  const rawPct = Math.max(0, Math.min(maxStart, dragState.origStartPct + deltaPct));
  // Subtle magnetic snap every 1%
  const snappedPct = Math.round(rawPct);

  dragState.project.startPct = snappedPct;
  dragState.clipEl.style.left = `${snappedPct}%`;

  const label = dragState.clipEl.querySelector("span");
  if (label) {
    label.textContent = `${dragState.project.year} · ${pctToTC(snappedPct).slice(3, 8)}`;
  }

  inspTcIn.textContent = pctToTC(snappedPct);
  inspTcOut.textContent = pctToTC(snappedPct + dragState.project.widthPct);
  setPlayheadPct(snappedPct, true);
  bumpVu(true);
});

function finishClipDrag() {
  if (!dragState) return;
  const { clipEl, project, moved } = dragState;
  clipEl.classList.remove("dragging");
  dragState = null;

  if (moved) {
    showToast(`Plan déplacé → ${pctToTC(project.startPct).slice(3, 8)}`);
    bumpVu(false);
  } else {
    setPlayheadPct(project.startPct + project.widthPct * 0.2, false);
  }
}

nleCanvas.addEventListener("pointerup", finishClipDrag);
nleCanvas.addEventListener("pointercancel", finishClipDrag);

// Double-click clip to play directly inside DaVinci viewer
nleCanvas.addEventListener("dblclick", (e) => {
  const clipEl = e.target.closest("[data-tl-id]");
  if (!clipEl) return;
  const project = PROJECTS.find((p) => p.id === clipEl.dataset.tlId);
  if (project) {
    selectProject(project.id, true);
    playInlineVideo(project);
  }
});

// Safe area toggle
toggleSafeAreaBtn.addEventListener("click", () => {
  const isPressed = toggleSafeAreaBtn.getAttribute("aria-pressed") === "true";
  const next = !isPressed;
  toggleSafeAreaBtn.setAttribute("aria-pressed", String(next));
  safeGuides.hidden = !next;
});

// Reset timeline positions
resetTimelineBtn.addEventListener("click", () => {
  stopAutoPlay();
  PROJECTS = INITIAL_PROJECTS.map((p) => ({ ...p }));
  renderAllTracks();
  selectProject(PROJECTS[0].id, true);
  showToast("Timeline réinitialisée");
});

// Viewer & Inspector buttons
viewerPlayOverlay.addEventListener("click", () => {
  const p = PROJECTS.find((item) => item.id === activeProjectId);
  if (p) playInlineVideo(p);
});
viewerStopInline.addEventListener("click", () => {
  stopInlineVideo();
  bumpVu(false);
});
inspPlayBtn.addEventListener("click", () => {
  const p = PROJECTS.find((item) => item.id === activeProjectId);
  if (p) playInlineVideo(p);
});
inspFullscreenBtn.addEventListener("click", () => {
  stopInlineVideo();
  openModal(activeProjectId);
});

// Transport controls
function stopAutoPlay() {
  if (autoTimer) {
    clearInterval(autoTimer);
    autoTimer = null;
    tlPlayIcon.innerHTML = '<path d="M8 5.5v13l11-6.5-11-6.5z"/>';
    if (viewerIframeWrap.hidden) stopAudioVisual();
  }
}

tlPlayBtn.addEventListener("click", () => {
  if (autoTimer) {
    stopAutoPlay();
    return;
  }
  stopInlineVideo();
  tlPlayIcon.innerHTML = '<path d="M6 5h4v14H6zm8 0h4v14h-4z"/>';
  startAudioVisual();
  autoTimer = setInterval(() => {
    const ordered = getOrderedProjects();
    const idx = ordered.findIndex((p) => p.id === activeProjectId);
    const next = ordered[(idx + 1) % ordered.length];
    selectProject(next.id, true);
  }, 2600);
});

tlPrevBtn.addEventListener("click", () => {
  stopAutoPlay();
  const ordered = getOrderedProjects();
  const idx = ordered.findIndex((p) => p.id === activeProjectId);
  const prev = ordered[(idx - 1 + ordered.length) % ordered.length];
  selectProject(prev.id, true);
});

tlNextBtn.addEventListener("click", () => {
  stopAutoPlay();
  const ordered = getOrderedProjects();
  const idx = ordered.findIndex((p) => p.id === activeProjectId);
  const next = ordered[(idx + 1) % ordered.length];
  selectProject(next.id, true);
});

// Keyboard accessibility for playhead
playheadCap.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
    stopAutoPlay();
    setPlayheadPct(currentPct + (e.key === "ArrowRight" ? 3 : -3), true);
    const match = findProjectAtPct(currentPct);
    if (match) updateInspectorAndViewer(match);
  }
});

window.addEventListener("resize", () => setPlayheadPct(currentPct, true));

// Initial render
renderAllTracks();
selectProject(PROJECTS[0].id, true);

// ==========================================================================
// Projects Grid + Category Filter
// ==========================================================================
const projectsGrid = document.getElementById("projectsGrid");

function renderProjects(filter = "all") {
  const list = (
    filter === "all" ? [...PROJECTS] : PROJECTS.filter((p) => p.category === filter)
  ).sort((a, b) => Number(b.year) - Number(a.year));

  projectsGrid.innerHTML = list
    .map(
      (p) => `
      <article class="project-card">
        <button class="thumb-btn" data-open-id="${p.id}" aria-label="Ouvrir ${p.title}">
          <img src="${p.image}" alt="${p.title}" class="thumb-img" loading="lazy" />
          <div class="thumb-overlay">
            <span class="play-btn" aria-hidden="true">
              ${
                p.youtubeId
                  ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5-11-6.5z"/></svg>'
                  : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/></svg>'
              }
            </span>
          </div>
          ${p.badge ? `<span class="card-badge ${p.isWip ? "wip" : ""}">${p.badge}</span>` : ""}
        </button>

        <div class="card-body">
          <div class="card-meta">
            <span class="cat-pill">
              <span class="cat-dot ${p.category}"></span>
              ${p.categoryLabel}
            </span>
            <span>${p.year}</span>
          </div>
          <h3 class="card-title">${p.title}</h3>
          <p class="card-role">${p.role}</p>
          <p class="card-desc">${p.description}</p>
          <div class="card-actions">
            <button class="watch-link" data-open-id="${p.id}">
              ${p.youtubeId ? "Regarder →" : "Voir l'aperçu →"}
            </button>
            ${
              p.youtubeId
                ? `<a href="https://youtu.be/${p.youtubeId}" target="_blank" rel="noopener noreferrer" class="yt-link">YouTube ↗</a>`
                : `<span class="yt-link">Bientôt</span>`
            }
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

renderProjects("all");

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderProjects(btn.dataset.filter);
  });
  renderMobileSequence();
}

function renderMobileSequence() {
  if (!mobileSeqTrack) return;
  const ordered = [...PROJECTS].sort((a, b) => Number(b.year) - Number(a.year));
  mobileSeqTrack.innerHTML = ordered
    .map(
      (p) => `
      <button
        type="button"
        class="mobile-seq-card ${p.id === activeProjectId ? "active" : ""}"
        data-mobile-id="${p.id}"
      >
        <img src="${p.image}" alt="${p.title}" loading="lazy" />
        <div class="mobile-seq-info">
          <div class="mobile-seq-meta">
            <span>${p.trackLabel} · ${p.categoryLabel}</span>
            <span>${p.year}</span>
          </div>
          <strong>${p.title}</strong>
        </div>
      </button>
    `
    )
    .join("");
}

if (mobileSeqTrack) {
  mobileSeqTrack.addEventListener("click", (e) => {
    const card = e.target.closest("[data-mobile-id]");
    if (!card) return;
    stopAutoPlay();
    selectProject(card.dataset.mobileId, true);
  });
});

// ==========================================================================
// Modals (Fullscreen Video & Image)
// ==========================================================================
const videoModal = document.getElementById("videoModal");
const videoIframe = document.getElementById("videoIframe");
const videoModalTitle = document.getElementById("videoModalTitle");
const videoModalMeta = document.getElementById("videoModalMeta");
const videoModalDesc = document.getElementById("videoModalDesc");
const videoExternalLink = document.getElementById("videoExternalLink");
const closeVideoModal = document.getElementById("closeVideoModal");

const imageModal = document.getElementById("imageModal");
const imageModalImg = document.getElementById("imageModalImg");
const imageModalTitle = document.getElementById("imageModalTitle");
const imageModalMeta = document.getElementById("imageModalMeta");
const imageModalDesc = document.getElementById("imageModalDesc");
const closeImageModal = document.getElementById("closeImageModal");

function openModal(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;

  if (project.youtubeId) {
    videoModalTitle.textContent = project.title;
    videoModalMeta.textContent = `${project.categoryLabel.toUpperCase()} · ${project.year} · ${project.role}`;
    videoModalDesc.textContent = project.description;
    videoExternalLink.href = `https://youtu.be/${project.youtubeId}`;
    videoIframe.src = `https://www.youtube-nocookie.com/embed/${project.youtubeId}?autoplay=1&rel=0`;
    videoModal.classList.add("open");
    videoModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  } else {
    imageModalImg.src = project.image;
    imageModalImg.alt = project.title;
    imageModalTitle.textContent = project.title;
    imageModalMeta.textContent = `${project.categoryLabel} · ${project.year}`;
    imageModalDesc.textContent = project.description;
    imageModal.classList.add("open");
    imageModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
}

function closeModals() {
  videoModal.classList.remove("open");
  videoModal.setAttribute("aria-hidden", "true");
  videoIframe.src = "";
  imageModal.classList.remove("open");
  imageModal.setAttribute("aria-hidden", "true");
  imageModalImg.src = "";
  document.body.style.overflow = "";
}

projectsGrid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-open-id]");
  if (btn) openModal(btn.dataset.openId);
});

closeVideoModal.addEventListener("click", closeModals);
closeImageModal.addEventListener("click", closeModals);
videoModal.addEventListener("click", (e) => { if (e.target === videoModal) closeModals(); });
imageModal.addEventListener("click", (e) => { if (e.target === imageModal) closeModals(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModals(); });

// ==========================================================================
// Copy Buttons & Mobile Nav
// ==========================================================================
const toast = document.getElementById("toast");
let toastTimer;

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const val = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(val);
      showToast(`Copié : ${val}`);
    } catch {
      showToast(val);
    }
  });
  renderMobileSequence();
}

function renderMobileSequence() {
  if (!mobileSeqTrack) return;
  const ordered = [...PROJECTS].sort((a, b) => Number(b.year) - Number(a.year));
  mobileSeqTrack.innerHTML = ordered
    .map(
      (p) => `
      <button
        type="button"
        class="mobile-seq-card ${p.id === activeProjectId ? "active" : ""}"
        data-mobile-id="${p.id}"
      >
        <img src="${p.image}" alt="${p.title}" loading="lazy" />
        <div class="mobile-seq-info">
          <div class="mobile-seq-meta">
            <span>${p.trackLabel} · ${p.categoryLabel}</span>
            <span>${p.year}</span>
          </div>
          <strong>${p.title}</strong>
        </div>
      </button>
    `
    )
    .join("");
}

if (mobileSeqTrack) {
  mobileSeqTrack.addEventListener("click", (e) => {
    const card = e.target.closest("[data-mobile-id]");
    if (!card) return;
    stopAutoPlay();
    selectProject(card.dataset.mobileId, true);
  });
});

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  })
);
