"use strict";
const $ = (s) => document.querySelector(s),
  all = (s) => Array.from(document.querySelectorAll(s));
const photo = $("dialog");
all("a.photo").forEach(
  (a) =>
    (a.onclick = (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      photo.querySelector("img").src = a.href;
      photo.querySelector("img").alt = a.querySelector("img").alt;
      photo.showModal();
    }),
);
photo.onclick = (e) => {
  if (e.target === photo || e.target.closest("button")) photo.close();
};
const menu = $("#menu"),
  nav = $("#nav");
if (menu) {
  function open(v) {
    menu.setAttribute("aria-expanded", v);
    menu.setAttribute("aria-label", v ? "메뉴 닫기" : "메뉴 열기");
    menu.textContent = v ? "×" : "☰";
    nav.classList.toggle("open", v);
  }
  menu.onclick = () => open(!nav.classList.contains("open"));
  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target)) open(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) {
      open(false);
      menu.focus();
    }
  });
  document.addEventListener("focusin", (e) => {
    if (!e.target.closest("header")) open(false);
  });
}
const reveal = $("#reveal");
if (reveal)
  reveal.onclick = () => {
    const a = $("#address");
    a.hidden = !a.hidden;
    reveal.setAttribute("aria-expanded", !a.hidden);
    reveal.textContent = a.hidden ? "이메일 주소 보기" : "이메일 주소 닫기";
  };
all("[data-copy]").forEach(
  (b) =>
    (b.onclick = async () => {
      const s = b.nextElementSibling;
      try {
        await navigator.clipboard.writeText(b.dataset.copy);
        s.textContent = "복사했습니다";
      } catch {
        const r = document.createRange();
        r.selectNodeContents(b.firstChild);
        r.setEnd(b.firstChild, b.dataset.copy.length);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(r);
        s.textContent = "선택한 주소를 복사해 주세요";
      }
    }),
);
const selector = $(".rail") ? ".rail a" : $(".contents") ? ".contents a" : ".home-nav a,#nav a";
const anchors = all(selector).filter((a) => a.hash && document.getElementById(a.hash.slice(1)));
const rail = $(".rail .wrap");
let prev;
function sync() {
  if (!anchors.length) return;
  let current = anchors[0];
  for (const a of anchors) {
    if (document.getElementById(a.hash.slice(1)).getBoundingClientRect().top <= Math.max(155, innerHeight * 0.26))
      current = a;
  }
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) current = anchors.at(-1);
  if (current === prev) return;
  prev = current;
  for (const a of anchors) a.removeAttribute("aria-current");
  current.setAttribute("aria-current", "location");
  if (rail) rail.scrollLeft = current.offsetLeft - rail.offsetLeft - rail.clientWidth / 2 + current.offsetWidth / 2;
}
window.addEventListener("scroll", sync, { passive: true });
window.addEventListener("resize", sync);
sync();
const lang = $(".lang");
if (lang && location.hash) lang.hash = location.hash;
window.addEventListener("hashchange", () => {
  if (lang) lang.hash = location.hash;
});
const pal = $(".floating");
if (pal) {
  let f = () => (pal.hidden = scrollY < innerHeight * 0.69);
  window.addEventListener("scroll", f, { passive: true });
  f();
}
