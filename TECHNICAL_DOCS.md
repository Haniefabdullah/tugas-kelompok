# 🔧 TECHNICAL DOCUMENTATION - MakanDip

Dokumentasi teknis untuk developer yang ingin memahami, extend, atau maintain aplikasi MakanDip.

## 📋 Daftar Isi
1. [Architecture](#architecture)
2. [Code Structure](#code-structure)
3. [Key Functions](#key-functions)
4. [Data Flow](#data-flow)
5. [Customization Guide](#customization-guide)
6. [Performance Optimization](#performance-optimization)

---

## 🏗️ Architecture

### High Level Overview
```
┌─────────────────────────────────────────┐
│           Browser / Client              │
├─────────────────────────────────────────┤
│                                         │
│  ┌──────────────┐  ┌────────────────┐  │
│  │   HTML DOM   │  │   JavaScript   │  │
│  │   (index)    │  │   (script.js)  │  │
│  └──────────────┘  └────────────────┘  │
│         │                   │           │
│         └───────────────────┘           │
│                  │                      │
│         ┌────────┴─────────┐           │
│         │                  │           │
│    ┌─────────┐      ┌─────────────┐   │
│    │ CSS     │      │   Leaflet   │   │
│    │ Styles  │      │   Map API   │   │
│    └─────────┘      └─────────────┘   │
│         │                  │           │
│         └──────────────────┘           │
│                  │                     │
│         ┌────────┴────────┐           │
│         │                 │           │
│    ┌─────────┐     ┌──────────────┐  │
│    │ Local   │     │ OpenStreetMap│  │
│    │ Data    │     │ Tiles Server │  │
│    │ (data)  │     └──────────────┘  │
│    └─────────┘                        │
│                                       │
└─────────────────────────────────────────┘
```

### Layers

**Presentation Layer**
- HTML5 semantic markup
- CSS3 styling dengan responsive design
- UI components (buttons, cards, filters)

**Logic Layer**
- Filter parsing dan validation
- Distance calculation algorithm
- Sorting dan ranking logic
- Event handling

**Data Layer**
- Mock data tempat makan (28 entries)
- User geolocation data
- Search/filter state

**External Services**
- Leaflet.js untuk map rendering
- OpenStreetMap untuk tile data
- Browser Geolocation API

---

## 📁 Code Structure

### File Organization

```
project/
├── index.html          # HTML structure & layout
├── styles.css          # All styling (no external CSS)
├── script.js           # Main application logic (460+ lines)
├── data.js             # Mock data (28 food places)
├── README.md           # Full documentation
├── PANDUAN_PENGGUNA.md # User guide in Indonesian
└── TECH_DOCS.md        # This file
```

### index.html Structure
```html
<!DOCTYPE html>
<html lang="id">
  <head>
    <meta charset="UTF-8">
    <!-- Leaflet CSS -->
    <!-- Custom CSS -->
  </head>
  <body>
    <div class="app-container">
      <header>         <!-- Header dengan logo -->
      <main>
        <aside>        <!-- Sidebar: filters -->
        <main>         <!-- Right panel: map -->
      </main>
    </div>
    
    <script>           <!-- Leaflet, data, main script -->
  </body>
</html>
```

---

## ⚙️ Key Functions

### Main Initialization (script.js)

```javascript
// 1. Initialize pada page load
document.addEventListener('DOMContentLoaded', initializeApp);

// 2. Setup map
function initializeMap()
  └─ L.map() - Create map instance
  └─ L.tileLayer() - Add OpenStreetMap tiles
  └─ L.circleMarker() - Add UNDIP center marker

// 3. Request geolocation
function requestUserLocation()
  └─ navigator.geolocation.getCurrentPosition()
  └─ displayUserLocation()
  └─ showToast()

// 4. Setup listeners
function setupEventListeners()
  └─ search-btn click
  └─ search-name keypress
  └─ checkbox change (optional)
```

### Search & Filter Functions

```javascript
// Main search flow
performSearch()
  ├─ showLoading(true)
  ├─ getSelectedFilters()
  ├─ filterFoodPlaces()
  ├─ calculateDistance() for each result
  ├─ sort by distance
  ├─ displayResults()
  ├─ updateMapMarkers()
  └─ showLoading(false)

// Filter parsing
getSelectedFilters()
  ├─ searchName - from text input
  ├─ prices - from checkboxes
  ├─ distances - from checkboxes
  ├─ locations - from checkboxes
  └─ categories - from checkboxes

// Filter application
filterFoodPlaces(filters)
  ├─ Check name match (case-insensitive)
  ├─ Check price range
  ├─ Check category match
  └─ Check location match

// Distance calculation (Haversine formula)
calculateDistance(lat1, lng1, lat2, lng2)
  └─ Returns distance in km
```

### Display Functions

```javascript
// Display result cards
displayResults(results)
  ├─ Clear previous results
  ├─ Loop through results
  ├─ createResultCard() for each
  └─ Add staggered animation

// Create single card
createResultCard(place)
  ├─ Build card HTML
  ├─ Add click listener (focus map)
  └─ Return card element

// Update map markers
updateMapMarkers(results)
  ├─ Remove old food markers
  ├─ Add new markers (orange circles)
  ├─ Add popup for each marker
  ├─ Add animation
  └─ fitBounds to show all

// Utility displays
getDistanceDisplay(km)        // Convert km to readable format
getCategoryLabel(category)    // Get readable category name
showToast(message, type)      // Show notification popup
showLoading(show)             // Toggle loading indicator
```

---

## 📊 Data Flow

### User Interaction Flow

```
User Action
    │
    ├─ Select filter checkboxes
    │
    ├─ Type in search box
    │
    └─ Click "Cari Tempat Makan" button
         │
         └─ performSearch()
              │
              ├─ getSelectedFilters()
              │   └─ Parse checkboxes & input
              │
              ├─ filterFoodPlaces(filters)
              │   ├─ Apply name filter
              │   ├─ Apply price filter
              │   ├─ Apply category filter
              │   └─ Apply location filter
              │
              ├─ calculateDistance() × n results
              │   └─ Haversine distance formula
              │
              ├─ sort(by distance ascending)
              │
              ├─ displayResults()
              │   └─ Render cards with animations
              │
              └─ updateMapMarkers()
                  ├─ Remove old markers
                  ├─ Add new markers
                  ├─ Add popups
                  └─ Fit map bounds
```

### Data Structure: Food Place Object

```javascript
{
  id: 1,                              // Unique identifier
  name: "Warung Nasi Kuning Mbak Siti",
  lat: -7.0965,                       // Latitude
  lng: 110.4375,                      // Longitude
  category: "warung-makan",           // One of 6 categories
  price: 12000,                       // Average price in Rp
  rating: 4.5,                        // 0-5 stars
  address: "Jl. Tembalang Raya, UNDIP",
  location: "sekitar-undip",          // One of 7 locations
  image: "🍚",                        // Emoji icon
  distance: 0.15,                     // In km (calculated)
  description: "Nasi kuning dengan lauk yang lezat..."
}
```

### Filter State Structure

```javascript
{
  searchName: "kuning",               // String, case-insensitive
  prices: ["0-10000", "10000-20000"], // Array of ranges
  distances: ["0-500"],               // Array of ranges (meters)
  locations: ["sekitar-undip"],       // Array of location codes
  categories: ["warung-makan"]        // Array of category codes
}
```

---

## 🛠️ Customization Guide

### 1. Menambah Tempat Makan Baru

Edit `data.js`:

```javascript
foodPlaces.push({
  id: 29,
  name: "Nama Tempat Makan Baru",
  lat: -7.0975,  // Dapatkan dari Google Maps
  lng: 110.4369,
  category: "cafe",              // warung-makan, restoran, cafe, etc
  price: 25000,
  rating: 4.5,
  address: "Jl. Nama Jalan No. XX",
  location: "sekitar-undip",     // atau lokasi lainnya
  image: "☕",                    // Ganti emoji sesuai jenis
  distance: 0.2,                 // Akan dihitung otomatis
  description: "Deskripsi tempat makan"
});
```

### 2. Menambah Kategori Baru

**Step 1:** Update `data.js` - tambah category ke place object

**Step 2:** Update `index.html` - tambah checkbox di filter kategori

```html
<label class="checkbox-item">
  <input type="checkbox" class="category-filter" value="kategori-baru">
  <span>Kategori Baru</span>
</label>
```

**Step 3:** Update `script.js` - tambah label di function

```javascript
function getCategoryLabel(category) {
  const labels = {
    // ... existing labels
    'kategori-baru': 'Kategori Baru'
  };
  return labels[category] || category;
}
```

### 3. Menambah Lokasi Baru

**Step 1:** Update `data.js` - tambah location ke place objects

**Step 2:** Update `index.html` - tambah checkbox di filter lokasi

```html
<label class="checkbox-item">
  <input type="checkbox" class="location-filter" value="lokasi-baru">
  <span>Lokasi Baru</span>
</label>
```

### 4. Mengubah Warna Tema

Edit variabel CSS di `styles.css`:

```css
:root {
  --primary-color: #4A90E2;      /* Main blue */
  --accent-color: #50C878;        /* Accent green */
  --warning-color: #FF9F43;       /* Orange */
  --neutral-light: #F8F9FA;       /* Light background */
  --neutral-dark: #2C3E50;        /* Dark text */
}
```

### 5. Mengubah Zoom Level Default

Edit di `script.js`:

```javascript
function initializeMap() {
  map = L.map('map').setView([UNDIP_CENTER.lat, UNDIP_CENTER.lng], 15);
  //                                                            ↑
  //                                                        Ubah angka ini
  //                                        (15 = zoom level, lebih besar = lebih zoom)
}
```

### 6. Mengubah Marker Style

Edit di `script.js` - function `updateMapMarkers()`:

```javascript
const marker = L.circleMarker([place.lat, place.lng], {
  radius: 7,              // Ukuran marker
  fillColor: '#FF9F43',   // Warna fill
  color: '#fff',          // Warna border
  weight: 2,              // Tebal border
  opacity: 1,             // Opacity border
  fillOpacity: 0.8        // Opacity fill
}).addTo(map);
```

---

## ⚡ Performance Optimization

### Current Performance

- **Bundle Size**: ~150 KB (HTML + CSS + JS)
- **Library Size**: Leaflet ~40 KB
- **Map Tiles**: ~200-500 KB per map view (cached by browser)
- **Search Time**: < 500ms (simulated)
- **Distance Calc**: O(n) for n results

### Optimization Tips

#### 1. Lazy Load Leaflet

Jika library luar tidak critical untuk initial load:

```javascript
// Load Leaflet asynchronously
async function loadLeaflet() {
  const script = document.createElement('script');
  script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
  await new Promise(resolve => {
    script.onload = resolve;
    document.head.appendChild(script);
  });
}
```

#### 2. Debounce Filter Changes

Untuk real-time search saat user mengetik:

```javascript
function debounce(func, delay) {
  let timeoutId;
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

// Usage
const debouncedSearch = debounce(performSearch, 300);
```

#### 3. Cache Distance Calculations

```javascript
const distanceCache = new Map();

function getCachedDistance(lat1, lng1, lat2, lng2) {
  const key = `${lat1},${lng1},${lat2},${lng2}`;
  if (distanceCache.has(key)) return distanceCache.get(key);
  
  const distance = calculateDistance(lat1, lng1, lat2, lng2);
  distanceCache.set(key, distance);
  return distance;
}
```

#### 4. Virtual Scrolling untuk Banyak Results

Jika ada 100+ tempat makan:

```javascript
// Hanya render visible cards
function virtualScroll(results, containerHeight) {
  const itemHeight = 150; // px
  const visibleCount = Math.ceil(containerHeight / itemHeight) + 2;
  return results.slice(0, visibleCount);
}
```

#### 5. Progressive Enhancement

- Peta bisa tampil dengan tile cache yang baik
- Results bisa sorted offline
- Filters bisa work tanpa internet (hanya untuk data)

---

## 🐛 Debugging Tips

### Console Logging

```javascript
// Add di script.js untuk debug
console.log('Current Filters:', getSelectedFilters());
console.log('Filtered Results:', filterFoodPlaces(filters));
console.log('User Location:', userLocation);
console.log('Food Markers:', foodMarkers);
```

### Check Browser Console

Press `F12` → Console tab untuk melihat:
- Error messages
- Warning
- Log output

### Common Issues & Solutions

| Issue | Cause | Solution |
|-------|-------|----------|
| Peta blank | Tile loading failed | Check internet, wait for tiles |
| Markers tidak muncul | Distance calc error | Check coordinates di data.js |
| Filter tidak work | Checkbox value mismatch | Check value di HTML vs JS |
| Slow search | Too much data | Optimize distance calc atau cache |

### Browser DevTools Tips

```javascript
// Di console, coba:
window.foodPlaces.length            // Lihat jumlah data
window.userLocation                 // Lihat lokasi user
window.currentResults.length        // Lihat hasil terakhir
window.map.getZoom()               // Lihat zoom level map
```

---

## 📈 Scaling Untuk Produksi

Jika ingin scale aplikasi ini:

### 1. Backend Database
```javascript
// Ganti data.js dengan API call
async function getFoodPlaces() {
  const response = await fetch('/api/food-places');
  return await response.json();
}
```

### 2. Real User Data
```javascript
// Implementasi authentication
const auth = await checkUserAuth();
const favorites = await getUserFavorites(auth.userId);
```

### 3. Advanced Search
```javascript
// Implementasi full-text search
const results = await searchFoodPlaces({
  query: searchTerm,
  filters: selectedFilters,
  nearCoordinates: userLocation,
  limit: 50
});
```

### 4. Caching Strategy
```javascript
// Service Worker untuk offline capability
navigator.serviceWorker.register('sw.js');
```

---

## 📚 Reference

### External APIs/Libraries
- **Leaflet.js**: https://leafletjs.com/
- **OpenStreetMap**: https://www.openstreetmap.org/
- **Geolocation API**: https://developer.mozilla.org/en-US/docs/Web/API/Geolocation_API

### Resources
- CSS Variables: https://developer.mozilla.org/en-US/docs/Web/CSS/--*
- Flexbox: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Flexible_Box_Layout
- Haversine Formula: https://en.wikipedia.org/wiki/Haversine_formula

### Git Workflow (jika pakai version control)

```bash
# Clone repo
git clone <repo-url>

# Create feature branch
git checkout -b feature/add-category

# Make changes
# ...

# Commit
git commit -m "Add new category filter"

# Push
git push origin feature/add-category

# Create Pull Request
```

---

## 🎯 Future Improvements

- [ ] Backend API integration
- [ ] User authentication & favorites
- [ ] Advanced sorting (rating, price, distance)
- [ ] Food reviews & photos
- [ ] Real-time updates
- [ ] Progressive Web App (PWA)
- [ ] Offline mode dengan Service Worker
- [ ] Analytics & tracking
- [ ] Multi-language support

---

## 📝 Notes

- Aplikasi ini adalah **client-side only** - semua data di browser
- Mock data (28 tempat makan) cukup untuk demo
- Untuk produksi, gunakan database backend
- Leaflet dipilih karena lightweight dan tidak perlu API key

---

**Version**: 1.0  
**Last Updated**: Juni 2026  
**Maintained By**: Tim Pengembang

