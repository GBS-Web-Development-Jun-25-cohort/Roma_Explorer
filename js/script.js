// Roma_Explorer City Guide - Main JavaScript
// Module: CPU4104-20C Web Development
// Author: Iulian F

const attractions = [
  {
    id: "colosseum",
    name: "The Colosseum",
    category: "landmark",
    area: "Piazza del Colosseo",
    era: "80 AD",
    rating: "4.9",
    featured: true,
    localImage: "../media/images/colosseum.jpg",
    fallbackImage: "https://commons.wikimedia.org/wiki/Special:FilePath/Colosseum_in_Rome_(1).jpg?width=800",
    alt: "Stone arches of the Roman Colosseum under a clear blue sky",
    shortDesc: "The largest ancient amphitheatre ever built, seating up to 80,000 spectators in Imperial Rome.",
    fullDesc: "Built between 70 and 80 AD under Emperors Vespasian and Titus, the Colosseum hosted gladiatorial contests and public spectacles. Today it stands as the most iconic symbol of ancient Rome.",
    hours: "08:30 - 19:15",
    ticket: "18 EUR (includes Roman Forum & Palatine Hill)",
    bestTime: "Early morning at 08:30 or late afternoon",
    transit: "Metro Line B - Colosseo",
    tip: "Book your timed entry ticket online before visiting to skip the ticket desk queue."
  },
  {
    id: "pantheon",
    name: "The Pantheon",
    category: "landmark",
    area: "Piazza della Rotonda",
    era: "125 AD",
    rating: "4.9",
    featured: true,
    localImage: "../media/images/pantheon.jpg",
    fallbackImage: "https://commons.wikimedia.org/wiki/Special:FilePath/Rome_Pantheon_front.jpg?width=800",
    alt: "Front columns and pediment of the Pantheon in Piazza della Rotonda",
    shortDesc: "Rome's best-preserved ancient monument, famous for its huge concrete dome and open oculus.",
    fullDesc: "Rebuilt by Emperor Hadrian around 125 AD, the Pantheon features a 43-metre unreinforced concrete dome with a central opening (oculus) that lets natural sunlight and rain into the marble rotunda.",
    hours: "09:00 - 19:00",
    ticket: "5 EUR general entry",
    bestTime: "Around midday when sunlight shines straight through the dome",
    transit: "Bus 40 or 64 to Largo Argentina",
    tip: "Look at the slight curve in the marble floor designed by Roman engineers to drain rainwater."
  },
  {
    id: "trevi-fountain",
    name: "Trevi Fountain",
    category: "culture",
    area: "Trevi District",
    era: "1762",
    rating: "4.8",
    featured: true,
    localImage: "../media/images/trevi-fountain.jpg",
    fallbackImage: "https://commons.wikimedia.org/wiki/Special:FilePath/Trevi_Fountain_-_Roma.jpg?width=800",
    alt: "Baroque sculptures and blue water of the Trevi Fountain in Rome",
    shortDesc: "Iconic 18th-century Baroque fountain where visitors toss a coin to guarantee a return to Rome.",
    fullDesc: "Designed by Nicola Salvi and completed by Giuseppe Pannini in 1762, the Trevi Fountain stands at the end of the ancient Aqua Virgo aqueduct and is carved from travertine stone.",
    hours: "Open 24 hours",
    ticket: "Free",
    bestTime: "Before 07:30 AM or after 22:30 PM",
    transit: "Metro Line A - Barberini",
    tip: "Toss one coin with your right hand over your left shoulder—all coins collected go to local charities."
  },
  {
    id: "st-peters-basilica",
    name: "St. Peter's Basilica",
    category: "landmark",
    area: "Vatican City",
    era: "1626",
    rating: "4.9",
    featured: true,
    localImage: "../media/images/st-peters-basilica.jpg",
    fallbackImage: "https://commons.wikimedia.org/wiki/Special:FilePath/Basilica_di_San_Pietro_(notte).jpg?width=800",
    alt: "St. Peter's Basilica and St. Peter's Square illuminated at evening",
    shortDesc: "Monumental Renaissance basilica in Vatican City with Michelangelo's dome and Bernini's colonnade.",
    fullDesc: "Located at the heart of Vatican City, St. Peter's Basilica houses Michelangelo's Pieta sculpture and Bernini's bronze canopy over the main altar.",
    hours: "07:00 - 19:10",
    ticket: "Free basilica entry (10 EUR to climb the dome)",
    bestTime: "07:30 AM before large tour groups arrive",
    transit: "Metro Line A - Ottaviano",
    tip: "Wear clothing that covers shoulders and knees, as dress code rules are checked at the entrance."
  },
  {
    id: "sistine-chapel",
    name: "Vatican Museums & Sistine Chapel",
    category: "museum",
    area: "Vatican City",
    era: "1512",
    rating: "4.9",
    featured: true,
    localImage: "../media/images/sistine-chapel.jpg",
    fallbackImage: "https://commons.wikimedia.org/wiki/Special:FilePath/Sistine_Chapel_ceiling_03.jpg?width=800",
    alt: "Painted Renaissance ceiling frescoes inside the Sistine Chapel",
    shortDesc: "World-famous art galleries leading to Michelangelo's painted Sistine Chapel ceiling.",
    fullDesc: "The Vatican Museums display classical sculptures, the Gallery of Maps, and Raphael's Rooms, ending inside the Sistine Chapel painted by Michelangelo.",
    hours: "08:00 - 19:00 (Closed Sundays)",
    ticket: "20 EUR standard ticket",
    bestTime: "08:00 AM opening slot",
    transit: "Metro Line A - Cipro or Ottaviano",
    tip: "Photography and loud talking are not allowed inside the Sistine Chapel."
  },
  {
    id: "roman-forum",
    name: "The Roman Forum",
    category: "landmark",
    area: "Via dei Fori Imperiali",
    era: "500 BC - 300 AD",
    rating: "4.8",
    featured: true,
    localImage: "../media/images/roman-forum.jpg",
    fallbackImage: "https://commons.wikimedia.org/wiki/Special:FilePath/Roman_Forum.JPG?width=800",
    alt: "Ancient stone columns and temple ruins of the Roman Forum",
    shortDesc: "The political, religious, and public centre of ancient Roman life.",
    fullDesc: "Walk along the ancient Via Sacra past the Arch of Titus, Temple of Saturn, and Senate House where Roman citizens gathered for speeches and elections.",
    hours: "08:30 - 19:15",
    ticket: "Included with Colosseum ticket",
    bestTime: "Late afternoon golden light",
    transit: "Metro Line B - Colosseo",
    tip: "Walk up to the Palatine Hill viewpoint for the best panoramic photo over the Forum ruins."
  },
  {
    id: "piazza-navona",
    name: "Piazza Navona",
    category: "square",
    area: "Parione District",
    era: "1651",
    rating: "4.8",
    featured: false,
    localImage: "../media/images/piazza-navona.jpg",
    fallbackImage: "https://commons.wikimedia.org/wiki/Special:FilePath/Piazza_Navona_Rome.jpg?width=800",
    alt: "Piazza Navona square with Bernini's Fountain of the Four Rivers",
    shortDesc: "Lively oval Baroque square built on the footprint of an ancient Roman stadium.",
    fullDesc: "Surrounded by historic buildings and outdoor cafes, Piazza Navona is famous for Bernini's Fountain of the Four Rivers in the centre of the square.",
    hours: "Open 24 hours",
    ticket: "Free",
    bestTime: "Early evening",
    transit: "Bus 70 or 87 to Rinascimento",
    tip: "Notice the oval shape of the square—it follows the exact track of Emperor Domitian's stadium."
  },
  {
    id: "castel-sant-angelo",
    name: "Castel Sant'Angelo",
    category: "landmark",
    area: "Lungotevere Castello",
    era: "139 AD",
    rating: "4.7",
    featured: false,
    localImage: "../media/images/castel-sant-angelo.jpg",
    fallbackImage: "https://commons.wikimedia.org/wiki/Special:FilePath/Castel_Sant'Angelo.jpg?width=800",
    alt: "Round stone fortress of Castel Sant'Angelo beside the Tiber River",
    shortDesc: "Cylindrical riverside fortress originally built as Emperor Hadrian's mausoleum.",
    fullDesc: "Later used as a papal castle connected to the Vatican by a fortified wall, Castel Sant'Angelo offers rooftop terrace views across the Tiber River.",
    hours: "09:00 - 19:30 (Closed Mondays)",
    ticket: "16 EUR general entry",
    bestTime: "Sunset from Ponte Sant'Angelo bridge",
    transit: "Bus 40 or 62 to Piazza Pia",
    tip: "Walk across the pedestrian bridge lined with ten marble angel statues at dusk."
  },
  {
    id: "spanish-steps",
    name: "The Spanish Steps",
    category: "square",
    area: "Piazza di Spagna",
    era: "1725",
    rating: "4.7",
    featured: false,
    localImage: "../media/images/spanish-steps.jpg",
    fallbackImage: "https://commons.wikimedia.org/wiki/Special:FilePath/Spanish_steps_Rome_Italy.jpg?width=800",
    alt: "135 stone steps rising from Piazza di Spagna to Trinita dei Monti church",
    shortDesc: "Famous 135-step staircase connecting Piazza di Spagna to Trinita dei Monti church.",
    fullDesc: "Built in 1725, the wide Rococo staircase rises above Bernini's boat-shaped fountain in Piazza di Spagna.",
    hours: "Open 24 hours",
    ticket: "Free",
    bestTime: "Early morning",
    transit: "Metro Line A - Spagna",
    tip: "Sitting on the steps is not allowed in Rome to protect the historic marble."
  },
  {
    id: "galleria-borghese",
    name: "Galleria Borghese",
    category: "museum",
    area: "Villa Borghese Park",
    era: "1613",
    rating: "4.9",
    featured: false,
    localImage: "../media/images/galleria-borghese.jpg",
    fallbackImage: "https://commons.wikimedia.org/wiki/Special:FilePath/Galleria_Borghese.jpg?width=800",
    alt: "Historic Villa Borghese museum building surrounded by park gardens",
    shortDesc: "Art gallery inside Villa Borghese gardens featuring sculptures by Bernini and paintings by Caravaggio.",
    fullDesc: "Set inside Rome's largest central park, the villa displays Bernini's Apollo and Daphne alongside six paintings by Caravaggio.",
    hours: "09:00 - 19:00 (Closed Mondays)",
    ticket: "15 EUR (advance booking required)",
    bestTime: "09:00 AM entry slot",
    transit: "Metro Line A - Flaminio",
    tip: "Tickets must be booked in advance because visitor numbers are capped every two hours."
  },
  {
    id: "trastevere",
    name: "Trastevere Quarter",
    category: "food",
    area: "Trastevere",
    era: "Medieval",
    rating: "4.8",
    featured: false,
    localImage: "../media/images/trastevere.jpg",
    fallbackImage: "https://commons.wikimedia.org/wiki/Special:FilePath/Trastevere,_Rome,_Lazio,_Italy_-_panoramio.jpg?width=800",
    alt: "Narrow cobblestone street with ivy-covered buildings in Trastevere",
    shortDesc: "Charming cobblestone neighbourhood known for traditional Roman trattorias and evening atmosphere.",
    fullDesc: "Located across the Tiber River, Trastevere is the best place to try classic Roman dishes like cacio e pepe, carbonara, and suppli.",
    hours: "Open 24 hours",
    ticket: "Free to explore",
    bestTime: "Dinner time from 19:30 onwards",
    transit: "Tram 8 from Piazza Venezia",
    tip: "Visit Basilica di Santa Maria in Trastevere to see its 12th-century golden mosaics."
  },
  {
    id: "campo-de-fiori",
    name: "Campo de' Fiori Market",
    category: "food",
    area: "Parione",
    era: "1456",
    rating: "4.6",
    featured: false,
    localImage: "../media/images/campo-de-fiori.jpg",
    fallbackImage: "https://commons.wikimedia.org/wiki/Special:FilePath/Campo_dei_Fiori.jpg?width=800",
    alt: "Outdoor fruit, vegetable, and flower market stalls at Campo de Fiori",
    shortDesc: "Historic open-air morning market selling fresh Italian produce, spices, and flowers.",
    fullDesc: "Every morning except Sunday, Campo de' Fiori fills with colourful market stalls selling seasonal fruit, olive oil, pasta, and local cheeses.",
    hours: "Market: Mon - Sat 07:00 - 14:00",
    ticket: "Free",
    bestTime: "09:30 AM while the market is busy",
    transit: "Bus 46 or 64 to Corso Vittorio Emanuele",
    tip: "Visit in the morning for the market, as stalls pack away by early afternoon."
  }
];

const FAVOURITES_KEY = "roma_explorer_saved_ids";
const THEME_KEY = "roma_explorer_theme";

function setPlaceImage(imgElement, place) {
  imgElement.src = place.localImage;
  imgElement.alt = place.alt;
  imgElement.onerror = function () {
    if (this.src !== place.fallbackImage) {
      this.src = place.fallbackImage;
    }
  };
}

function getSavedIds() {
  const saved = localStorage.getItem(FAVOURITES_KEY);
  return saved ? JSON.parse(saved) : [];
}

function setSavedIds(ids) {
  localStorage.setItem(FAVOURITES_KEY, JSON.stringify(ids));
  updateSavedCounters();
}

function toggleSavedId(id) {
  let ids = getSavedIds();
  if (ids.includes(id)) {
    ids = ids.filter(item => item !== id);
  } else {
    ids.push(id);
  }
  setSavedIds(ids);
  return ids.includes(id);
}

function updateSavedCounters() {
  const total = getSavedIds().length;
  const navBadges = document.querySelectorAll(".fav-count");
  navBadges.forEach(badge => {
    badge.textContent = total;
  });

  const pageTotal = document.getElementById("saved-total-text");
  if (pageTotal) {
    pageTotal.textContent = total === 1
      ? "1 attraction saved in My Places"
      : `${total} attractions saved in My Places`;
  }
}

function setupThemeSwitch() {
  const themeBtn = document.getElementById("theme-btn");
  if (!themeBtn) return;

  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeBtn.textContent = "Night Mode";
  }

  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    const isLight = document.body.classList.contains("light-theme");
    localStorage.setItem(THEME_KEY, isLight ? "light" : "dark");
    themeBtn.textContent = isLight ? "Night Mode" : "Daylight Mode";
  });
}

function setupMobileNav() {
  const menuBtn = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  if (!menuBtn || !navMenu) return;

  menuBtn.addEventListener("click", () => {
    const expanded = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", String(!expanded));
    navMenu.classList.toggle("open");
  });
}

function buildAttractionCard(place, isFavouritesPage = false) {
  const savedIds = getSavedIds();
  const isSaved = savedIds.includes(place.id);

  const card = document.createElement("article");
  card.className = "attraction-card";

  const imgWrap = document.createElement("div");
  imgWrap.className = "card-image-box";

  const img = document.createElement("img");
  img.loading = "lazy";
  setPlaceImage(img, place);

  const ratingBadge = document.createElement("span");
  ratingBadge.className = "card-rating";
  ratingBadge.textContent = `★ ${place.rating}`;

  const eraBadge = document.createElement("span");
  eraBadge.className = "card-era";
  eraBadge.textContent = place.era;

  imgWrap.appendChild(img);
  imgWrap.appendChild(ratingBadge);
  imgWrap.appendChild(eraBadge);

  const content = document.createElement("div");
  content.className = "card-content";

  const topRow = document.createElement("div");
  topRow.className = "card-top-row";

  const catTag = document.createElement("span");
  catTag.className = "category-tag";
  catTag.textContent = place.category;

  const areaText = document.createElement("span");
  areaText.className = "area-text";
  areaText.textContent = place.area;

  topRow.appendChild(catTag);
  topRow.appendChild(areaText);

  const title = document.createElement("h3");
  title.className = "card-title";
  title.textContent = place.name;

  const desc = document.createElement("p");
  desc.className = "card-desc";
  desc.textContent = place.shortDesc;

  const btnRow = document.createElement("div");
  btnRow.className = "card-buttons";

  const viewBtn = document.createElement("button");
  viewBtn.type = "button";
  viewBtn.className = "btn btn-outline";
  viewBtn.textContent = "View Details";
  viewBtn.addEventListener("click", () => showAttractionModal(place));

  const favBtn = document.createElement("button");
  favBtn.type = "button";
  favBtn.className = isSaved ? "btn btn-saved" : "btn btn-primary";

  if (isFavouritesPage) {
    favBtn.textContent = "Remove";
    favBtn.addEventListener("click", () => {
      toggleSavedId(place.id);
      renderFavouritesPage();
    });
  } else {
    favBtn.textContent = isSaved ? "Saved ✓" : "Add to Favourites";
    favBtn.addEventListener("click", () => {
      const nowSaved = toggleSavedId(place.id);
      favBtn.className = nowSaved ? "btn btn-saved" : "btn btn-primary";
      favBtn.textContent = nowSaved ? "Saved ✓" : "Add to Favourites";
    });
  }

  btnRow.appendChild(viewBtn);
  btnRow.appendChild(favBtn);

  content.appendChild(topRow);
  content.appendChild(title);
  content.appendChild(desc);
  content.appendChild(btnRow);

  card.appendChild(imgWrap);
  card.appendChild(content);

  return card;
}

function showAttractionModal(place) {
  const modal = document.getElementById("detail-modal");
  if (!modal) return;

  const modalImg = document.getElementById("modal-img");
  setPlaceImage(modalImg, place);

  document.getElementById("modal-title").textContent = place.name;
  document.getElementById("modal-category").textContent = place.category.toUpperCase();
  document.getElementById("modal-area").textContent = place.area;
  document.getElementById("modal-desc").textContent = place.fullDesc;
  document.getElementById("modal-hours").textContent = place.hours;
  document.getElementById("modal-ticket").textContent = place.ticket;
  document.getElementById("modal-time").textContent = place.bestTime;
  document.getElementById("modal-transit").textContent = place.transit;
  document.getElementById("modal-tip").textContent = place.tip;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function setupModalClose() {
  const modal = document.getElementById("detail-modal");
  const closeBtn = document.getElementById("modal-close");
  if (!modal || !closeBtn) return;

  closeBtn.addEventListener("click", () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  });

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
    }
  });
}

function renderHomePage() {
  const collage = document.getElementById("hero-collage");
  const featuredGrid = document.getElementById("featured-grid");

  if (collage) {
    collage.innerHTML = "";
    attractions.forEach(place => {
      const tile = document.createElement("div");
      tile.className = "collage-item";
      tile.setAttribute("role", "button");
      tile.setAttribute("tabindex", "0");
      tile.setAttribute("aria-label", `Open details for ${place.name}`);

      const img = document.createElement("img");
      setPlaceImage(img, place);

      const label = document.createElement("span");
      label.textContent = place.name;

      tile.appendChild(img);
      tile.appendChild(label);

      tile.addEventListener("click", () => showAttractionModal(place));
      tile.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          showAttractionModal(place);
        }
      });

      collage.appendChild(tile);
    });
  }

  if (featuredGrid) {
    featuredGrid.innerHTML = "";
    const featuredItems = attractions.filter(item => item.featured);
    featuredItems.forEach(place => {
      featuredGrid.appendChild(buildAttractionCard(place));
    });
  }
}

function renderAttractionsPage() {
  const grid = document.getElementById("attractions-grid");
  if (!grid) return;

  const filterBtns = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("search-box");
  const countLabel = document.getElementById("results-count");

  let selectedCategory = "all";
  let searchText = "";

  function updateList() {
    const query = searchText.trim().toLowerCase();
    const filtered = attractions.filter(place => {
      const matchesCategory = selectedCategory === "all" || place.category === selectedCategory;
      const matchesSearch =
        place.name.toLowerCase().includes(query) ||
        place.shortDesc.toLowerCase().includes(query) ||
        place.area.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });

    grid.innerHTML = "";
    if (countLabel) {
      countLabel.textContent = `Showing ${filtered.length} of ${attractions.length} attractions`;
    }

    if (filtered.length === 0) {
      const msg = document.createElement("p");
      msg.className = "empty-message";
      msg.textContent = "No attractions found matching your search. Try another keyword or reset the filter.";
      grid.appendChild(msg);
      return;
    }

    filtered.forEach(place => {
      grid.appendChild(buildAttractionCard(place));
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      selectedCategory = btn.dataset.category;
      updateList();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchText = e.target.value;
      updateList();
    });
  }

  updateList();
}

function renderFavouritesPage() {
  const grid = document.getElementById("favourites-grid");
  const clearBtn = document.getElementById("clear-favourites-btn");
  if (!grid) return;

  const savedIds = getSavedIds();
  grid.innerHTML = "";

  if (savedIds.length === 0) {
    const emptyBox = document.createElement("div");
    emptyBox.className = "empty-box";
    emptyBox.innerHTML = `
      <h3>No saved attractions yet</h3>
      <p>Go to the Attractions page and click "Add to Favourites" on any place you want to visit in Rome.</p>
      <a href="attractions.html" class="btn btn-primary">Browse Attractions</a>
    `;
    grid.appendChild(emptyBox);
    if (clearBtn) clearBtn.style.display = "none";
    return;
  }

  if (clearBtn) {
    clearBtn.style.display = "inline-block";
    clearBtn.onclick = () => {
      setSavedIds([]);
      renderFavouritesPage();
    };
  }

  savedIds.forEach(id => {
    const place = attractions.find(item => item.id === id);
    if (place) {
      grid.appendChild(buildAttractionCard(place, true));
    }
  });
}

function setupContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const nameInput = document.getElementById("visitor-name");
  const emailInput = document.getElementById("visitor-email");
  const messageInput = document.getElementById("visitor-message");
  const statusBox = document.getElementById("form-status");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameVal = nameInput.value.trim();
    const emailVal = emailInput.value.trim();
    const messageVal = messageInput.value.trim();

    document.getElementById("name-error").textContent = "";
    document.getElementById("email-error").textContent = "";
    document.getElementById("message-error").textContent = "";
    statusBox.textContent = "";
    statusBox.className = "form-status";

    let valid = true;

    if (nameVal.length < 2) {
      document.getElementById("name-error").textContent = "Please enter your name (at least 2 characters).";
      valid = false;
    }

    if (!emailVal.includes("@") || !emailVal.includes(".")) {
      document.getElementById("email-error").textContent = "Please enter a valid email address.";
      valid = false;
    }

    if (messageVal.length < 10) {
      document.getElementById("message-error").textContent = "Please write a message of at least 10 characters.";
      valid = false;
    }

    if (!valid) {
      statusBox.classList.add("error");
      statusBox.textContent = "Please fix the errors above before submitting.";
      return;
    }

    statusBox.classList.add("success");
    statusBox.textContent = `Thank you, ${nameVal}! Your enquiry has been sent.`;
    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateSavedCounters();
  setupThemeSwitch();
  setupMobileNav();
  setupModalClose();
  renderHomePage();
  renderAttractionsPage();
  renderFavouritesPage();
  setupContactForm();
});
