
// ==========================================
// ALBERTO WATCH COMPANY
// COMPLETE JAVASCRIPT
// ==========================================

let products = [];
let selectedCategory = "All";
let userLocationText = "Location: Not requested";


// ==========================================
// 1. DOCUMENT READY
// ==========================================

$(document).ready(function () {

    console.log("Alberto Website Loaded Successfully!");

    // Visitor Counter
    updateVisitorCounter();

    // Current Year
    $("#currentYear").text(new Date().getFullYear());

    // Load Products
    loadProducts();

    // Start Live Ticker
    updateTicker();

    setInterval(updateTicker, 1000);

});





// ==========================================
// VISITOR COUNTER - FIXED
// ==========================================

function updateVisitorCounter() {
    const STORAGE_KEY = "albertoVisitors";
    const VISIT_KEY = "albertoLastCountedVisit";
    const VISIT_WINDOW = 24 * 60 * 60 * 1000;

    let visitors = Number(localStorage.getItem(STORAGE_KEY) || 0);
    const now = Date.now();
    const lastVisit = Number(localStorage.getItem(VISIT_KEY) || 0);

    // Refresh ya new tab par 24 hours ke andar count nahi barhega
    if (!lastVisit || (now - lastVisit) >= VISIT_WINDOW) {
        visitors++;

        localStorage.setItem(STORAGE_KEY, String(visitors));
        localStorage.setItem(VISIT_KEY, String(now));
    }

    $("#visitorCount").text(visitors);

    // Doosre open tabs mein bhi count update hoga
    window.addEventListener("storage", function (event) {
        if (event.key === STORAGE_KEY) {
            $("#visitorCount").text(event.newValue || "0");
        }
    });
}



// ==========================================
// 3. LOAD PRODUCTS FROM JSON
// ==========================================

function loadProducts() {

    $.getJSON("data/products.json")

    .done(function (data) {

        products = data;

        displayProducts(products);

        console.log("Products loaded:", products.length);

    })

    .fail(function (xhr, status, error) {

        console.error("JSON Error:", error);

        $("#productList").html(
            "<p class='text-danger text-center'>Products could not load.</p>"
        );

    });

}


// ==========================================
// 4. DISPLAY PRODUCTS
// ==========================================

function displayProducts(productArray) {

    $("#productList").empty();

    if (productArray.length === 0) {

        $("#productList").html(
            "<h5 class='text-warning text-center'>No watches found!</h5>"
        );

        return;

    }

    productArray.forEach(function (product) {

        let card = `

        <div class="col-lg-4 col-md-6 col-sm-12">

            <div class="product-card">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    onerror="this.src='https://placehold.co/600x400?text=Watch'">

                <div class="product-info">

                    <h5>${product.name}</h5>

                    <p>Brand: ${product.brand}</p>

                    <p>Category: ${product.category}</p>

                    <div class="product-price">
                        $${product.price}
                    </div>

                    <button
                        class="btn btn-gold mt-3"
                        onclick="showDetails(${product.id})">

                        View Details

                    </button>

                </div>

            </div>

        </div>

        `;

        $("#productList").append(card);

    });

}


// ==========================================
// 5. CATEGORY FILTER
// ==========================================

$(".filter-btn").on("click", function () {

    selectedCategory = $(this).data("category");

    $(".filter-btn").removeClass("active");

    $(this).addClass("active");

    filterProducts();

});


// ==========================================
// 6. SEARCH PRODUCTS
// ==========================================

$("#searchInput").on("input", function () {

    filterProducts();

});


function filterProducts() {

    let searchText = $("#searchInput").val().toLowerCase();

    let filtered = products.filter(function (product) {

        let categoryMatch =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        let searchMatch =
            product.name.toLowerCase().includes(searchText) ||
            product.brand.toLowerCase().includes(searchText);

        return categoryMatch && searchMatch;

    });

    displayProducts(filtered);

}


// ==========================================
// 7. PRODUCT DETAILS POPUP
// ==========================================

function showDetails(id) {

    let product = products.find(function (item) {

        return item.id === id;

    });

    if (!product) return;

    $("#modalTitle").text(product.name);

    $("#modalBody").html(`

        <img
            src="${product.image}"
            class="img-fluid rounded mb-3"
            alt="${product.name}">

        <h5 class="text-warning">${product.name}</h5>

        <p><b>Brand:</b> ${product.brand}</p>

        <p><b>Category:</b> ${product.category}</p>

        <p><b>Price:</b> $${product.price}</p>

        <p><b>Movement:</b> ${product.movement}</p>

        <p><b>Color:</b> ${product.color}</p>

        <p>${product.description}</p>

    `);

    let modalElement = document.getElementById("productModal");

    let modal = bootstrap.Modal.getOrCreateInstance(modalElement);

    modal.show();

}


// ==========================================
// 8. LIVE DATE AND TIME TICKER
// ==========================================

function updateTicker() {

    let now = new Date();

    let date = now.toLocaleDateString();

    let time = now.toLocaleTimeString();

    let message =
        "Welcome to Alberto Watch Company!     |     " +
        "Date: " + date +
        "     |     Time: " + time +
        "     |     " + userLocationText;

    $("#tickerText").text(message);

}
// ======================================
// LEAFLET LOCATION MAP
// ======================================

let locationMap = null;
let locationMarker = null;

$(document).on("click", "#locationBtn", function () {

    const button = $(this);

    if (!navigator.geolocation) {
        $("#locationResult").text(
            "Location is not supported by your browser."
        );
        return;
    }

    button.prop("disabled", true).text("Getting Location...");

    navigator.geolocation.getCurrentPosition(

        function (position) {

            const lat = position.coords.latitude;
            const lng = position.coords.longitude;

            userLocationText =
                "Location: " +
                lat.toFixed(4) + ", " +
                lng.toFixed(4);

            $("#locationResult").text(
                "Your location found successfully!"
            );

            // Initialize map only once
            if (!locationMap) {

                locationMap = L.map("locationMap", {
                    zoomControl: true
                });

                L.tileLayer(
                    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
                    {
                        attribution: "&copy; OpenStreetMap contributors",
                        maxZoom: 19
                    }
                ).addTo(locationMap);

            }

            // Move map to current location
            locationMap.setView([lat, lng], 16);

            // Remove previous marker
            if (locationMarker) {
                locationMap.removeLayer(locationMarker);
            }

            // Add new marker
            locationMarker = L.marker([lat, lng])
                .addTo(locationMap)
                .bindPopup("Your Current Location")
                .openPopup();

            // Make map recalculate its mobile dimensions
            setTimeout(function () {
                locationMap.invalidateSize(true);
            }, 300);

            updateTicker();

            button.prop("disabled", false)
                .html('<i class="bi bi-geo-alt"></i> Find My Location');

        },

        function (error) {

            let message = "Unable to get your location.";

            if (error.code === 1) {
                message = "Please allow location permission.";
            } else if (error.code === 2) {
                message = "Location unavailable.";
            } else if (error.code === 3) {
                message = "Request timed out. Try again.";
            }

            $("#locationResult").text(message);

            button.prop("disabled", false)
                .html('<i class="bi bi-geo-alt"></i> Find My Location');

        },

        {
            enableHighAccuracy: false,
            timeout: 20000,
            maximumAge: 60000
        }

    );

});

// ==========================================
// 10. GALLERY POPUP
// ==========================================

$(document).on("click", ".gallery-img", function () {

    let imageSource = $(this).attr("src");

    $("#galleryPopupImage").attr("src", imageSource);

    let modalElement = document.getElementById("galleryModal");

    let modal = bootstrap.Modal.getOrCreateInstance(modalElement);

    modal.show();

});


// ==========================================
// 11. NAVBAR ACTIVE MENU
// ==========================================

$(".nav-link").on("click", function () {

    $(".nav-link").removeClass("active");

    $(this).addClass("active");

    $(".navbar-collapse").collapse("hide");

});


// ==========================================
// 12. FADE ANIMATION
// ==========================================

$(document).ready(function () {

    $(".product-card").hide().fadeIn(800);

});
