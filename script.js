/*
============================================================
WEDDING INVITATION — JAVASCRIPT
============================================================
CSS is responsible for the visual design and animations.
This file handles interaction, personalization, countdown,
gallery, RSVP demo and music.
============================================================
*/

const CONFIG = {
  couple: {
    name1: "",
    name2: "",
    groom: "",
    bride: "",
    groomBio: "",
    brideBio: ""
  },

  wedding: {
    // Example: "2026-10-24T18:30:00+05:30"
    date: "",
    displayDate: "",
    heroDate: ""
  },

  quote: {
    text: "",
    source: ""
  },

  venue: {
    name: "",
    address: "",
    mapsUrl: ""
  },

  memories: [
    { title: "", text: "" },
    { title: "", text: "" },
    { title: "", text: "" }
  ],

  events: [
    { title: "", time: "", text: "" },
    { title: "", time: "", text: "" },
    { title: "", time: "", text: "" },
    { title: "", time: "", text: "" }
  ],

  welcome: {
    title: "",
    text: ""
  }
};


/* Personalized guest:
   https://your-site.vercel.app/?guest=Rishit
*/
const params = new URLSearchParams(window.location.search);
const guest = (params.get("guest") || "").trim();

document.getElementById("guestName").textContent = guest;
document.getElementById("guestRsvp").textContent = guest;


function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value || "";
}

setText("name1", CONFIG.couple.name1);
setText("name2", CONFIG.couple.name2);

setText(
  "heroNames",
  `${CONFIG.couple.name1}${CONFIG.couple.name1 && CONFIG.couple.name2 ? " & " : ""}${CONFIG.couple.name2}`
);

setText("displayDate", CONFIG.wedding.displayDate);
setText("heroDate", CONFIG.wedding.heroDate);

setText("groomName", CONFIG.couple.groom);
setText("groomBio", CONFIG.couple.groomBio);
setText("brideName", CONFIG.couple.bride);
setText("brideBio", CONFIG.couple.brideBio);

setText("quote", CONFIG.quote.text);
setText("quoteSource", CONFIG.quote.source);

setText("venueName", CONFIG.venue.name);
setText("venueAddress", CONFIG.venue.address);
document.getElementById("mapsLink").href = CONFIG.venue.mapsUrl || "#";

setText("memory1Title", CONFIG.memories[0].title);
setText("memory1Text", CONFIG.memories[0].text);
setText("memory2Title", CONFIG.memories[1].title);
setText("memory2Text", CONFIG.memories[1].text);
setText("memory3Title", CONFIG.memories[2].title);
setText("memory3Text", CONFIG.memories[2].text);

setText("welcomeText", CONFIG.welcome.text);

document.getElementById("monogram").textContent =
  `${CONFIG.couple.name1?.[0] || ""}${CONFIG.couple.name2?.[0] || ""}`;

document.getElementById("footerText").textContent =
  `${CONFIG.couple.name1 || ""}${CONFIG.couple.name1 && CONFIG.couple.name2 ? " & " : ""}${CONFIG.couple.name2 || ""}${CONFIG.wedding.heroDate ? " • " + CONFIG.wedding.heroDate : ""}`;


/* EVENTS */
const timeline = document.getElementById("timeline");

CONFIG.events.forEach(event => {
  const item = document.createElement("article");
  item.className = "event";

  item.innerHTML = `
    <div class="event-dot"></div>
    <div class="event-card">
      <h3>${escapeHTML(event.title)}</h3>
      <time>${escapeHTML(event.time)}</time>
      <p>${escapeHTML(event.text)}</p>
    </div>
  `;

  timeline.appendChild(item);
});


/* OPEN INVITATION */
document.getElementById("openInvitation").addEventListener("click", () => {
  const invitation = document.getElementById("invitation");

  document.body.classList.remove("locked");
  invitation.classList.remove("hidden");
  invitation.classList.add("visible");

  window.scrollTo({
    top: window.innerHeight,
    behavior: "smooth"
  });

  startMusic();
  burst();
});


/* MUSIC
   Put your song here:
   assets/music/wedding-song.mp3
*/
const music = document.getElementById("weddingMusic");
const musicButton = document.getElementById("musicBtn");

let musicPlaying = false;

function startMusic() {
  if (!music.getAttribute("src") && !music.querySelector("source")) {
    showToast("Add your MP3 to assets/music/wedding-song.mp3");
    return;
  }

  music.play()
    .then(() => {
      musicPlaying = true;
      musicButton.classList.add("playing");
    })
    .catch(() => {
      showToast("Tap the music button to start the music.");
    });
}

musicButton.addEventListener("click", () => {
  if (musicPlaying) {
    music.pause();
    musicPlaying = false;
    musicButton.classList.remove("playing");
  } else {
    startMusic();
  }
});


/* COUNTDOWN */
function updateCountdown() {
  const ids = ["days", "hours", "minutes", "seconds"];

  if (!CONFIG.wedding.date) {
    ids.forEach(id => {
      document.getElementById(id).textContent = "--";
    });
    return;
  }

  const target = new Date(CONFIG.wedding.date).getTime();

  if (Number.isNaN(target)) return;

  let diff = target - Date.now();

  if (diff <= 0) {
    ids.forEach(id => {
      document.getElementById(id).textContent = "00";
    });
    return;
  }

  const days = Math.floor(diff / 86400000);
  diff %= 86400000;

  const hours = Math.floor(diff / 3600000);
  diff %= 3600000;

  const minutes = Math.floor(diff / 60000);
  diff %= 60000;

  const seconds = Math.floor(diff / 1000);

  document.getElementById("days").textContent =
    String(days).padStart(2, "0");

  document.getElementById("hours").textContent =
    String(hours).padStart(2, "0");

  document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");

  document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


/* SCROLL REVEAL */
const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.13 }
);

document.querySelectorAll(".reveal").forEach(element => {
  revealObserver.observe(element);
});


/* ACTIVE NAV */
const navLinks = [...document.querySelectorAll(".nav-links a")];

const navSections = navLinks
  .map(link => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const navObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      navLinks.forEach(link => link.classList.remove("active"));

      const active = navLinks.find(
        link => link.getAttribute("href") === "#" + entry.target.id
      );

      if (active) active.classList.add("active");
    });
  },
  { rootMargin: "-42% 0px -48% 0px" }
);

navSections.forEach(section => navObserver.observe(section));


/* 3D TILT */
document.querySelectorAll(".tilt-card").forEach(card => {
  card.addEventListener("pointermove", event => {
    if (window.innerWidth < 900) return;

    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    card.style.transform =
      `perspective(900px)
       rotateX(${(-y * 5).toFixed(2)}deg)
       rotateY(${(x * 5).toFixed(2)}deg)
       translateY(-4px)`;
  });

  card.addEventListener("pointerleave", () => {
    card.style.transform = "";
  });
});


/* GALLERY LIGHTBOX */
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");

document.querySelectorAll(".gallery-item img").forEach(image => {
  image.addEventListener("click", () => {
    lightboxImage.src = image.src;
    lightbox.classList.add("open");
    document.body.classList.add("locked");
  });
});

function closeLightbox() {
  lightbox.classList.remove("open");
  document.body.classList.remove("locked");
}

document.getElementById("closeLightbox").addEventListener(
  "click",
  closeLightbox
);

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && lightbox.classList.contains("open")) {
    closeLightbox();
  }
});


/* RSVP DEMO
   Replace this later with Formspree/Supabase/Firebase
   when you want submissions stored online.
*/
document.getElementById("rsvpForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("rsvpName").value.trim();
  const attendance = document.getElementById("attendance").value;

  if (!name || !attendance) return;

  showToast("Thank you! Your RSVP has been recorded.");
  event.target.reset();
});


/* BACKGROUND STARS */
const stars = document.getElementById("stars");
const petals = document.getElementById("petals");

for (let i = 0; i < 90; i++) {
  const star = document.createElement("div");
  star.className = "star";
  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.animationDelay = Math.random() * 3 + "s";
  star.style.animationDuration = 1.6 + Math.random() * 3 + "s";
  stars.appendChild(star);
}

for (let i = 0; i < 16; i++) {
  const petal = document.createElement("div");
  petal.className = "petal";
  petal.style.left = Math.random() * 100 + "%";
  petal.style.animationDuration = 7 + Math.random() * 7 + "s";
  petal.style.animationDelay = Math.random() * 8 + "s";
  petals.appendChild(petal);
}


/* OPENING BURST */
function burst() {
  for (let i = 0; i < 22; i++) {
    const p = document.createElement("div");

    p.style.position = "fixed";
    p.style.left = "50%";
    p.style.top = "50%";
    p.style.width = "6px";
    p.style.height = "6px";
    p.style.borderRadius = "50%";
    p.style.background = i % 2 ? "#f0b5bf" : "#ffe2a5";
    p.style.zIndex = "200";

    document.body.appendChild(p);

    const angle = (Math.PI * 2 * i) / 22;
    const distance = 100 + Math.random() * 230;

    p.animate(
      [
        {
          transform: "translate(-50%,-50%) scale(1)",
          opacity: 1
        },
        {
          transform:
            `translate(
              calc(-50% + ${Math.cos(angle) * distance}px),
              calc(-50% + ${Math.sin(angle) * distance}px)
            ) scale(.15)`,
          opacity: 0
        }
      ],
      {
        duration: 900 + Math.random() * 400,
        easing: "cubic-bezier(.16,1,.3,1)"
      }
    ).finished.then(() => p.remove());
  }
}


/* TOAST */
let toastTimer;

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2800);
}


/* HTML ESCAPE */
function escapeHTML(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
