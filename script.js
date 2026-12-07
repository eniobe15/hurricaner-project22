
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("show");
    });
  });
}


// SCROLL PROGRESS BAR

const progressBar = document.getElementById("progressBar");

function updateProgress() {
  const scrollable =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress =
    scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

  if (progressBar) {
    progressBar.style.width = `${progress}%`;
  }
}

window.addEventListener("scroll", updateProgress);
updateProgress();


// INTERACTIVE HURRICANE MAP

const mapElement = document.getElementById("hurricaneMap");

function showMapMessage(message) {
  if (mapElement) {
    mapElement.innerHTML = `
      <div class="map-loading-message">
        <p>${message}</p>
      </div>
    `;
  }
}

function initializeHurricaneMap() {
  if (!mapElement) return;

  if (typeof L === "undefined") {
    showMapMessage(
      "The map library could not load. Check your internet connection, then refresh the page."
    );
    return;
  }

  const map = L.map("hurricaneMap", {
    scrollWheelZoom: false
  }).setView([10, 10], 2);

 
L.tileLayer(
  "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
  {
    attribution: "Tiles &copy; Esri",
    maxZoom: 18,
    minZoom: 2
  }
).addTo(map);


  const regions = {
    pacific: {
      name: "Pacific Ocean",
      center: [12, 145],
      zoom: 3,
      color: "#168a78",
      description:
        "Tropical cyclones can affect coastal Mexico, Southeast Asia, northeast Australia, and South Pacific islands.",
      area: [
        [35, 120],
        [35, 180],
        [-25, 180],
        [-25, 115]
      ]
    },

    indian: {
      name: "Indian Ocean",
      center: [-10, 85],
      zoom: 3,
      color: "#bd8134",
      description:
        "Tropical cyclones can affect India, Bangladesh, northwest Australia, east Africa, Mauritius, and Madagascar.",
      area: [
        [25, 45],
        [25, 110],
        [-35, 110],
        [-35, 45]
      ]
    },

    atlantic: {
      name: "Atlantic Ocean and Caribbean",
      center: [20, -55],
      zoom: 3,
      color: "#177da5",
      description:
        "Hurricanes can form in the Atlantic Ocean, Caribbean Sea, and Gulf of America.",
      area: [
        [40, -100],
        [40, -10],
        [-5, -10],
        [-5, -100]
      ]
    }
  };

  const markers = {};

  Object.entries(regions).forEach(([key, region]) => {
    // Highlight the approximate region
    L.polygon(region.area, {
      color: region.color,
      weight: 2,
      fillColor: region.color,
      fillOpacity: 0.17
    }).addTo(map);

    // Add a marker
    markers[key] = L.circleMarker(region.center, {
      radius: 9,
      color: "#ffffff",
      weight: 2,
      fillColor: region.color,
      fillOpacity: 1
    }).addTo(map);

    markers[key].bindPopup(`
      <div>
        <h3>${region.name}</h3>
        <p>${region.description}</p>
      </div>
    `);
  });

  // Region buttons
  document.querySelectorAll(".map-button").forEach(button => {
    button.addEventListener("click", () => {
      const key = button.dataset.location;
      const region = regions[key];

      if (!region) return;

      map.flyTo(region.center, region.zoom, {
        duration: 1.2
      });

      setTimeout(() => {
        markers[key].openPopup();
      }, 1300);
    });
  });

  // Allow the map to calculate its correct size
  setTimeout(() => {
    map.invalidateSize();
  }, 400);

  window.addEventListener("resize", () => {
    map.invalidateSize();
  });
}

initializeHurricaneMap();


// HISTORY CARDS

const historyCards = document.querySelectorAll(".history-card");

historyCards.forEach(card => {
  const details = card.querySelector("details");

  if (!details) return;

  details.addEventListener("toggle", () => {
    if (details.open) {
      historyCards.forEach(otherCard => {
        if (otherCard !== card) {
          const otherDetails = otherCard.querySelector("details");

          if (otherDetails) {
            otherDetails.open = false;
          }
        }
      });
    }
  });
});
