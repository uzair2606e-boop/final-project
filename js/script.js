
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

    let visitors = Number(localStorage.getItem("albertoVisitors") || 0);

    // Shared browser-session cookie (same across tabs)
    function getCookie(name) {
        let match = document.cookie.match(
            new RegExp('(?:^|; )' + name + '=([^;]*)')
        );
        return match ? decodeURIComponent(match[1]) : null;
    }

    let visited = getCookie("albertoVisitSession");

    // Count only once per browser session
    if (!visited) {

        visitors++;

        localStorage.setItem("albertoVisitors", visitors);

        // Session cookie: shared by tabs, normally cleared on browser close
        document.cookie =
            "albertoVisitSession=1; path=/; SameSite=Lax";
    }

    $("#visitorCount").text(visitors);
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


// ==========================================
// 9. HTML5 GEOLOCATION
// ==========================================

$("#locationBtn").on("click", function () {

    let button = $(this);

    if (!navigator.geolocation) {

        $("#locationResult").text(
            "Your browser does not support Geolocation."
        );

        return;

    }

    button.prop("disabled", true).text("Getting Location...");

    $("#locationResult").text(
        "Please allow location permission in your browser."
    );

    navigator.geolocation.getCurrentPosition(

        function (position) {

            let latitude = position.coords.latitude;

            let longitude = position.coords.longitude;

            userLocationText =
                "Location: " +
                latitude.toFixed(4) + ", " +
                longitude.toFixed(4);

            $("#locationResult").html(
                "<b>Location Found!</b><br>" +
                "Latitude: " + latitude.toFixed(5) +
                "<br>Longitude: " + longitude.toFixed(5)
            );

            // Update Google Map

           // Update Google Map
            let mapURL =
                "https://maps.google.com/maps?q=" +
                latitude + "," + longitude +
                "&z=15&output=embed";

            $("#locationMap").attr("src", mapURL).removeAttr("hidden");

            // Update ticker

            updateTicker();

            button.prop("disabled", false).html(
                '<i class="bi bi-geo-alt"></i> Find My Location'
            );

        },

        function (error) {

            let errorMessage = "Unable to get location.";

            if (error.code === 1) {
                errorMessage = "Location permission denied. Please allow location access.";
            }

            else if (error.code === 2) {
                errorMessage = "Location information is unavailable.";
            }

            else if (error.code === 3) {
                errorMessage = "Location request timed out. Please try again.";
            }

            $("#locationResult").text(errorMessage);

            userLocationText = "Location: Unavailable";

            updateTicker();

            button.prop("disabled", false).html(
                '<i class="bi bi-geo-alt"></i> Find My Location'
            );

        },

        {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 0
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
