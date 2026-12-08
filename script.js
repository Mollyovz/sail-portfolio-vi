/* =========================================================
   SAIL — logic trang (router theo hash, hiệu ứng)
   ========================================================= */
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const views = Object.fromEntries($$(".view").map(v => [v.dataset.view, v]));
  const body = document.body;
  if (location.search.includes("shot")) document.documentElement.classList.add("no-anim");
  let current = null;
  let introPlayed = false;

  /* ---------- Router ---------- */
  function parse() {
    const h = location.hash.replace(/^#\/?/, "");
    const [path, query] = h.split("?");
    const params = new URLSearchParams(query || "");
    const parts = path.split("/").filter(Boolean);
    if (!parts.length) return { name: "intro" };
    if (parts[0] === "work" && parts[1]) return { name: "project", id: parts[1] };
    if (views[parts[0]]) return { name: parts[0], params };
    return { name: "intro" };
  }

  function show(route) {
    const next = views[route.name];
    if (current && current !== next) {
      const old = current;
      old.classList.remove("is-visible");
      setTimeout(() => { if (old !== current) old.classList.remove("is-shown"); }, 500);
    }
    // nạp nội dung theo trang
    if (route.name === "works") renderWorks(route.params.get("c"));
    if (route.name === "project") renderProject(route.id);

    next.classList.add("is-shown");
    requestAnimationFrame(() => requestAnimationFrame(() => next.classList.add("is-visible")));
    current = next;

    body.classList.toggle("is-intro", route.name === "intro");
    body.classList.toggle("is-contact", route.name === "contact");
    body.classList.toggle("ring-on", route.name === "archive" || route.name === "about");
    $$("[data-nav]").forEach(a => a.classList.toggle("active", a.dataset.nav === route.name || (route.name === "project" && a.dataset.nav === "works")));
    window.scrollTo(0, 0);

    if (route.name === "intro") playIntro();
    if (route.name === "contact") playPrinter(views.contact);
    if (route.name === "archive") {
      resetBook();
      if (route.params.get("open")) setTimeout(() => cover.click(), 300); // #/archive?open=1 mở sẵn
    }
  }

  window.addEventListener("hashchange", () => show(parse()));

  // "Quay lại": lùi lịch sử nếu có, nếu không về trang đầu
  $("[data-back]").addEventListener("click", e => {
    e.preventDefault();
    if (history.length > 1) history.back(); else location.hash = "#/";
  });

  /* ---------- Mở đầu: thanh tải + máy in ---------- */
  function playPrinter(view) {
    const stage = $(".printer-stage", view);
    stage.classList.remove("printing");
    void stage.offsetWidth;
    setTimeout(() => stage.classList.add("printing"), 500);
  }

  function playIntro() {
    const v = views.intro;
    if (introPlayed) { // lần sau bỏ qua thanh tải
      v.classList.add("loaded");
      playPrinter(v);
      return;
    }
    v.classList.remove("loaded");
    v.classList.add("loading");
    setTimeout(() => {
      v.classList.add("loaded");
      introPlayed = true;
      playPrinter(v);
    }, 1600);
  }

  /* ---------- Sổ hồ sơ: nghiêng theo chuột + mở bìa ---------- */
  const book = $("#book");
  const cover = $("#cover");
  const hint = $("#bookHint");

  function resetBook() {
    book.classList.remove("is-open");
    hint.style.opacity = 1;
  }
  cover.addEventListener("click", () => {
    if (book.classList.contains("is-open")) return;
    book.classList.remove("is-tilting");
    book.style.setProperty("--rx", "0deg");
    book.style.setProperty("--ry", "0deg");
    book.classList.add("is-open");
    hint.style.opacity = 0;
  });
  views.archive.addEventListener("mousemove", e => {
    if (book.classList.contains("is-open")) return;
    const r = cover.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
    const dy = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
    book.classList.add("is-tilting");
    book.style.setProperty("--ry", (dx * 40).toFixed(2) + "deg");
    book.style.setProperty("--rx", (-dy * 24).toFixed(2) + "deg");
  });
  views.archive.addEventListener("mouseleave", () => {
    book.style.setProperty("--rx", "0deg");
    book.style.setProperty("--ry", "0deg");
  });

  /* ---------- Trang tác phẩm ---------- */
  const CAT = { brand: "Thiết kế thương hiệu", product: "Thiết kế sản phẩm", ip: "Thiết kế nhân vật IP", web: "Thiết kế web" };
  function renderWorks(filter) {
    const grid = $("#worksGrid");
    grid.innerHTML = window.PROJECTS.map((p, i) => `
      <a class="work ${filter && p.category !== filter ? "is-dim" : ""}" href="#/work/${p.id}">
        <div class="work__img"><img src="${p.thumb}" alt="${p.title}" loading="lazy" /></div>
        <div class="work__no"><span>${String(i + 1).padStart(2, "0")}</span><span>${p.title} →</span></div>
      </a>`).join("");
    $("#worksFilterLabel").textContent = filter && CAT[filter] ? CAT[filter] : "Các thiết kế tuyển chọn";
  }

  /* ---------- Trang chi tiết dự án ---------- */
  function archiveCard(p) {
    return `
      <div class="archive-card">
        <h3>Hồ Sơ Dự Án<small>Lưu trữ</small></h3>
        <div class="meta"><span>SAIL / LƯU TRỮ THƯƠNG HIỆU</span><span>TỆP ${p.file}</span></div>
        <div class="ac-table">
          <div class="ac-row"><span>DỰ ÁN</span><span>${p.title}</span></div>
          <div class="ac-row"><span>LOẠI</span><span>${p.type}</span></div>
          <div class="ac-row"><span>NGÀY</span><span class="ac-date"><small>Demo</small><em>${p.date}</em></span></div>
        </div>
        <div class="ac-logo"><small>NHẬN DIỆN / LOGO GỐC</small><div>${p.title}</div><i>REF. ${p.file}</i></div>
        <div class="ac-info">
          <div class="ac-row"><span>BỐI CẢNH</span><span>${p.background}</span></div>
          <div class="ac-row"><span>MỤC TIÊU</span><span>${p.goal}</span></div>
        </div>
        <div class="ac-notes-title">Nội dung thiết kế<small>Ghi chú</small></div>
        <div class="ac-notes">
          ${p.notes.map((n, i) => `<a href="#" data-jump="${i}"><span>${String(i + 1).padStart(2, "0")}</span><span>${n}</span></a>`).join("")}
        </div>
      </div>`;
  }

  function block(b) {
    switch (b.type) {
      case "image":
        return `<div class="blk blk--image ${b.fit === "contain" ? "contain" : ""}" style="${b.bg ? `background:${b.bg}` : ""}"><img class="zoomable" src="${b.src}" alt="" /></div>`;
      case "banner":
        return `<div class="blk blk--banner" style="background-color:${b.bg || "#222"}"><h4>${b.title}</h4><p>${b.sub || ""}</p></div>`;
      case "values":
        return `<div class="blk blk--values">${b.items.map(it => `
          <div class="val"><div class="val__ring">${it.top}</div><div class="val__letter">${it.letter}</div><p class="val__text">${it.text}</p></div>`).join("")}</div>`;
      case "colors":
        return `<div class="blk blk--colors">${b.items.map(c => {
          const dark = isDark(c.hex);
          return `<div style="flex:${c.w || 1};background:#${c.hex};color:${dark ? "#f2eee6" : "#2a2826"}">${c.hex}</div>`;
        }).join("")}</div>`;
    }
    return "";
  }
  function isDark(hex) {
    const n = parseInt(hex, 16), r = n >> 16, g = (n >> 8) & 255, bl = n & 255;
    return (r * 299 + g * 587 + bl * 114) / 1000 < 140;
  }

  function renderProject(id) {
    const p = window.PROJECTS.find(x => x.id === id) || window.PROJECTS[0];
    $("#projectSide").innerHTML = archiveCard(p);
    $("#projectMain").innerHTML = p.blocks.map(block).join("");
    // mục lục: cuộn tới khối tương ứng
    $$("[data-jump]").forEach(a => a.addEventListener("click", e => {
      e.preventDefault(); e.stopPropagation();
      const blocks = $$("#projectMain .blk");
      const target = blocks[Math.min(+a.dataset.jump, blocks.length - 1)];
      if (target) window.scrollTo({ top: target.getBoundingClientRect().top + scrollY - 90, behavior: "smooth" });
    }));
  }

  /* ---------- Lightbox ---------- */
  const modal = $("#modal"), modalBody = $("#modalBody");
  function openModal(html) { modalBody.innerHTML = html; modal.classList.add("open"); }
  function closeModal() { modal.classList.remove("open"); }
  modal.addEventListener("click", e => { if (e.target === modal || e.target.classList.contains("modal__close")) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
  $("#projectSide").addEventListener("click", e => {
    if (e.target.closest("[data-jump]")) return;
    openModal($("#projectSide").innerHTML);
  });
  document.addEventListener("click", e => {
    const img = e.target.closest(".zoomable");
    if (img) { lens.classList.remove("on"); openModal(`<img src="${img.src}" alt="" />`); }
  });

  /* ---------- Kính lúp ---------- */
  const lens = $("#lens");
  const ZOOM = 2.2;
  document.addEventListener("mousemove", e => {
    const img = e.target.closest && e.target.closest(".zoomable");
    if (!img || modal.classList.contains("open")) { lens.classList.remove("on"); return; }
    const r = img.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    lens.style.left = e.clientX + "px";
    lens.style.top = e.clientY + "px";
    lens.style.backgroundImage = `url("${img.src}")`;
    lens.style.backgroundSize = `${r.width * ZOOM}px ${r.height * ZOOM}px`;
    lens.style.backgroundPosition = `${-(x * ZOOM - 85)}px ${-(y * ZOOM - 85)}px`;
    lens.classList.add("on");
  });

  /* ---------- Con trỏ vòng tròn ---------- */
  const ring = $(".cursor-ring");
  let rx = 0, ry = 0, tx = 0, ty = 0;
  document.addEventListener("mousemove", e => {
    tx = e.clientX; ty = e.clientY;
    body.classList.add("ring-moved");
    body.classList.toggle("ring-hover", !!e.target.closest("a, button, #cover"));
  });
  (function loop() {
    rx += (tx - rx) * 0.2; ry += (ty - ry) * 0.2;
    ring.style.transform = `translate(${rx}px, ${ry}px)`;
    requestAnimationFrame(loop);
  })();

  show(parse());
})();
