(() => {
  const ua = navigator.userAgent.toLowerCase();
  const platform = (navigator.platform || "").toLowerCase();
  if (ua.includes("mac") || platform.includes("mac")) document.getElementById("mac-card")?.classList.add("recommended");
  if (ua.includes("win") || platform.includes("win")) document.getElementById("windows-card")?.classList.add("recommended");
})();