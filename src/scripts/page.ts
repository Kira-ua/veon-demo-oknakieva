// Page behaviour: tab group (rooms), menu that closes after
// an anchor, and a form preview that never sends. Without script every panel is visible in order.

function setupTabs(list: HTMLElement): void {
  const tabs = Array.from(list.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panelOf = (t: HTMLButtonElement) => document.getElementById(t.getAttribute("aria-controls") ?? "");
  const vertical = list.getAttribute("aria-orientation") === "vertical";

  const select = (next: HTMLButtonElement, focus = false) => {
    for (const t of tabs) {
      const on = t === next;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      panelOf(t)?.classList.toggle("is-active", on);
    }
    if (focus) next.focus();
  };

  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(t));
    t.addEventListener("keydown", (e: KeyboardEvent) => {
      const prev = vertical ? "ArrowUp" : "ArrowLeft";
      const nextKey = vertical ? "ArrowDown" : "ArrowRight";
      let j = -1;
      if (e.key === nextKey) j = (i + 1) % tabs.length;
      else if (e.key === prev) j = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") j = 0;
      else if (e.key === "End") j = tabs.length - 1;
      if (j < 0) return;
      e.preventDefault();
      const target = tabs[j];
      if (target) select(target, true);
    });
  });
}

document.querySelectorAll<HTMLElement>("[data-tabs]").forEach(setupTabs);

// Menu: close after choosing an anchor or pressing Escape.
const menu = document.querySelector<HTMLDetailsElement>("[data-menu]");
if (menu) {
  menu.querySelectorAll("a[href^='#']").forEach((a) => a.addEventListener("click", () => { menu.open = false; }));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary")?.focus();
    }
  });
}

// Form preview: nothing is sent and nothing pretends to be sent.
document.querySelectorAll<HTMLFormElement>("form[data-endpoint]").forEach((form) => {
  form.addEventListener("submit", (e) => e.preventDefault());
});

// FutureLink note: keep the hint inside the screen near the right edge.
const fitNote = (el: Element) => {
  const note = el.querySelector<HTMLElement>(".future-link__note");
  if (!note) return;
  note.style.setProperty("--note-shift", "0px");
  const r = note.getBoundingClientRect();
  const room = document.documentElement.clientWidth - 8;
  if (r.right > room) note.style.setProperty("--note-shift", `${Math.round(room - r.right)}px`);
};
document.querySelectorAll(".future-link").forEach((el) => {
  el.addEventListener("pointerenter", () => fitNote(el));
  el.addEventListener("focus", () => fitNote(el));
});
