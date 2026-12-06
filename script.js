// You shouldn't need to touch this file — add gifts in items.js!

(function () {
  const list = window.CHRISTMAS_LIST || [];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- render the gift list ---------- */
  const ol = document.getElementById("gift-list");
  const burstWords = ["NEW!", "WOW!", "HOT!", "YES!", "PLZ!", "!!!"];
  const fallbackEmoji = ["🎁", "🎄", "⛄", "🦌", "🧦", "🍪"];

  if (list.length === 0) {
    ol.innerHTML = '<li class="empty">Santa\'s still waiting... add something to items.js! 🎅</li>';
  }

  list.forEach((item, i) => {
    const li = document.createElement("li");
    li.className = "gift";
    li.style.setProperty("--tilt", (i % 2 ? 2.5 : -2.5) + "deg");
    li.style.animationDelay = i * 0.2 + "s";

    const number = document.createElement("span");
    number.className = "gift-number";
    number.textContent = "#" + (i + 1);

    const burst = document.createElement("span");
    burst.className = "starburst";
    burst.textContent = burstWords[i % burstWords.length];

    const imgBox = document.createElement("a");
    imgBox.className = "gift-image";
    imgBox.href = item.url;
    imgBox.target = "_blank";
    imgBox.rel = "noopener";

    const showFallback = () => {
      imgBox.innerHTML = "";
      const span = document.createElement("span");
      span.className = "fallback";
      span.textContent = fallbackEmoji[i % fallbackEmoji.length];
      imgBox.appendChild(span);
    };

    if (item.image) {
      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.name;
      img.onerror = showFallback;
      imgBox.appendChild(img);
    } else {
      showFallback();
    }

    const name = document.createElement("h2");
    name.className = "gift-name";
    name.textContent = item.name;

    const link = document.createElement("a");
    link.className = "get-it";
    link.href = item.url;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "★ GET IT! ★";

    li.append(number, burst, imgBox, name, link);
    ol.appendChild(li);
  });

  /* ---------- string of lights (fills the page width) ---------- */
  const lights = document.getElementById("lights");
  const bulbCount = Math.ceil(window.innerWidth / 40);
  for (let i = 0; i < bulbCount; i++) lights.appendChild(document.createElement("li"));

  /* ---------- countdown to Christmas ---------- */
  const countdownText = document.getElementById("countdown-text");
  function updateCountdown() {
    const now = new Date();
    let xmas = new Date(now.getFullYear(), 11, 25);
    if (now.getMonth() === 11 && now.getDate() === 25) {
      countdownText.textContent = "IT'S CHRISTMAS!!! 🎉";
      return;
    }
    if (now > xmas) xmas = new Date(now.getFullYear() + 1, 11, 25);
    const ms = xmas - now;
    const d = Math.floor(ms / 864e5);
    const h = Math.floor((ms / 36e5) % 24);
    const m = Math.floor((ms / 6e4) % 60);
    const s = Math.floor((ms / 1e3) % 60);
    countdownText.textContent = `${d} DAYS ${h}H ${m}M ${s}S TIL XMAS`;
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  if (reduceMotion) return;

  /* ---------- falling snow ---------- */
  const snow = document.getElementById("snow");
  const flakes = ["❄", "❅", "❆", "•", "✻"];
  function makeFlake() {
    const f = document.createElement("span");
    f.className = "flake";
    f.textContent = flakes[Math.floor(Math.random() * flakes.length)];
    f.style.left = Math.random() * 100 + "vw";
    f.style.fontSize = 10 + Math.random() * 22 + "px";
    f.style.opacity = 0.5 + Math.random() * 0.5;
    f.style.setProperty("--drift", (Math.random() * 200 - 100) + "px");
    f.style.animationDuration = 6 + Math.random() * 8 + "s";
    f.addEventListener("animationend", () => f.remove());
    snow.appendChild(f);
  }
  for (let i = 0; i < 25; i++) setTimeout(makeFlake, Math.random() * 3000);
  setInterval(makeFlake, 220);

  /* ---------- cursor sparkle trail ---------- */
  const sparkles = ["✨", "⭐", "❄", "🌟", "✦"];
  let last = 0;
  window.addEventListener("pointermove", (e) => {
    const now = performance.now();
    if (now - last < 40) return;
    last = now;
    const s = document.createElement("span");
    s.className = "sparkle";
    s.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
    s.style.left = e.clientX + "px";
    s.style.top = e.clientY + "px";
    s.style.setProperty("--dx", (Math.random() * 40 - 20) + "px");
    s.addEventListener("animationend", () => s.remove());
    document.body.appendChild(s);
  });
})();
