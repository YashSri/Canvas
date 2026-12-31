/* Slayers Canvas — app controller */
(function () {
  const FEATURED_ITEMS = [
    {
      id: "skill-stranger-explains",
      slug: "docu-explainer-channel (Stranger Explains)",
      name: "Stranger Explains — 70/30 Docu Style",
      engine: "Channel Skill",
      category: "Locked Today",
      badge: "3D ACES WebGL",
      mediaType: "video",
      media: "media/generated/stranger-explains.mp4",
      desc: "Upgraded real Three.js WebGL render (ACESFilmic tone mapping, 2048px soft shadows, PBR paper/stone/metal textures, drifting dust, film grain). Hybrid 70/30 faceless docu style.",
      bestFor: "PRIME crash, Marvel/DC, Agentic AI 2027, serious English explainers",
      tags: ["stranger explains", "documentary", "dhruv rathee", "faceless", "today"],
    },
    {
      id: "skill-video-use",
      slug: "video-use",
      name: "video-use (Conversational Editor)",
      engine: "Installed Skill",
      category: "Pipeline",
      badge: "12s Sample",
      mediaType: "video",
      media: "media/generated/video-use-sample.mp4",
      desc: "Edit any raw footage by chat: cuts fillers & silence, 30ms audio fades, color grades segments, adds overlays, and burns subtitles LAST.",
      bestFor: "Talking heads, vlogs, tutorials, raw multi-take cleanup",
      tags: ["video-use", "ffmpeg", "rough cut", "subtitles", "today"],
    },
    {
      id: "skill-video-edit",
      slug: "video-edit",
      name: "video-edit (3 Reel Looks)",
      engine: "Installed Skill",
      category: "Short-Form",
      badge: "12s Sample",
      portrait: true,
      mediaType: "video",
      media: "media/generated/video-edit-looks.mp4",
      desc: "End-to-end 9:16 Reels cutter with subject cutout behind-head text and 3 built-in looks: bold, cool girl (warm serif), and cool dude (dark editorial).",
      bestFor: "Instagram Reels, TikTok, talking-head vertical edits",
      tags: ["video-edit", "reels", "bold", "cool girl", "cool dude", "today"],
    },
    {
      id: "skill-remotion-maps",
      slug: "remotion-maps",
      name: "Remotion Maps (Animated Routes)",
      engine: "Installed Skill",
      category: "Geospatial",
      badge: "12s Sample",
      mediaType: "video",
      media: "media/generated/remotion-maps-sample.mp4",
      desc: "Animated vector routes, pulsing city pins, GeoJSON borders, and 3D flyovers using MapLibre, Mapbox, MapTiler, or CesiumJS.",
      bestFor: "Global documentaries, geopolitics, supply chains, spread maps",
      tags: ["remotion-maps", "map", "route", "cesium", "maplibre", "today"],
    },
    {
      id: "skill-captions",
      slug: "captions",
      name: "captions (Green-Screen Word Sync)",
      engine: "Installed Skill",
      category: "Shorts Tool",
      badge: "12s Sample",
      portrait: true,
      mediaType: "video",
      media: "media/generated/captions-greenscreen.mp4",
      desc: "Separate chroma-green (#00B140) word-synced uppercase Shorts captions with black outline & drop shadow, placed inside YouTube Shorts safe zone.",
      bestFor: "After Effects / Premiere key-out overlays on vertical Shorts",
      tags: ["captions", "greenscreen", "shorts", "subtitles", "today"],
    },
    {
      id: "skill-slack-gif",
      slug: "slack-gif-creator",
      name: "slack-gif-creator (GIFBuilder)",
      engine: "Installed Skill",
      category: "GIF Utility",
      badge: "Live GIF",
      contain: true,
      mediaType: "image",
      media: "media/generated/slack-gif-sample.gif",
      desc: "Generated directly by the installed GIFBuilder utility: size- and color-optimized animated GIFs (128x128 emoji & 480x480 message specs).",
      bestFor: "Slack custom emojis, reaction loops, lightweight UI GIFs",
      tags: ["slack-gif-creator", "gif", "emoji", "today"],
    },
    // shorts-studio-skills real demos
    {
      id: "ss-cut-the-rope",
      slug: "cartoon-3d-short (Cut the Rope)",
      name: "Cartoon 3D Short — Cut the Rope",
      engine: "Shorts Studio",
      category: "3D Story Short",
      badge: "Repo Demo",
      portrait: true,
      mediaType: "image",
      media: "media/shorts/cut-the-rope.gif",
      desc: "2D cartoon characters acting inside a lit 3D painted world rendered via Three.js + Remotion (from fahniazz/shorts-studio-skills).",
      bestFor: "55–70s narrative Shorts & history curiosities",
      tags: ["cartoon-3d-short", "3d", "shorts-studio-skills", "today"],
    },
    {
      id: "ss-electricity",
      slug: "cartoon-3d-short (Electricity)",
      name: "Cartoon 3D Short — Electricity",
      engine: "Shorts Studio",
      category: "3D Story Short",
      badge: "Repo Demo",
      portrait: true,
      mediaType: "image",
      media: "media/shorts/invented-electricity.gif",
      desc: "Invention explainer format inside the updated 172-file cartoon-3d-short engine with diorama/painted looks and recorded SFX.",
      bestFor: "'How You Invented X' viral educational Shorts",
      tags: ["cartoon-3d-short", "invention", "shorts-studio-skills", "today"],
    },
    {
      id: "ss-lighthouse",
      slug: "cartoon-3d-short (Lighthouse)",
      name: "Cartoon 3D Short — Lighthouse",
      engine: "Shorts Studio",
      category: "3D Story Short",
      badge: "Repo Demo",
      portrait: true,
      mediaType: "image",
      media: "media/shorts/invented-lighthouse.gif",
      desc: "Coastal lighting & dramatic camera blocking in pure Three.js + Remotion with zero AI video generation cost.",
      bestFor: "Engineering stories & dramatic historical Shorts",
      tags: ["cartoon-3d-short", "lighthouse", "shorts-studio-skills", "today"],
    },
    {
      id: "ss-stink",
      slug: "cartoon-3d-short (Saved by Stink)",
      name: "Cartoon 3D Short — Saved by the Stink",
      engine: "Shorts Studio",
      category: "3D Story Short",
      badge: "Repo Demo",
      portrait: true,
      mediaType: "image",
      media: "media/shorts/saved-by-the-stink.gif",
      desc: "Comedy-driven pacing with acting presets, eye-plane DoF, and word-synced Shorts safe-zone captions.",
      bestFor: "Funny true-story Shorts",
      tags: ["cartoon-3d-short", "comedy", "shorts-studio-skills", "today"],
    },
    {
      id: "ss-mc-upgrade",
      slug: "minecraft-shorts (Upgrade Ladder)",
      name: "Minecraft Shorts — Upgrade Rumah",
      engine: "Shorts Studio",
      category: "Minecraft",
      badge: "1.8M Demo",
      portrait: true,
      mediaType: "image",
      media: "media/shorts/mc-upgrade-rumah.gif",
      desc: "'How you built X' evolution ladder format rendered code-first with the Minecraft voxel engine (1.8M views example).",
      bestFor: "Minecraft Shorts & fast progression hooks",
      tags: ["minecraft-shorts", "minecraft", "voxel", "today"],
    },
    {
      id: "ss-mc-fall",
      slug: "minecraft-shorts (1000 Block Fall)",
      name: "Minecraft Shorts — 1000 Block Fall",
      engine: "Shorts Studio",
      category: "Minecraft",
      badge: "1.1M Demo",
      portrait: true,
      mediaType: "image",
      media: "media/shorts/mc-jatuh-1000-block.gif",
      desc: "'What happens if…?' vertical stunt explainer format (1.1M views example) with Gemini fact-check workflow.",
      bestFor: "What-if Minecraft challenge Shorts",
      tags: ["minecraft-shorts", "minecraft", "challenge", "today"],
    },
    {
      id: "ss-mc-babies",
      slug: "minecraft-story",
      name: "Minecraft Story — Babies Are Mined",
      engine: "Shorts Studio",
      category: "Minecraft Story",
      badge: "298K Demo",
      portrait: true,
      mediaType: "image",
      media: "media/shorts/mc-babies-are-mined.gif",
      desc: "2:15 'In this town…' code-driven voxel storytelling rendered via Remotion + engines/minecraft (zero game running).",
      bestFor: "Story-driven Minecraft Shorts & long-form tales",
      tags: ["minecraft-story", "minecraft", "story", "today"],
    },
    {
      id: "ss-mc-lightning",
      slug: "minecraft-shorts (Defense Cascade)",
      name: "Minecraft Shorts — Stop Lightning",
      engine: "Shorts Studio",
      category: "Minecraft",
      badge: "145K Demo",
      portrait: true,
      mediaType: "image",
      media: "media/shorts/mc-menghentikan-petir.gif",
      desc: "'How to stop X' defense cascade format from fahniazz/shorts-studio-skills (145K views example).",
      bestFor: "Mechanics & tutorial Minecraft Shorts",
      tags: ["minecraft-shorts", "minecraft", "tutorial", "today"],
    },
    // Existing MotionMaxxing demos found on disk
    {
      id: "mm-hero",
      slug: "motionmaxxing-launch",
      name: "MotionMaxxing — Brand Launch Hero",
      engine: "MotionMaxxing",
      category: "Existing Demo",
      badge: "MP4 Ready",
      mediaType: "video",
      media: "media/motion/hero.mp4",
      desc: "Measured-motion SaaS/brand launch film with G0–G5 anti-slop gates, vector cursor UI proof, and crisp editorial holds.",
      bestFor: "Product launches, websites, SaaS promos",
      tags: ["motionmaxxing", "launch", "saas", "existing"],
    },
    {
      id: "mm-spotify",
      slug: "motionmaxxing-ui-documentary",
      name: "MotionMaxxing — Spotify Comparison",
      engine: "MotionMaxxing",
      category: "Existing Demo",
      badge: "MP4 Ready",
      mediaType: "video",
      media: "media/motion/spotify-comparison.mp4",
      desc: "Side-by-side quality comparison showing measured UI choreography vs generic template motion.",
      bestFor: "UI documentaries & high-craft motion essays",
      tags: ["motionmaxxing", "spotify", "comparison", "existing"],
    },
    {
      id: "mm-cluely",
      slug: "motionmaxxing-typographic-essay",
      name: "MotionMaxxing — Cluely Comparison",
      engine: "MotionMaxxing",
      category: "Existing Demo",
      badge: "MP4 Ready",
      mediaType: "video",
      media: "media/motion/cluely-comparison.mp4",
      desc: "Before/after motion craft showcase built with seek-safe GSAP curves and clean typographic hierarchy.",
      bestFor: "Editorial launch edits & motion polish checks",
      tags: ["motionmaxxing", "cluely", "comparison", "existing"],
    },
    {
      id: "mm-wispr",
      slug: "motionmaxxing-montage-output",
      name: "MotionMaxxing — Wispr Comparison",
      engine: "MotionMaxxing",
      category: "Existing Demo",
      badge: "MP4 Ready",
      mediaType: "video",
      media: "media/motion/wispr-comparison.mp4",
      desc: "Real output cadence & visual clarity demo from the MotionMaxxing anti-slop motion suite.",
      bestFor: "Output montages & app walkthroughs",
      tags: ["motionmaxxing", "wispr", "comparison", "existing"],
    },
  ];

  const QUEUE_ITEMS = [
    { name: "Easily Explained (20 MP4s on disk)", desc: "Trim crisp 12s showcase clips from existing finished episodes into Slayers Canvas.", status: "Saved for Last" },
    { name: "Decode AI Daily (21 MP4s on disk)", desc: "Trim crisp 12s clips from existing AI explainer episodes.", status: "Saved for Last" },
    { name: "Sanatan Lore Files (21 MP4s on disk)", desc: "Trim crisp 12s clips from existing mythology/lore episodes.", status: "Saved for Last" },
    { name: "The Lyric Room / Poetic Devanagari (13 MP4s)", desc: "Trim crisp 12s Sufi minimalist lyric samples.", status: "Saved for Last" },
    { name: "GTA6 & RRR Dynamic Captions", desc: "Existing .mov dynamic caption samples in workspace root.", status: "Saved for Last" },
    { name: "Dribble / Chloe Chatter / Power Rangers", desc: "Channel-specific editing style cards + 12s montage previews.", status: "Saved for Last" },
  ];

  const captions = window.CAPTION_STYLES || [];
  const explainers = window.EXPLAINER_STYLES || [];
  const lemos = window.LEMO_STYLES || [];
  const anidoodles = window.ANIDOODLE_STYLES || [];
  const existing = window.EXISTING_STYLES || [];
  const inspiring = window.INSPIRING_FRAMES_STYLES || [];
  const allSearchPool = [...inspiring, ...captions, ...FEATURED_ITEMS, ...existing, ...lemos, ...anidoodles, ...explainers];
  let activeTab = "all";
  let query = "";

  const grid = document.getElementById("grid");
  const queuePanel = document.getElementById("queuePanel");
  const banner = document.getElementById("sectionBanner");
  const searchInput = document.getElementById("searchInput");
  const totalCountPill = document.getElementById("totalCountPill");
  const toast = document.getElementById("toast");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalMedia = document.getElementById("modalMedia");
  const modalMeta = document.getElementById("modalMeta");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalExtra = document.getElementById("modalExtra");
  const modalPrompt = document.getElementById("modalPrompt");
  const copySlugBtn = document.getElementById("copySlugBtn");
  const copyPromptBtn = document.getElementById("copyPromptBtn");

  totalCountPill.textContent = `${allSearchPool.length} Ready Styles`;

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.remove("show"), 1800);
  }

  function copyText(text, label) {
    navigator.clipboard.writeText(text).then(() => showToast(`Copied ${label}!`)).catch(() => {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(`Copied ${label}!`);
    });
  }

  function getItems() {
    if (activeTab === "featured") return FEATURED_ITEMS;
    if (activeTab === "captions") return captions;
    if (activeTab === "explainer") return explainers;
    if (activeTab === "lemo") return lemos;
    if (activeTab === "anidoodle") return anidoodles;
    if (activeTab === "existing") return existing;
    if (activeTab === "inspiring") return inspiring;
    if (activeTab === "all") return [...inspiring.slice(0, 2), ...captions, ...FEATURED_ITEMS, ...existing.slice(0, 9), ...lemos.slice(0, 12), ...anidoodles.slice(0, 12)];
    return [];
  }

  function makePrompt(item) {
    if (item.engine === "Caption Style") {
      return `Use the "${item.slug}" caption style here.`;
    }
    return `Use style "${item.slug}" (${item.engine}) — 16:9, 12s sample.`;
  }

  function renderQueue() {
    grid.hidden = true;
    queuePanel.hidden = false;
    banner.innerHTML = `<h2>Phase 2 &amp; 3 Expansion Queue</h2><span>${QUEUE_ITEMS.length} groups lined up</span>`;
    queuePanel.innerHTML = `
      <p class="modal-desc" style="margin-top:0">Phase 1 loads every skill added today, all 10 blank-canvas caption animations, and all 133 explainer-video templates. Tell Jarvis which Phase 2 group below to trim or render next.</p>
      <div class="queue-grid">
        ${QUEUE_ITEMS.map((q) => `
          <div class="queue-card">
            <h3>${q.name}</h3>
            <p>${q.desc}</p>
            <span class="queue-status">${q.status}</span>
          </div>
        `).join("")}
      </div>
    `;
  }

  function openModal(item) {
    modalMeta.innerHTML = `<span>${item.engine}</span><span>•</span><span>${item.category}</span><span>•</span><span>${item.slug}</span>`;
    modalTitle.textContent = item.name;
    modalDesc.textContent = item.desc;
    modalExtra.textContent = item.bestFor
      ? `Best for: ${item.bestFor}${item.recipe ? "  |  Spec: " + item.recipe : ""}`
      : `Template slug: ${item.slug}`;
    const prompt = makePrompt(item);
    modalPrompt.textContent = prompt;

    if (item.html) {
      modalMedia.innerHTML = item.html;
    } else if (item.mediaType === "video") {
      modalMedia.innerHTML = `<video src="${item.media}" controls autoplay loop muted playsinline></video>`;
    } else if (item.media) {
      modalMedia.innerHTML = `<img src="${item.media}" alt="${item.name}" />`;
    } else {
      modalMedia.innerHTML = `<div class="mono" style="color:var(--muted)">No preview image</div>`;
    }

    copySlugBtn.onclick = () => copyText(item.slug, `"${item.slug}"`);
    copyPromptBtn.onclick = () => copyText(prompt, "prompt");
    modalBackdrop.hidden = false;
  }

  function render() {
    if (activeTab === "queue") {
      renderQueue();
      return;
    }
    grid.hidden = false;
    queuePanel.hidden = true;

    const q = query.trim().toLowerCase();
    const pool = activeTab === "all" && q ? allSearchPool : getItems();
    const items = q
      ? pool.filter((it) =>
          [it.name, it.slug, it.desc, it.engine, it.category, ...(it.tags || [])]
            .join(" ")
            .toLowerCase()
            .includes(q)
        )
      : pool;

    const titles = {
      all: ["All Highlights Across Engines", `${items.length} shown (search spans all ${allSearchPool.length})`],
      featured: ["Installed Skills & Real Video Demos", `${items.length} items`],
      captions: ["10 Saved Caption Styles — Live Blank Canvas", `${items.length} live animations`],
      explainer: ["Explainer Video Pack (doorlessai — 133 Templates)", `${items.length} templates`],
      lemo: ["Lemo-Opuscar — 99 Code-Rendered Film Styles", `${items.length} real rendered posters`],
      anidoodle: ["Anidoodle — 32 Hand-Crafted Mark-Making Styles", `${items.length} real art plates`],
      existing: ["Existing Channel Renders, Films & Studio Pipelines", `${items.length} items`],
      inspiring: ["Inspiring Frames (@inspiringframes) — 7 Reference Styles", `${items.filter((i) => i.mediaType === "video").length} live 10s proofs · ${items.length} total`],
    };
    const [h, sub] = titles[activeTab] || ["Styles", `${items.length}`];
    banner.innerHTML = `<h2>${h}</h2><span>${sub}</span>`;

    grid.innerHTML = "";
    items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "card";

      const mediaClass = [
        "card-media",
        item.portrait ? "portrait" : "",
        item.contain ? "contain" : "",
      ].filter(Boolean).join(" ");

      let mediaInner = "";
      if (item.html) {
        mediaInner = item.html;
      } else if (item.mediaType === "video") {
        mediaInner = `<video src="${item.media}" autoplay loop muted playsinline preload="metadata"></video><span class="media-pill">${item.mediaPill || "MP4 · 12s"}</span>`;
      } else if (item.media) {
        mediaInner = `<img src="${item.media}" alt="${item.name}" loading="lazy" /><span class="media-pill">${item.media.endsWith(".gif") ? "GIF" : "PREVIEW"}</span>`;
      } else {
        mediaInner = `<div class="card-placeholder"><strong>${item.name.split(" (")[0]}</strong><span>${item.category.toUpperCase()} PIPELINE</span></div>`;
      }
      const badge = item.badge ? `<span class="card-badge">${item.badge}</span>` : "";

      card.innerHTML = `
        <div class="${mediaClass}">${mediaInner}${badge}</div>
        <div class="card-body">
          <div class="card-eyebrow"><span>${item.engine}</span><span>${item.category}</span></div>
          <h3 class="card-title">${item.name}</h3>
          <p class="card-desc">${item.desc}</p>
          <div class="card-actions">
            <button type="button" class="btn-copy">Copy "${item.slug.length > 22 ? item.slug.slice(0, 20) + "…" : item.slug}"</button>
            ${item.html ? `<button type="button" class="btn-replay" title="Replay animation">↻</button>` : ""}
          </div>
        </div>
      `;

      card.querySelector(".btn-copy").addEventListener("click", (e) => {
        e.stopPropagation();
        copyText(item.slug, `"${item.slug}"`);
      });
      const replayBtn = card.querySelector(".btn-replay");
      if (replayBtn) {
        replayBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const cm = card.querySelector(".card-media");
          const cur = cm.innerHTML;
          cm.innerHTML = "";
          void cm.offsetWidth;
          cm.innerHTML = cur;
        });
      }
      card.addEventListener("click", () => openModal(item));
      grid.appendChild(card);
    });

    if (!items.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:48px 16px;color:var(--muted)">No styles matched "<strong>${query}</strong>". Try another keyword.</div>`;
    }
  }

  document.getElementById("tabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".tab");
    if (!btn) return;
    document.querySelectorAll(".tab").forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    activeTab = btn.dataset.tab;
    render();
  });

  searchInput.addEventListener("input", (e) => {
    query = e.target.value;
    render();
  });

  document.getElementById("themeToggle").addEventListener("click", () => {
    const html = document.documentElement;
    const isDark = html.dataset.theme === "dark";
    html.dataset.theme = isDark ? "light" : "dark";
    document.getElementById("themeIcon").textContent = isDark ? "☾" : "☀";
    document.getElementById("themeLabel").textContent = isDark ? "Dark Canvas" : "Light Canvas";
  });

  document.getElementById("modalClose").addEventListener("click", () => { modalBackdrop.hidden = true; modalMedia.innerHTML = ""; });
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) { modalBackdrop.hidden = true; modalMedia.innerHTML = ""; }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modalBackdrop.hidden) { modalBackdrop.hidden = true; modalMedia.innerHTML = ""; }
  });

  render();
})();
