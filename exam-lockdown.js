/* Exam lockdown permanently disabled. The site stays unlocked. */
(() => {
  "use strict";
  document.documentElement.classList.remove("exam-lockdown-active");
  const old = document.getElementById("exam-lockdown");
  if (old) old.remove();
})();
