// INIT MAP
var map = L.map('map').setView([-0.5, 104.5], 10);

// TILE
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap'
}).addTo(map);

// GLOBAL STATE
let selectedMarker = null;
let routingControl = null;
let isLoggedIn = false;
// DUMMY DATA (SIMULASI AI)
const placesData = [
  {
    name: "Pantai Trikora",
    lat: -0.9145,
    lng: 104.4586,
    image: "https://source.unsplash.com/300x200/?beach",
    rating: 4.5,
    category: "pantai"
  },
  {
    name: "Lagoi Bay",
    lat: 1.1745,
    lng: 104.1333,
    image: "https://source.unsplash.com/300x200/?resort",
    rating: 4.7,
    category: "pantai"
  }
];
function lockFilter() {
  const lock = document.getElementById("filterLock");
  const btn = document.getElementById("filterBtn");
  const select = document.getElementById("category");

  if (lock) lock.style.display = "flex";

  if (btn) btn.disabled = true;
  if (select) select.disabled = true;
}
// FILTER → AI SIMULATION
function getRecommendations() {
  if (!isLoggedIn) {
    window.location.href = "/";
    return;
  }

  const category = document.getElementById("category").value;

  const filtered = placesData.filter(p =>
    category === "" || p.category === category
  );

  showResults(filtered);
}

// SHOW RESULT
function showResults(data) {
  const sidebar = document.getElementById("resultSidebar");

  sidebar.style.display = "block";

  sidebar.innerHTML = data.map(place => `
    <div class="result-card"
         onmouseenter="previewPlace(${place.lat}, ${place.lng})">
      <img src="${place.image}" />
      <h4>${place.name}</h4>
      <p>⭐ ${place.rating}</p>
      <button onclick="selectPlace(${place.lat}, ${place.lng})">
        Pilih
      </button>
    </div>
  `).join("");
}

// HOVER PREVIEW
function previewPlace(lat, lng) {
}

// SELECT PLACE + ROUTE
function selectPlace(lat, lng) {

  // hapus marker lama
  if (selectedMarker) {
    map.removeLayer(selectedMarker);
  }

  // hapus route lama
  if (routingControl) {
    map.removeControl(routingControl);
  }

  // marker baru
  selectedMarker = L.marker([lat, lng]).addTo(map);

  map.setView([lat, lng], 14);

  // posisi user dummy
  const userLat = -0.5;
  const userLng = 104.5;

  // ROUTE
  routingControl = L.Routing.control({
    waypoints: [
      L.latLng(userLat, userLng),
      L.latLng(lat, lng)
    ],
    routeWhileDragging: false,
    show: false,
    createMarker: () => null   // ❗ HILANGKAN marker bawaan routing
  }).addTo(map);
}

fetch("/check-auth")
  .then(res => res.json())
  .then(data => {
    isLoggedIn = data.logged_in;
    console.log("LOGIN STATUS:", isLoggedIn);

    if (!isLoggedIn) {
      lockFilter();
    }
  });