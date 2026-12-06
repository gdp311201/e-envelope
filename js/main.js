/* ===== Config: satu-satunya tempat yang perlu diedit per pasangan ===== */
const CONFIG = {
  title: "The Wedding of Hansen & Kezia",
  start: "2026-04-18T09:00:00+07:00",
  end: "2026-04-18T11:00:00+07:00",
  location: "Ruby Room, AYANA Midplaza Jakarta",
  sessions: { 1: "09.00 – 11.00 WIB", 2: "20.00 – 21.00 WIB" }, // ?s=2 untuk sesi kedua
  rsvpEndpoint: "" // isi URL Formspree / Google Apps Script. Kosong = simpan lokal (demo)
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const params = new URLSearchParams(location.search);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg; t.classList.add("show");
  clearTimeout(toast.id); toast.id = setTimeout(() => t.classList.remove("show"), 2200);
}

/* Personalisasi: ?to=Nama+Tamu dan ?s=2 */
$("#guest-name").textContent = params.get("to")?.trim().slice(0, 60) || "Guest";
const session = CONFIG.sessions[params.get("s")];
if (session) $("#session-time").textContent = session;

/* Cover: jadi gesture untuk musik, scroll dikunci lewat class (bukan inline style) */
const audio = $("#audio"), musicBtn = $("#music");
function setMusic(on) {
  if (on) audio.play().catch(() => on = false); else audio.pause();
  musicBtn.setAttribute("aria-pressed", String(on));
  musicBtn.setAttribute("aria-label", on ? "Pause music" : "Play music");
}
$("#open").addEventListener("click", () => {
  $("#cover").classList.add("is-open");
  document.body.classList.remove("is-locked");
  window.scrollTo(0, 0);
  musicBtn.hidden = false;
  setTimeout(() => $("#cover").remove(), 900);
  setMusic(true);
});
musicBtn.addEventListener("click", () => setMusic(musicBtn.getAttribute("aria-pressed") !== "true"));

/* Reveal: satu observer, sekali jalan */
if (!reduced && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  $$(".reveal").forEach((el) => io.observe(el));
} else $$(".reveal").forEach((el) => el.classList.add("in"));

/* Countdown + tautan kalender dibangun dari CONFIG (satu sumber tanggal) */
const startMs = Date.parse(CONFIG.start);
const pad = (n) => String(n).padStart(2, "0");
function tick() {
  let d = Math.max(0, startMs - Date.now()) / 1000;
  const v = { d: Math.floor(d / 86400), h: Math.floor(d / 3600) % 24, m: Math.floor(d / 60) % 60, s: Math.floor(d) % 60 };
  for (const k in v) $(`[data-u="${k}"]`).textContent = pad(v[k]);
}
tick(); setInterval(tick, 1000);
const iso = (s) => new Date(s).toISOString().replace(/[-:]|\.\d{3}/g, "");
$("#save-date").href = "https://www.google.com/calendar/render?" + new URLSearchParams({
  action: "TEMPLATE", text: CONFIG.title, dates: `${iso(CONFIG.start)}/${iso(CONFIG.end)}`, location: CONFIG.location
});

/* Stepper jumlah tamu */
const gc = $('input[name="guests"]');
$$("[data-q]").forEach((b) => b.addEventListener("click", () => {
  gc.value = Math.min(+gc.max, Math.max(+gc.min, (+gc.value || 1) + +b.dataset.q));
}));

/* RSVP + wishes */
const form = $("#rsvp-form"), msg = $("#form-msg"), list = $("#wishes");
const store = { get: () => { try { return JSON.parse(localStorage.getItem("wishes")) || []; } catch { return []; } },
                set: (v) => { try { localStorage.setItem("wishes", JSON.stringify(v)); } catch {} } };
function renderWishes() {
  const w = store.get(); if (!w.length) return;
  list.replaceChildren(...w.map(({ name, text }) => {
    const li = document.createElement("li"), b = document.createElement("b");
    b.textContent = name; li.append(b, text); return li; // textContent: aman dari XSS
  }));
}
renderWishes();
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!form.reportValidity()) return;
  const data = Object.fromEntries(new FormData(form));
  const btn = form.querySelector("[type=submit]"); btn.disabled = true; msg.textContent = "Sending…";
  try {
    if (CONFIG.rsvpEndpoint) {
      const r = await fetch(CONFIG.rsvpEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: JSON.stringify(data) });
      if (!r.ok) throw new Error();
    }
    if (data.wishes?.trim()) store.set([{ name: data.name, text: data.wishes.trim() }, ...store.get()].slice(0, 50));
    renderWishes(); form.reset(); gc.value = 1;
    msg.textContent = "Thank you! Your RSVP has been sent.";
  } catch { msg.textContent = "Could not send your RSVP. Check your connection and try again."; }
  btn.disabled = false;
});

/* Gift: disclosure + copy dengan fallback & feedback */
const gt = $("#gift-toggle"), gp = $("#gift-panel");
gt.addEventListener("click", () => {
  const open = gp.hidden; gp.hidden = !open;
  gt.setAttribute("aria-expanded", String(open)); gt.textContent = open ? "Close" : "Send gift";
});
$$(".copy").forEach((b) => b.addEventListener("click", async () => {
  const text = b.dataset.copy;
  try { await navigator.clipboard.writeText(text); }
  catch { const t = document.createElement("textarea"); t.value = text; document.body.append(t); t.select(); document.execCommand("copy"); t.remove(); }
  toast("Account number copied");
}));

/* Lightbox pakai <dialog> native (Esc & fokus sudah ditangani browser) */
const lb = $("#lightbox");
$$(".rail img").forEach((img) => img.parentElement.addEventListener("click", () => {
  $("img", lb).src = img.src; $("img", lb).alt = img.alt; lb.showModal();
}));
lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
