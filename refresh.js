(() => {
  // A manual refresh returns Home. The game's own reload keeps the level.
  const navigation = performance.getEntriesByType("navigation")[0];
  const resumeKey = "gahanaInternalReload";
  const resume = Number(sessionStorage.getItem(resumeKey)) > Date.now();
  sessionStorage.removeItem(resumeKey);
  if (navigation?.type === "reload" && !resume && /\/(game|levels)(\.html)?\/?$/i.test(location.pathname)) {
    location.replace(new URL("index.html", document.baseURI).href);
    return;
  }

  function isGameReload(btn) {
    if (!document.getElementById("lives")) return false;
    const action = btn.getAttribute("onclick") || "";
    return action.includes("location.reload") ||
      ((btn.id === "nextButton" || action.includes("continueGame")) &&
       !/results|finish/i.test(btn.textContent)) ||
      /retry|try again/i.test(btn.textContent);
  }

  document.addEventListener("click", event => {
    const btn = event.target.closest("button,[onclick]");
    if (btn && !btn.disabled && isGameReload(btn)) {
      sessionStorage.setItem(resumeKey, String(Date.now() + 3000));
    }
  }, true);
})();
