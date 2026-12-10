(() => {
  "use strict";
  const accessStart = new Date("2026-12-10T20:50:00+05:30").getTime();
  const accessEnd = new Date("2026-12-10T22:00:00+05:30").getTime();
  const deadline = new Date("2027-03-10T13:30:00+05:30").getTime();

  function startLockdown() {
    const now = Date.now();
    if (now < accessStart) {
      setTimeout(startLockdown, accessStart - now);
      return;
    }
    if (now < accessEnd) {
      setTimeout(startLockdown, accessEnd - now);
      return;
    }
    if (now >= deadline) return;

    document.documentElement.classList.add("exam-lockdown-active");

    const screen = document.createElement("main");
    screen.id = "exam-lockdown";
    screen.setAttribute("role", "status");
    screen.setAttribute("aria-live", "polite");
    screen.innerHTML = `
      <div class="lock-stars" aria-hidden="true">✦　·　　✧　　 ·　✦</div>
      <div class="lock-card">
        <div class="lock-brand">✦ BANADESH</div>
        <div class="lock-pill">🔒 EXAM LOCKDOWN MODE</div>
        <div class="lock-orbit" aria-hidden="true">🌍</div>
        <p class="lock-kicker">THE UNIVERSE IS ON PAUSE</p>
        <h1>Currently<br><span>Studying.</span></h1>
        <p class="lock-description">Banadesh is temporarily offline for CBSE Board Exams.<br>All adventures resume after the final paper.</p>
        <div class="lock-count-label">TIME UNTIL FREEDOM</div>
        <div class="lock-countdown" aria-label="Days, hours, minutes and seconds remaining">
          <span id="lock-days">000</span><i>:</i><span id="lock-hours">00</span><i>:</i><span id="lock-minutes">00</span><i>:</i><span id="lock-seconds">00</span>
        </div>
        <div class="lock-count-units"><span>DAYS</span><span>HOURS</span><span>MINUTES</span><span>SECONDS</span></div>
        <div class="lock-date">10 MARCH 2027 · 1:30 PM IST</div>
        <div class="lock-footer">NORMAL OPERATIONS WILL RESUME AUTOMATICALLY 🎓</div>
      </div>
      <div class="lock-bottom">FOCUS NOW. EXPLORE LATER.</div>
    `;

    document.body.prepend(screen);

    const $ = (id) => document.getElementById(id);
    function update() {
      const remaining = deadline - Date.now();
      if (remaining <= 0) {
        screen.remove();
        document.documentElement.classList.remove("exam-lockdown-active");
        clearInterval(timer);
        return;
      }
      const days = Math.floor(remaining / 86400000);
      const hours = Math.floor((remaining % 86400000) / 3600000);
      const minutes = Math.floor((remaining % 3600000) / 60000);
      const seconds = Math.floor((remaining % 60000) / 1000);
      $("lock-days").textContent = String(days).padStart(2, "0");
      $("lock-hours").textContent = String(hours).padStart(2, "0");
      $("lock-minutes").textContent = String(minutes).padStart(2, "0");
      $("lock-seconds").textContent = String(seconds).padStart(2, "0");
    }
    update();
    const timer = setInterval(update, 1000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startLockdown, { once: true });
  } else {
    startLockdown();
  }
})();