(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const MAX = 5 * 1024 * 1024;
  const TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

  // ---- Profile picture dialog ----
  const dlg = $("#avatar-dialog"), input = $("#id_profile_picture"), drop = $(".drop");
  const save = $("#save-avatar"), msg = $("#avatar-msg"), previews = $$(".preview");

  $$("[data-open-avatar]").forEach(b => b.addEventListener("click", () => dlg.showModal()));
  $$("[data-close-avatar]").forEach(b => b.addEventListener("click", () => dlg.close()));
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });

  const say = (text, bad = false) => { msg.textContent = text; msg.classList.toggle("err", bad); };

  function pick(file) {
    if (!file) return;
    let problem = "";
    if (!TYPES.includes(file.type)) problem = "Use a JPG, PNG, WebP or GIF image.";
    else if (file.size > MAX) problem = "That photo is over 5 MB. Choose a smaller one.";
    if (problem) { input.value = ""; save.disabled = true; return say(problem, true); }
    const url = URL.createObjectURL(file);
    previews.forEach(p => { p.style.backgroundImage = `url("${url}")`; p.textContent = ""; });
    save.disabled = false;
    say(file.name);
  }

  input.addEventListener("change", () => pick(input.files[0]));
  ["dragenter", "dragover"].forEach(t => drop.addEventListener(t, e => { e.preventDefault(); drop.classList.add("over"); }));
  ["dragleave", "drop"].forEach(t => drop.addEventListener(t, e => { e.preventDefault(); drop.classList.remove("over"); }));
  drop.addEventListener("drop", e => {
    const file = e.dataTransfer.files[0];
    if (file) { input.files = e.dataTransfer.files; pick(file); }
  });

  // ---- Tabs ----
  $$(".tab").forEach(tab => tab.addEventListener("click", () => {
    $$(".tab").forEach(t => t.setAttribute("aria-selected", t === tab));
    $$("[data-panel]").forEach(p => { p.hidden = p.dataset.panel !== tab.dataset.tab; });
  }));

  // ---- Likes and composer (client side only) ----
  const feed = $("#feed");
  feed.addEventListener("click", e => {
    const btn = e.target.closest(".like");
    if (!btn) return;
    const on = btn.classList.toggle("liked");
    const count = $(".count", btn.closest(".post"));
    count.textContent = Number(count.textContent) + (on ? 1 : -1);
  });

  $("#composer").addEventListener("submit", e => {
    e.preventDefault();
    const box = e.target.elements.text, text = box.value.trim();
    if (!text) return;
    const post = $(".post").cloneNode(true);
    $(".post-text", post).textContent = text;
    $(".when", post).textContent = "Just now";
    $(".count", post).textContent = "0";
    $(".like", post).classList.remove("liked");
    feed.prepend(post);
    box.value = "";
  });

  // ---- Toasts fade out ----
  setTimeout(() => $$(".toast").forEach(t => t.remove()), 4000);
})();
