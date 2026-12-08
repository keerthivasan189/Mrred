(() => {
  const button = document.querySelector(".mrx-menu-btn");
  const drawer = document.getElementById("mrx-drawer");
  if (!button || !drawer) return;
  button.addEventListener("click", () => {
    const open = drawer.classList.toggle("open");
    button.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  });
})();

(() => {
  function closeOpenDrawers() {
    const mrxDrawer = document.getElementById("mrx-drawer");
    const mrxBtn = document.querySelector(".mrx-menu-btn");
    if (mrxDrawer && mrxDrawer.classList.contains("open")) {
      mrxDrawer.classList.remove("open");
      if (mrxBtn) mrxBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }
    const homeDrawer = document.getElementById("mr-red-mobile-drawer");
    if (homeDrawer) homeDrawer.style.display = "none";
  }

  function openAccount(route, search) {
    closeOpenDrawers();
    if (document.querySelector(".mrx-account-dialog")) return;
    const opener = document.activeElement;
    const dialog = document.createElement("dialog");
    dialog.className = "mrx-account-dialog";
    dialog.setAttribute("aria-label", "Mr Red account");
    const close = document.createElement("button");
    close.type = "button";
    close.className = "mrx-account-close";
    close.setAttribute("aria-label", "Close account window");
    close.textContent = "×";
    const frame = document.createElement("iframe");
    frame.id = "mrx-account-frame";
    frame.title = "Mr Red account form";
    frame.src = "/portal/" + route + (search || "");
    dialog.append(close, frame);
    document.body.append(dialog);
    close.onclick = () => dialog.close();
    dialog.addEventListener("click", event => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      dialog.remove();
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus();
    }, { once: true });
    dialog.showModal();
  }

  function openBooking(rawSearch) {
    const cleanSearch = typeof rawSearch === "string"
      ? (rawSearch.startsWith("?") ? rawSearch.slice(1) : rawSearch)
      : "";
    const params = new URLSearchParams(cleanSearch);
    params.set("continue", "booking");
    openAccount("login", "?" + params.toString());
  }

  window.mrxOpenAccount = openAccount;
  window.mrxOpenBooking = openBooking;

  document.addEventListener("click", event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = event.target;
    if (!(target instanceof Element)) return;
    const link = target.closest("a[href]");
    if (!link || (link.target && link.target !== "_self")) return;

    const rawHref = link.getAttribute("href") || "";
    const url = new URL(link.href, location.origin);
    if (url.origin !== location.origin) return;

    if (rawHref === "#book") {
      const bookingForm = document.querySelector('#book form[action*="/portal/dashboard/book"], form.mrx-form[action*="/portal/dashboard/book"]');
      if (bookingForm instanceof HTMLFormElement) {
        const params = new URLSearchParams();
        for (const [key, val] of new FormData(bookingForm).entries()) {
          if (typeof val === "string" && val.trim()) params.set(key, val);
        }
        event.preventDefault();
        event.stopPropagation();
        openBooking("?" + params.toString());
      }
      return;
    }

    if (/^\/(?:portal\/)?(login|signup)\/?$/i.test(url.pathname)) {
      event.preventDefault();
      event.stopPropagation();
      openAccount(url.pathname.toLowerCase().includes("signup") ? "signup" : "login", url.search);
      return;
    }

    if (/^\/(?:portal\/)?dashboard\/book\/?$/i.test(url.pathname) || /^\/request-service(?:\.html)?$/i.test(url.pathname)) {
      event.preventDefault();
      event.stopPropagation();
      openBooking(url.search);
      return;
    }

    if (
      /^\/book-now(?:\.html)?$/i.test(url.pathname) &&
      (link.classList.contains("mrx-btn") ||
        link.classList.contains("mrx-icard-link") ||
        link.hasAttribute("data-desktop-book-cta") ||
        link.hasAttribute("data-booking-trigger"))
    ) {
      event.preventDefault();
      event.stopPropagation();
      openBooking(url.search);
    }
  }, true);

  document.addEventListener("submit", event => {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;
    const action = form.getAttribute("action");
    if (!action) return;
    const actionUrl = new URL(action, location.href);
    if (actionUrl.origin !== location.origin || !/^\/(?:portal\/)?dashboard\/book\/?$/i.test(actionUrl.pathname)) return;
    event.preventDefault();
    event.stopPropagation();
    const params = new URLSearchParams(actionUrl.search);
    for (const [key, val] of new FormData(form).entries()) {
      if (typeof val === "string" && val.trim()) params.set(key, val);
    }
    openBooking("?" + params.toString());
  }, true);

  const url = new URL(location.href);
  const entry = url.searchParams.get("account");
  if (entry === "login" || entry === "signup") {
    const continuation = url.searchParams.get("accountQuery") || "";
    url.searchParams.delete("account");
    url.searchParams.delete("accountQuery");
    history.replaceState(history.state, "", url);
    openAccount(entry, continuation.startsWith("?") ? continuation : "");
  }
})();
