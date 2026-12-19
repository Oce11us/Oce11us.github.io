(() => {
  const data = window.WEDDING;
  const grid = document.getElementById("dayGrid");
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[char]);

  grid.innerHTML = data.dates.map((day, dayIndex) => `
    <article class="day-card">
      <div class="day-number">0${dayIndex + 1}</div>
      <p class="day-date">${escapeHtml(day.date)}</p>
      <div class="day-flourish" aria-hidden="true">✿</div>
      <ol class="event-list">
        ${day.events.map((event) => `
          <li class="event-row">
            <time>${escapeHtml(event.time)}</time>
            <div><h3>${escapeHtml(event.title)}</h3><p>${escapeHtml(event.note)}</p></div>
          </li>`).join("")}
      </ol>
    </article>`).join("");

  document.getElementById("venueName").textContent = data.venue;
  document.getElementById("venueAddress").textContent = data.address;
  const map = new URL("https://www.google.com/maps/search/");
  map.searchParams.set("api", "1");
  map.searchParams.set("query", `${data.venue}, ${data.address}`);
  document.getElementById("mapLink").href = map.toString();

  const toast = document.getElementById("toast");
  let toastTimer;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
  }
  document.getElementById("shareButton").addEventListener("click", async () => {
    const shareData = { title: document.title, text: "Join us for Monish & Aastha’s wedding celebration!", url: location.href };
    if (navigator.share) {
      try { await navigator.share(shareData); } catch (error) { if (error.name !== "AbortError") showToast("Could not open the share menu."); }
    } else if (navigator.clipboard?.writeText) {
      try { await navigator.clipboard.writeText(location.href); showToast("Invitation link copied."); }
      catch { showToast("Copy this page link to share the invitation."); }
    } else showToast("Copy this page link to share the invitation.");
  });
})();
