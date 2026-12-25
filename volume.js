// Gahana Puzzle - load once at the end of each page
(() => {
  const tap = new Audio("data:audio/wav;base64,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9f8AAPz/6//q/93/4f8GAB8AIgAeACIAGgAKABsAPAA3ABMAHAAxAD4ARwAxAAoABAAnACYAGgATAAYACQAoADEADwATACgAMgArADcASwBAADwAJwApAEMAMQAfADUARAAyABkAFwAwADQALgAwACMAMABWAFsATwBRAEoAPgA4ADUALgAoADEAPQAzABAABQAXACEAHQAKAAUAPgBiAFIAOgAuACoANAA9ACQACgANABwAHgAMAPv/BgAIAPn/+f8RABoADgAKAA0ADQAOABcAHgASABEAHgAiACEAGQD///f/AAAFAAwAAQD8/wsAGAAZAA0ABQADABQAIgAnAC8AIwASABoAEgAPACoAMQAlAA0ACwAYABgAGwAZABMAIwA6ADQAKAAlACYANwA0AC8APgA5ADgAPgA5ACMAHQAvADAALgAbAAwAJQA4ADgAMgA2ADcAJAAcAB4ALgA5ADkAMAAnAB4ADgAVAB8AHQAfACIAIQAiACEAEAAIABAAIQAsACkAIwAeAB0AIgAnACAAEwANAA0AEgAaAB8AFgAQABYAGAASAAsAFgAgACEAIgAZABsAHgAiABgAEQAgAB0ADwAaAB4AFQAaABgADgAGAA8AKQAuAB4AIAApACEADgAPACQAKwAeABUAGgAcACAAIwAhACYAJwAPAAUAIAAvABcAFgAnACsAMgApABAADQAgACsAMgA4AC4AGQAbACMAKQAnACgAIwATAB0ANAAyACcAJQAeACkALgApACUAHgAWABYAIAAdABgAJAAmACEAHwAoAC8AKQAlACIAHwAjACUAGwAcACYAIQAXAAsABQAIAA8AGQAgAB0AHwAoACUAJQAmABsAFgAdACYAKAAbABAADQAEABIAJQAgABAAEgAeACkALQAnACIAIwAiACYAKgAmAB4AGwAYABUAGQAZABoAGwAbABwAGQAZACYAOAA3ACkAHwAgACoAKgAgACYALgArACcAIwAaABUAFgAcACQAFwAXACYALgAuACUAHgAfACQAIgAhAB4AIwAlACYAJAATABMAHQAfAB0AHwAiAB4AIwAoABsAFQAbACMAKgAsACsALwAnABgAHAAfAB4AHQAdAB0AJAApAB8AFgAZAB8AHAAfACwALwAgAB8AJwAmACMAIQAgAB0AJAArACIAGQAXABcAHQAgABsAHQAnACgAKgArACMAHAAaAB0AJQAjACUAIgAfACMAHAAYABoAIgAqACIAHAAhACsAMAAmACQAHgAaACIAKgAoACQAKQAtAC0AJgAeAB0AHwAjAB8AHgAjACMAIQAaABkAJwAtACcAIQAjACYAKAArACQAIAAhACIAIwAgAB4AEwASAB8AKQAkABoAGwAaACUAKQAhACQAJQAmACgAHAATACEAJAAYABUAFAAXACAAJAAkACMAJAAlACQAIQAhACQAIAAgAB8AFAAYAB4AHwAhAB0AFgAWABsAIwAnACQAIAAjACQAGgAZABgAGgAgACEAHAAYABgAHAAfAB0AHwAjACIAJQApACQAHwAaAB4AJAAbABsAIAAfACAAGwAXABwAIAAgAB4AHQAhACUALAAqACAAHAAdAB8AIgAlAB0AGgAdACAAJAAgABsAFwAYACMAKQAkABwAHAAeAB4AHAAaABoAHgAlACYAJgAcABYAGQAeAB0AGgAZAB0AGwAVABYAGwAcABQAEgAWABsAHAAdAB8AGgAWABMAFAAZABUAFgAYABUAEwAXABcAFwAZABoAFQAWABsAHAAcAB8AIQAeABoAHQAdABoAGgAWABkAHgAeABoAFwAYABsAIQAgABkAFgAZAB0AHwAbABIAFQAYABYAFgAZAB4AHQAcABgAFQAVABoAHQAaABoAGgAaABwAHQAYABUAFQAYABgAGAAWABgAGwAbABgAEwAVABoAHQAdABoAFQAVABkAGwAXABYAHwAfABoAGAAYABkAHAAfAB0AHAAdABoAGgAZABkAFwAWABwAHgAcABgAGAAZABsAHQAbABoAGQAXABoAHAAYABkAHAAbABsAGAAWABkAHAAbABoAFwAVABkAHAAaABgAGgAZABgAFgAZABwAGwAZABUAFgAZABkAGQAZABgAFgAZABwAGQAYABYAFwAbABoAFgAVABgAGgAZABkAGAAZABgAGgAcABkAFwAXABkAGgAcABkAFgAXABcAGAAYABgAFgAWABkAHAAaABYAGAAbABoAFgAUABcAGgAYABgAFgAWABgAGAAZABcAFgAWABgAGQAYABUAFgAWABYAFgAUABYAFwAYABYAFQAXABYAFgAWABYAFgAXABcAFgAUABUAFwAYABYAFwAWABYAFwAXABYAFAAWABYAFwAXABUAFQAXABYAFAAWABUAFAAVABQAFQATABIAEwATABMAFAATABIAEQARABMAEwATABIAEAASABEAEQARABEAEQARABAAEAAQABEAEQARABAADwARABAADwAPABAAEAAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwARABEADwAPABAAEAARABEAEQAPAA8AEAARABEAEQARABEAEQAPAA8AEQARABEAEQARABEAEQARABEAEQARABEAEQARABEAEQAPAA8ADwAPAA4ADwAPAA8AEAARAA0ADgAPAA0ADQANAA0ADQANAA0ADQANAA0ADQANAA0ADQANAA0ADQANAA8ADgAOAA4ADQAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADAANAA4ADgAOAA4ADgAOAA4ADgAOAAwADAAMAAwADQAOAA4ADgAMAAwADAAMAA4ADgANAA0ADgANAAwADQAOAA0ADQANAAsADAAMAAsADAALAAwADAALAAwACwAMAAsADAANAAwADQAMAAsADQAMAAsADAAOAA0ADQAOAA4ADgAOAA4ADgAOAA4ADgAOAA0ADQAMAA0ADAAMAAwADAANAAwACwAMAAsACwALAAsACwALAAsACwALAAsACwALAAsACwAKAAsACgALAAoACQAKAAkACQAJAAkACQAKAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACAAKAAoACAAJAAkACQAKAAgACQAKAAgACQAKAAoACgAKAAoACQAJAAkACQAIAAgACAAIAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAGAAcABgAHAAYABgAGAAYABgAGAAYABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABAAFAAQABAAFAAUABQAFAAUABAAFAAUABAAEAAMABAADAAQAAwAEAAMABAADAAIAAwAEAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAgACAAIAAgACAAMAAwADAAMAAwADAAMAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAQACAAIAAgACAAIAAgACAAIAAgABAAEAAgABAAEAAQABAAEAAQABAAIAAgACAAIAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAAABAAEAAAABAAEAAQABAAEAAAABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQAAAAEAAAABAAEAAAABAAEAAAABAAEAAAABAAEAAAABAAEAAAAAAAEAAAABAAEAAAABAAEAAAAAAAAAAAAAAAAAAAAAAAEAAAABAAEAAAABAAEAAAABAAEAAAABAAEAAAABAAEAAAABAAEAAAABAAEAAAABAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAABAAEAAAABAAEAAAABAAEAAAAAAAAAAAAAAAEAAAAAAAAAAAABAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA");
  tap.preload = "auto";
  tap.volume = 0.75;
  tap.preservesPitch = false;
  function clickSound(rate) {
    tap.currentTime = 0;
    tap.playbackRate = rate;
    tap.play().catch(() => {});
  }

  let waiting = false;
  let replay = null;
  document.addEventListener("click", event => {
    const btn = event.target.closest("button,a[href],[role=button],[onclick],input[type=button],input[type=submit],.level-btn,.level-card,.level-node");
    if (!btn || btn.disabled || btn === replay || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (waiting) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    const enabled = localStorage.getItem("gahanaSound") !== "off";
    if (btn.id === "gpVolume") {
      clickSound(enabled ? 0.82 : 1.25);
      return;
    }
    // Answers already play correct, wrong or game-over feedback.
    if (btn.matches(".answer-btn,.mini-pattern,.empty-cell")) return;
    if (!enabled) return;
    clickSound(/back|home|map/i.test(btn.textContent + btn.id) ? 0.88 : 1);
    // Give the click time to finish before navigation unloads this page.
    if (!event.isTrusted || btn.id === "hintButton" || btn.target === "_blank" || btn.hasAttribute("download")) {
      return;
    }
    event.preventDefault();
    event.stopImmediatePropagation();
    waiting = true;
    setTimeout(() => {
      waiting = false;
      if (!btn.isConnected) return;
      replay = btn;
      try { btn.click(); } finally { replay = null; }
    }, 165);
  }, true);

  function setupVolume() {
    if (document.getElementById("gpVolume")) return;
    const livesBar = document.getElementById("lives");
    const oldButton = document.getElementById("soundToggle") ||
      (livesBar && typeof toggle !== "undefined" && toggle instanceof HTMLButtonElement ? toggle : null);
    const button = oldButton || document.createElement("button");
    button.id = "gpVolume";
    button.type = "button";
    button.removeAttribute("style");
    button.removeAttribute("title");
    const css = document.createElement("style");
    css.textContent = `
      #gpVolume {
        all: unset; box-sizing:border-box; display:inline-grid; place-items:center;
        width:var(--size,48px); height:var(--size,48px); flex:none; cursor:pointer;
        vertical-align:middle; border-radius:32%; color:#39216e;
        background:linear-gradient(#f0e4ff,#c4a8ff);
        border:2px solid #f8edff; box-shadow:0 4px #8461ca,0 7px 10px #34308b33;
        touch-action:manipulation;
      }
      #gpVolume[aria-pressed="false"] {background:linear-gradient(#fff0ed,#ffbcbf);color:#852345;border-color:#fff3f0;box-shadow:0 4px #cc718a,0 7px 10px #34308b33}
      #gpVolume:active {transform:translateY(3px)}
      #gpVolume:focus-visible {outline:3px solid #282057;outline-offset:4px}
      #gpVolume svg {display:block;width:65%;height:65%;pointer-events:none}
      #gpNotice {position:fixed;z-index:99999;color:white;background:#302354;font:600 13px Arial;padding:8px 13px;border-radius:18px;pointer-events:none;opacity:0;transition:opacity .15s}
    `;
    document.head.append(css);
    const note = document.createElement("div");
    note.id = "gpNotice";
    note.setAttribute("role","status");
    document.body.append(note);

    if (livesBar) {
      if (!oldButton) livesBar.after(button);
      button.style.setProperty("--size","clamp(34px,5vw,44px)");
    } else {
      document.body.append(button);
      const gear = [...document.querySelectorAll('button,a,[role="button"],[onclick],.settings-btn,#settingsBtn')]
        .find(el => el.getBoundingClientRect().width && /settings?|\u2699/i.test(
          [el.id,el.className,el.title,el.getAttribute("aria-label"),el.getAttribute("onclick"),el.textContent,el.querySelector("img")?.alt].join(" ")));
      function place() {
        const r = gear?.getBoundingClientRect();
        const size = r?.width ? Math.max(36,Math.min(62,r.width,r.height)) : innerWidth < 500 ? 40 : 52;
        let x = innerWidth - size - 16, y = 16;
        if (r?.width) {
          x = r.left - size - 12;
          y = r.top + (r.height-size)/2;
          if (x < 6) x = r.right + 12;
        } else {
          // Leave space if another control occupies the corner.
          button.style.visibility = "hidden";
          const near = document.elementFromPoint(x+size/2,y+size/2);
          if (near?.closest("button,a,[onclick],[role=button]")) x -= size+14;
          button.style.visibility = "";
        }
        button.style.cssText = "position:fixed;z-index:50;--size:"+size+"px;left:"+x+"px;top:"+y+"px";
      }
      place();
      window.addEventListener("resize",place);
      window.addEventListener("load",place);
      if (gear) window.addEventListener("scroll",place,{passive:true});
    }

    let timer;
    function refresh() {
      const on = localStorage.getItem("gahanaSound") !== "off";
      if (livesBar && typeof soundEnabled === "boolean") soundEnabled = on;
      if (!on && livesBar && typeof playing !== "undefined" && playing) playing.pause();
      button.setAttribute("aria-label","Game sound");
      button.setAttribute("aria-pressed",String(on));
      const waves = on ? "M15 8q4 4 0 8M18 5q7 7 0 14" : "M15 9l6 6m0-6-6 6";
      button.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path fill="currentColor" d="M3 9h4l5-5v16l-5-5H3Z"/><path d="${waves}"/></svg>`;
    }
    button.onclick = () => {
      const on = localStorage.getItem("gahanaSound") === "off";
      localStorage.setItem("gahanaSound",on ? "on" : "off");
      refresh();
      const r = button.getBoundingClientRect();
      note.textContent = on ? "Sound on" : "Sound muted";
      note.style.right = Math.min(innerWidth-120,Math.max(8,innerWidth-r.right))+"px";
      note.style.top = r.bottom+10+"px";
      note.style.opacity = "1";
      clearTimeout(timer);
      timer = setTimeout(() => note.style.opacity = "0",2500);
    };
    refresh();
    window.addEventListener("pageshow",refresh);
    window.addEventListener("storage",refresh);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded",setupVolume);
  else setupVolume();
})();
