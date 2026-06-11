// Main Application Script for MakanDip

let map;
let userMarker;
let foodMarkers = [];
let currentResults = [];
let userLocation = null;

// Initialize map on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeMap();
    setupEventListeners();
    requestUserLocation();
});

// Initialize Leaflet Map
function initializeMap() {
    map = L.map('map').setView([UNDIP_CENTER.lat, UNDIP_CENTER.lng], 15);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap',
        maxZoom: 19,
        className: 'map-tiles'
    }).addTo(map);

    // Add UNDIP center marker
    L.circleMarker([UNDIP_CENTER.lat, UNDIP_CENTER.lng], {
        radius: 8,
        fillColor: '#4A90E2',
        color: '#fff',
        weight: 2,
        opacity: 1,
        fillOpacity: 0.7
    }).addTo(map).bindPopup('<strong>📍 Pusat UNDIP Tembalang</strong>');
}

// Request user geolocation
function requestUserLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                userLocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };
                displayUserLocation();
                showToast('Lokasi Anda berhasil dideteksi!', 'success');
            },
            (error) => {
                console.log('Geolocation error:', error);
                userLocation = { ...UNDIP_CENTER };
                showToast('Menggunakan lokasi UNDIP sebagai default', 'info');
            }
        );
    } else {
        userLocation = { ...UNDIP_CENTER };
        showToast('Browser tidak mendukung geolocation', 'warning');
    }
}

// Display user location on map
function displayUserLocation() {
    if (userMarker) {
        map.removeLayer(userMarker);
    }

    userMarker = L.circleMarker([userLocation.lat, userLocation.lng], {
        radius: 10,
        fillColor: '#50C878',
        color: '#fff',
        weight: 3,
        opacity: 1,
        fillOpacity: 0.8,
        className: 'marker-user'
    }).addTo(map);

    userMarker.bindPopup('<strong>📍 Lokasi Anda</strong>');

    // Center map on user location
    map.setView([userLocation.lat, userLocation.lng], 15);
}

// Setup event listeners
function setupEventListeners() {
    document.getElementById('search-btn').addEventListener('click', performSearch);
    document.getElementById('search-name').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });

    // Real-time filter listeners
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            // Auto-search when filters change (optional)
        });
    });
}

// Perform search based on filters
function performSearch() {
    showLoading(true);

    setTimeout(() => {
        const filters = getSelectedFilters();
        let results = filterFoodPlaces(filters);

        // Calculate distance from user location
        results = results.map(place => ({
            ...place,
            distanceFromUser: calculateDistance(
                userLocation.lat,
                userLocation.lng,
                place.lat,
                place.lng
            )
        }));

        // Sort by distance
        results.sort((a, b) => a.distanceFromUser - b.distanceFromUser);

        currentResults = results;
        displayResults(results);
        updateMapMarkers(results);
        showLoading(false);

        // Show results count
        const countElement = document.getElementById('results-count');
        countElement.textContent = `Ditemukan ${results.length} tempat makan`;
        countElement.classList.add('active');
    }, 500); // Simulate processing
}

// Get selected filters
function getSelectedFilters() {
    const searchName = document.getElementById('search-name').value.toLowerCase();
    
    const prices = Array.from(document.querySelectorAll('.price-filter:checked'))
        .map(el => el.value);
    
    const distances = Array.from(document.querySelectorAll('.distance-filter:checked'))
        .map(el => el.value);
    
    const locations = Array.from(document.querySelectorAll('.location-filter:checked'))
        .map(el => el.value);
    
    const categories = Array.from(document.querySelectorAll('.category-filter:checked'))
        .map(el => el.value);

    return { searchName, prices, distances, locations, categories };
}

// Filter food places based on criteria
function filterFoodPlaces(filters) {
    return foodPlaces.filter(place => {
        // Name filter
        if (filters.searchName && !place.name.toLowerCase().includes(filters.searchName)) {
            return false;
        }

        // Price filter
        if (filters.prices.length > 0) {
            const placePrice = place.price;
            const matchesPrice = filters.prices.some(range => {
                if (range === '0-10000') return placePrice < 10000;
                if (range === '10000-20000') return placePrice >= 10000 && placePrice < 20000;
                if (range === '20000-35000') return placePrice >= 20000 && placePrice < 35000;
                if (range === '35000+') return placePrice >= 35000;
                return false;
            });
            if (!matchesPrice) return false;
        }

        // Category filter
        if (filters.categories.length > 0 && !filters.categories.includes(place.category)) {
            return false;
        }

        // Location filter
        if (filters.locations.length > 0 && !filters.locations.includes(place.location)) {
            return false;
        }

        return true;
    });
}

// Calculate distance in meters for display
function getDistanceDisplay(distanceKm) {
    if (distanceKm < 1) {
        return Math.round(distanceKm * 1000) + ' m';
    }
    return (distanceKm).toFixed(1) + ' km';
}

// Display results in sidebar
function displayResults(results) {
    const resultsList = document.getElementById('results-list');
    resultsList.innerHTML = '';

    if (results.length === 0) {
        resultsList.innerHTML = '<p style="text-align: center; color: #95A5A6; padding: 2rem; font-size: 0.9rem;">Tidak ada tempat makan yang sesuai filter</p>';
        return;
    }

    results.forEach((place, index) => {
        const card = createResultCard(place);
        resultsList.appendChild(card);
        
        // Stagger animation
        setTimeout(() => {
            card.style.animation = 'cardIn 0.3s ease-out forwards';
        }, index * 50);
    });
}

// Create result card HTML
function createResultCard(place) {
    const card = document.createElement('div');
    card.className = 'result-card';

    const priceDisplay = place.price >= 35000 ? `Rp${Math.round(place.price / 1000)}rb+` : `Rp${place.price.toLocaleString('id-ID')}`;
    const categoryDisplay = getCategoryLabel(place.category);

    card.innerHTML = `
        <div class="result-card-image">
            <span class="placeholder">${place.image}</span>
        </div>
        <div class="result-card-content">
            <div class="result-card-name">${place.name}</div>
            <div class="result-card-meta">
                <span class="result-card-distance">📍 ${getDistanceDisplay(place.distanceFromUser)}</span>
                <span class="result-card-rating">⭐ ${place.rating}</span>
            </div>
            <div class="result-card-price">${priceDisplay}</div>
            <div class="result-card-category">${categoryDisplay}</div>
            <div class="result-card-address">${place.address}</div>
            <button class="result-card-button" onclick="openInMaps(${place.lat}, ${place.lng})">Lihat di Maps</button>
        </div>
    `;

    // Click card to focus on map marker
    card.addEventListener('click', () => {
        map.setView([place.lat, place.lng], 16);
        
        // Flash the marker
        const marker = foodMarkers.find(m => m.placeId === place.id);
        if (marker) {
            marker.marker.openPopup();
        }
    });

    return card;
}

// Get category label
function getCategoryLabel(category) {
    const labels = {
        'warung-makan': 'Warung Makan',
        'restoran': 'Restoran',
        'cafe': 'Cafe',
        'makanan-indonesia': 'Indonesia',
        'makanan-cepat-saji': 'Fast Food',
        'minuman-dessert': 'Minuman & Dessert'
    };
    return labels[category] || category;
}

// Update map markers based on results
function updateMapMarkers(results) {
    // Clear existing food markers
    foodMarkers.forEach(m => map.removeLayer(m.marker));
    foodMarkers = [];

    // Add new markers for results
    results.forEach((place) => {
        const marker = L.circleMarker([place.lat, place.lng], {
            radius: 7,
            fillColor: '#FF9F43',
            color: '#fff',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.8
        }).addTo(map);

        const priceDisplay = place.price >= 35000 ? `Rp${Math.round(place.price / 1000)}rb+` : `Rp${place.price.toLocaleString('id-ID')}`;
        const popupContent = `
            <div style="font-size: 0.85rem;">
                <strong>${place.name}</strong><br>
                ${place.image} ${getCategoryLabel(place.category)}<br>
                ⭐ ${place.rating} | ${priceDisplay}<br>
                📍 ${getDistanceDisplay(place.distanceFromUser)}<br>
                <small>${place.address}</small>
            </div>
        `;

        marker.bindPopup(popupContent);

        foodMarkers.push({
            placeId: place.id,
            marker: marker
        });

        // Animate marker appearance
        marker.setStyle({ opacity: 0 });
        setTimeout(() => {
            marker.setStyle({ opacity: 1 });
        }, 100);
    });

    // Fit map to show all markers
    if (results.length > 0) {
        const group = new L.featureGroup(foodMarkers.map(m => m.marker));
        map.fitBounds(group.getBounds().pad(0.1), { maxZoom: 16 });
    }
}

// Open in Google Maps
function openInMaps(lat, lng) {
    const mapsUrl = `https://www.google.com/maps/search/${lat},${lng}`;
    window.open(mapsUrl, '_blank');
}

// Show loading indicator
function showLoading(show) {
    const loading = document.getElementById('loading');
    if (show) {
        loading.style.display = 'flex';
    } else {
        loading.style.display = 'none';
    }
}

// Show toast notification
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#50C878' : type === 'error' ? '#E74C3C' : '#4A90E2'};
        color: white;
        border-radius: 8px;
        font-weight: 500;
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
        max-width: 300px;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.3s ease-out forwards';
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

// Quick search function for demo (optional)
function quickSearch(category) {
    // Clear all filters
    document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);

    // Select category
    if (category === 'all') {
        // Show all
    } else {
        document.querySelector(`.category-filter[value="${category}"]`).checked = true;
    }

    // Perform search
    performSearch();
}

// Responsive map resize
window.addEventListener('resize', () => {
    if (map) {
        map.invalidateSize();
    }
});

// Add keyboard shortcut for search (Ctrl+Enter or Cmd+Enter)
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        performSearch();
    }
});

// Initialize with all places on first load
window.addEventListener('load', () => {
    setTimeout(() => {
        // Optional: Load all places by default
        const results = foodPlaces.map(place => ({
            ...place,
            distanceFromUser: calculateDistance(
                userLocation.lat || UNDIP_CENTER.lat,
                userLocation.lng || UNDIP_CENTER.lng,
                place.lat,
                place.lng
            )
        }));
        
        results.sort((a, b) => a.distanceFromUser - b.distanceFromUser);
        
        currentResults = results;
        updateMapMarkers(results);
        
        const countElement = document.getElementById('results-count');
        countElement.textContent = `Tersedia ${results.length} tempat makan di sekitar UNDIP`;
        countElement.classList.add('active');
    }, 1000);
});
