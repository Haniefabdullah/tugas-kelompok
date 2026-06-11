// Mock Data for Restaurants/Food Places around UNDIP Tembalang
const foodPlaces = [
    // Sekitar UNDIP
    {
        id: 1,
        name: "Warung Nasi Kuning Mbak Siti",
        lat: -7.0965,
        lng: 110.4375,
        category: "warung-makan",
        price: 12000,
        rating: 4.5,
        address: "Jl. Tembalang Raya, UNDIP",
        location: "sekitar-undip",
        image: "🍚",
        distance: 0.15,
        description: "Nasi kuning dengan lauk yang lezat dan porsi besar"
    },
    {
        id: 2,
        name: "Bakso Borobudur",
        lat: -7.0970,
        lng: 110.4370,
        category: "warung-makan",
        price: 15000,
        rating: 4.7,
        address: "Jl. Tembalang Utama",
        location: "sekitar-undip",
        image: "🍜",
        distance: 0.08,
        description: "Bakso kualitas premium dengan kuah gurih"
    },
    {
        id: 3,
        name: "Cafe Kampus Modern",
        lat: -7.0985,
        lng: 110.4365,
        category: "cafe",
        price: 25000,
        rating: 4.6,
        address: "Jl. Prof. Soedarto",
        location: "sekitar-undip",
        image: "☕",
        distance: 0.20,
        description: "Kopi specialty dan dessert modern"
    },
    {
        id: 4,
        name: "Roti Bakar Ceria",
        lat: -7.0975,
        lng: 110.4380,
        category: "warung-makan",
        price: 18000,
        rating: 4.4,
        address: "Jl. Tembalang Raya",
        location: "sekitar-undip",
        image: "🍞",
        distance: 0.18,
        description: "Roti bakar dengan berbagai pilihan topping"
    },
    {
        id: 5,
        name: "KFC Tembalang",
        lat: -7.0990,
        lng: 110.4360,
        category: "makanan-cepat-saji",
        price: 35000,
        rating: 4.3,
        address: "Jl. Prof. Soedarto",
        location: "sekitar-undip",
        image: "🍗",
        distance: 0.30,
        description: "Fast food favorit dengan menu lengkap"
    },

    // Tembalang Atas
    {
        id: 6,
        name: "Nasi Goreng Istimewa",
        lat: -7.0850,
        lng: 110.4400,
        category: "warung-makan",
        price: 14000,
        rating: 4.6,
        address: "Jl. Tembalang Atas",
        location: "tembalang-atas",
        image: "🍛",
        distance: 1.5,
        description: "Nasi goreng dengan bumbu tradisional"
    },
    {
        id: 7,
        name: "Soto Ayam Tradisional",
        lat: -7.0840,
        lng: 110.4420,
        category: "makanan-indonesia",
        price: 13000,
        rating: 4.5,
        address: "Jl. Tembalang Atas No.45",
        location: "tembalang-atas",
        image: "🥣",
        distance: 1.6,
        description: "Soto ayam dengan resep turun temurun"
    },
    {
        id: 8,
        name: "Toko Roti Subur",
        lat: -7.0830,
        lng: 110.4450,
        category: "minuman-dessert",
        price: 8000,
        rating: 4.4,
        address: "Jl. Tembalang Atas",
        location: "tembalang-atas",
        image: "🥐",
        distance: 1.8,
        description: "Roti dan dessert dengan harga terjangkau"
    },

    // Tembalang Bawah
    {
        id: 9,
        name: "Mie Ayam Goreng",
        lat: -7.1100,
        lng: 110.4350,
        category: "warung-makan",
        price: 11000,
        rating: 4.5,
        address: "Jl. Tembalang Bawah",
        location: "tembalang-bawah",
        image: "🍲",
        distance: 1.4,
        description: "Mie ayam goreng dengan cita rasa otentik"
    },
    {
        id: 10,
        name: "Warteg Jaya",
        lat: -7.1110,
        lng: 110.4340,
        category: "warung-makan",
        price: 9000,
        rating: 4.3,
        address: "Jl. Tembalang Bawah No.78",
        location: "tembalang-bawah",
        image: "🥘",
        distance: 1.45,
        description: "Warung makan dengan menu beragam"
    },
    {
        id: 11,
        name: "Pizza Hut Tembalang",
        lat: -7.1120,
        lng: 110.4360,
        category: "makanan-cepat-saji",
        price: 45000,
        rating: 4.2,
        address: "Jl. Tembalang Bawah",
        location: "tembalang-bawah",
        image: "🍕",
        distance: 1.5,
        description: "Pizza dengan berbagai pilihan topping"
    },

    // Jalan Prof. Soedarto
    {
        id: 12,
        name: "Restoran Minang",
        lat: -7.0955,
        lng: 110.4300,
        category: "restoran",
        price: 32000,
        rating: 4.7,
        address: "Jl. Prof. Soedarto No.123",
        location: "jalan-prof-soedarto",
        image: "🍖",
        distance: 0.65,
        description: "Masakan Padang autentik dengan suasana nyaman"
    },
    {
        id: 13,
        name: "Ayam Betutu Bali",
        lat: -7.0960,
        lng: 110.4290,
        category: "restoran",
        price: 38000,
        rating: 4.6,
        address: "Jl. Prof. Soedarto",
        location: "jalan-prof-soedarto",
        image: "🍗",
        distance: 0.70,
        description: "Masakan Bali spesial dengan cita rasa khas"
    },
    {
        id: 14,
        name: "Kopi Kita",
        lat: -7.0970,
        lng: 110.4310,
        category: "cafe",
        price: 22000,
        rating: 4.5,
        address: "Jl. Prof. Soedarto No.100",
        location: "jalan-prof-soedarto",
        image: "☕",
        distance: 0.60,
        description: "Kopi lokal dengan suasana cozy"
    },

    // Tirto Agung
    {
        id: 15,
        name: "Gado-gado Enak",
        lat: -7.1050,
        lng: 110.4500,
        category: "makanan-indonesia",
        price: 10000,
        rating: 4.4,
        address: "Jl. Tirto Agung",
        location: "tirto-agung",
        image: "🥗",
        distance: 1.2,
        description: "Gado-gado dengan bumbu kacang yang lezat"
    },
    {
        id: 16,
        name: "Teh Botol Sosro Cafe",
        lat: -7.1055,
        lng: 110.4510,
        category: "minuman-dessert",
        price: 7000,
        rating: 4.3,
        address: "Jl. Tirto Agung No.50",
        location: "tirto-agung",
        image: "🥤",
        distance: 1.25,
        description: "Minuman segar dan cemilan ringan"
    },
    {
        id: 17,
        name: "Lumpia Semarang",
        lat: -7.1040,
        lng: 110.4520,
        category: "warung-makan",
        price: 12000,
        rating: 4.5,
        address: "Jl. Tirto Agung",
        location: "tirto-agung",
        image: "🥒",
        distance: 1.30,
        description: "Lumpia Semarang khas dengan isian istimewa"
    },

    // Ngesrep
    {
        id: 18,
        name: "Warung Soto Betawi",
        lat: -7.0750,
        lng: 110.4400,
        category: "warung-makan",
        price: 14000,
        rating: 4.4,
        address: "Jl. Ngesrep",
        location: "ngesrep",
        image: "🍲",
        distance: 2.0,
        description: "Soto Betawi dengan daging empuk"
    },
    {
        id: 19,
        name: "Pecel Lele Semarang",
        lat: -7.0760,
        lng: 110.4410,
        category: "warung-makan",
        price: 11000,
        rating: 4.5,
        address: "Jl. Ngesrep No.12",
        location: "ngesrep",
        image: "🍖",
        distance: 2.05,
        description: "Pecel lele dengan sambel yang pedas"
    },
    {
        id: 20,
        name: "Warung Kopi Ngesrep",
        lat: -7.0770,
        lng: 110.4430,
        category: "cafe",
        price: 6000,
        rating: 4.3,
        address: "Jl. Ngesrep",
        location: "ngesrep",
        image: "☕",
        distance: 2.1,
        description: "Kopi lokal dengan harga murah"
    },

    // Bulusan
    {
        id: 21,
        name: "Ayam Goreng Mbak Rina",
        lat: -7.1200,
        lng: 110.4280,
        category: "warung-makan",
        price: 16000,
        rating: 4.6,
        address: "Jl. Bulusan",
        location: "bulusan",
        image: "🍗",
        distance: 2.2,
        description: "Ayam goreng dengan bumbu istimewa"
    },
    {
        id: 22,
        name: "Nasi Kucing Lezat",
        lat: -7.1210,
        lng: 110.4290,
        category: "warung-makan",
        price: 8000,
        rating: 4.4,
        address: "Jl. Bulusan No.89",
        location: "bulusan",
        image: "🍚",
        distance: 2.25,
        description: "Nasi kucing dengan berbagai pilihan lauk"
    },
    {
        id: 23,
        name: "Toko Serundeng Bulusan",
        lat: -7.1220,
        lng: 110.4310,
        category: "minuman-dessert",
        price: 5000,
        rating: 4.5,
        address: "Jl. Bulusan",
        location: "bulusan",
        image: "🍪",
        distance: 2.3,
        description: "Kue tradisional dan serundeng"
    },
    {
        id: 24,
        name: "Restoran Kebab Turki",
        lat: -7.1190,
        lng: 110.4270,
        category: "restoran",
        price: 28000,
        rating: 4.5,
        address: "Jl. Bulusan",
        location: "bulusan",
        image: "🌮",
        distance: 2.15,
        description: "Kebab Turki dengan bahan berkualitas"
    },

    // Extra spots
    {
        id: 25,
        name: "Bubble Tea Paradise",
        lat: -7.0980,
        lng: 110.4385,
        category: "minuman-dessert",
        price: 20000,
        rating: 4.7,
        address: "Jl. Tembalang Raya No.200",
        location: "sekitar-undip",
        image: "🧋",
        distance: 0.25,
        description: "Bubble tea dan dessert Korea terpopuler"
    },
    {
        id: 26,
        name: "Hoki Sushi & Ramen",
        lat: -7.0992,
        lng: 110.4355,
        category: "restoran",
        price: 42000,
        rating: 4.6,
        address: "Jl. Prof. Soedarto No.150",
        location: "jalan-prof-soedarto",
        image: "🍱",
        distance: 0.40,
        description: "Makanan Jepang dengan chef berpengalaman"
    },
    {
        id: 27,
        name: "Martabak Legendaris",
        lat: -7.1000,
        lng: 110.4370,
        category: "warung-makan",
        price: 13000,
        rating: 4.5,
        address: "Jl. Tembalang",
        location: "sekitar-undip",
        image: "🥞",
        distance: 0.35,
        description: "Martabak dengan isi pilihan yang melimpah"
    },
    {
        id: 28,
        name: "Restoran Jawa Asli",
        lat: -7.0940,
        lng: 110.4340,
        category: "restoran",
        price: 35000,
        rating: 4.7,
        address: "Jl. Prof. Soedarto No.80",
        location: "jalan-prof-soedarto",
        image: "🍲",
        distance: 0.75,
        description: "Masakan Jawa tradisional yang autentik"
    },
    {
        id: 29,
        name: "Ayam Geprek Maestro",
        lat: -7.1215,
        lng: 110.4305,
        category: "warung-makan",
        price: 15000,
        rating: 4.6,
        address: "Jl. Gerung Sari 1C, Bulusan (Belakang Rusunawa UNDIP)",
        location: "bulusan",
        image: "🍗",
        distance: 2.3,
        description: "Ayam geprek dengan sambal khas dan nasi pulen"
    }
];

// Function to calculate distance between two coordinates (in km)
function calculateDistance(lat1, lng1, lat2, lng2) {
    const R = 6371; // Earth radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = 
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

// UNDIP Tembalang center coordinates
const UNDIP_CENTER = {
    lat: -7.0975,
    lng: 110.4369
};
