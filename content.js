/**
 * Maps tab for Google Search
 * Adds a "Maps" entry to the Google Search filter bar (Images, Videos, News, ...)
 * that opens the current query in Google Maps in a new tab.
 */
(function () {
  "use strict";

  const MAPS_ITEM_ID = "ext-maps-tab-item";

  /**
   * Get the current search query from the URL (?q=...).
   */
  function getQuery() {
    try {
      const params = new URLSearchParams(window.location.search);
      return params.get("q") || "";
    } catch (e) {
      return "";
    }
  }

  /**
   * Build the Google Maps URL for the given query.
   * Uses the standard /maps/search/?api=1&query=... endpoint.
   */
  function buildMapsUrl(query) {
    const q = encodeURIComponent(query.trim());
    return `https://www.google.com/maps/search/?api=1&query=${q}`;
  }

  /**
   * Find the filter bar that contains the "All / Images / Videos / News / ..." tabs.
   * Google changes the markup often, so we try several strategies.
   */
  function findFilterBar() {
    // Strategy 1: the modern top navigation has role="navigation" with a list of links inside.
    // The tabs themselves usually live inside a <div role="list"> or a flex container.
    const navs = document.querySelectorAll('div[role="navigation"]');
    for (const nav of navs) {
      // The filter bar contains anchors pointing to /search?... with tbm= or udm= params.
      const links = nav.querySelectorAll("a");
      for (const a of links) {
        const href = a.getAttribute("href") || "";
        if (
          href.includes("tbm=isch") ||
          href.includes("tbm=vid") ||
          href.includes("tbm=nws") ||
          href.includes("udm=2") || // images
          href.includes("udm=7") || // videos
          href.includes("udm=12")   // news
        ) {
          // Walk up to the closest container that holds all the tabs side by side.
          // We want the parent of the <a> (the tab item), then its parent (the list).
          const tabItem = a.closest("div, li");
          if (tabItem && tabItem.parentElement) {
            return { list: tabItem.parentElement, sampleItem: tabItem, sampleLink: a };
          }
        }
      }
    }
    return null;
  }

  /**
   * Create the "Maps" tab item, cloning the look & feel of an existing tab.
   */
  function createMapsItem(sampleItem, sampleLink, query) {
    const mapsUrl = buildMapsUrl(query);

    // Clone the sample tab so we inherit Google's current styling.
    const clone = sampleItem.cloneNode(true);
    clone.id = MAPS_ITEM_ID;

    // Make sure the clone is not marked as "selected/active".
    clone.querySelectorAll("[aria-selected]").forEach((el) => {
      el.setAttribute("aria-selected", "false");
    });
    // Remove any "selected" style classes Google might use.
    // We can't know all class names, but we can drop aria-current.
    clone.removeAttribute("aria-current");
    clone.querySelectorAll("[aria-current]").forEach((el) => el.removeAttribute("aria-current"));

    // Find the anchor inside the clone and rewrite it.
    const anchor = clone.querySelector("a") || clone;
    if (anchor.tagName === "A") {
      anchor.setAttribute("href", mapsUrl);
      anchor.setAttribute("target", "_blank");
      anchor.setAttribute("rel", "noopener noreferrer");
      anchor.removeAttribute("aria-current");
      anchor.setAttribute("aria-selected", "false");
      anchor.setAttribute("data-ext-maps-tab", "1");
    }

    // Replace the visible label text with the localized "Maps" string.
    const label = findLabelElement(clone);
    if (label) {
      let mapsText = "Maps";
      try {
        const t = chrome.i18n.getMessage("mapsLabel");
        if (t) mapsText = t;
      } catch (e) { /* fallback to default */ }
      label.textContent = mapsText;
    }

    // Replace any icon inside with our map pin SVG.
    replaceIcon(clone);

    // Safety net: if clicking somehow doesn't navigate (e.g. Google intercepts),
    // force-open in a new tab.
    clone.addEventListener(
      "click",
      (ev) => {
        ev.stopPropagation();
        // Only hijack if the default action would be prevented or the target is not the anchor itself.
        // We open in a new tab unconditionally for reliability.
        ev.preventDefault();
        window.open(mapsUrl, "_blank", "noopener,noreferrer");
      },
      true
    );

    return clone;
  }

  /**
   * Find the element that holds the visible tab label (e.g. "Images").
   */
  function findLabelElement(root) {
    // Prefer elements that contain ONLY text (no child elements).
    const candidates = root.querySelectorAll("div, span, a");
    let best = null;
    for (const el of candidates) {
      const text = (el.textContent || "").trim();
      if (!text) continue;
      if (el.children.length === 0) {
        // Pick the shortest pure-text element — that's usually the label.
        if (!best || text.length < (best.textContent || "").trim().length) {
          best = el;
        }
      }
    }
    return best;
  }

  /**
   * Replace any <svg> or icon image inside the clone with a map-pin icon.
   */
  function replaceIcon(root) {
    const mapPinSvg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/>
      </svg>`.trim();

    const svgs = root.querySelectorAll("svg");
    svgs.forEach((svg) => {
      const wrapper = document.createElement("span");
      wrapper.innerHTML = mapPinSvg;
      const newSvg = wrapper.firstElementChild;
      // Preserve sizing classes/attrs from the original svg when possible.
      if (svg.getAttribute("class")) newSvg.setAttribute("class", svg.getAttribute("class"));
      svg.replaceWith(newSvg);
    });

    // Some tabs use <img> icons. Replace those too.
    const imgs = root.querySelectorAll("img");
    imgs.forEach((img) => {
      const wrapper = document.createElement("span");
      wrapper.innerHTML = mapPinSvg;
      img.replaceWith(wrapper.firstElementChild);
    });
  }

  /**
   * Insert the Maps tab into the filter bar if it isn't there yet.
   */
  function injectMapsTab() {
    if (document.getElementById(MAPS_ITEM_ID)) return; // already inserted

    const query = getQuery();
    if (!query) return;

    const bar = findFilterBar();
    if (!bar) return;

    const mapsItem = createMapsItem(bar.sampleItem, bar.sampleLink, query);
    bar.list.appendChild(mapsItem);
  }

  // Initial injection.
  injectMapsTab();

  // Google re-renders the filter bar on SPA navigations and tab changes.
  // Watch the DOM and re-inject when needed.
  const observer = new MutationObserver(() => {
    if (!document.getElementById(MAPS_ITEM_ID)) {
      injectMapsTab();
    }
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });

  // Also re-run on history changes (Google sometimes uses pushState).
  const rerun = () => setTimeout(injectMapsTab, 200);
  window.addEventListener("popstate", rerun);
  const origPush = history.pushState;
  history.pushState = function () {
    const r = origPush.apply(this, arguments);
    rerun();
    return r;
  };
})();
