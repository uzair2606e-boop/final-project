
// ==================================
// ALBERTO WATCH COMPANY
// JAVASCRIPT FUNCTIONALITIES
// ==================================

// Store all products
let products = [];

let selectedCategory = "All";

// Load products from JSON
$(document).ready(function () {

    $.getJSON("data/products.json", function (data) {

        products = data;

        displayProducts(products);

    }).fail(function () {

        $("#productList").html(
            "<p class='text-danger text-center'>Unable to load products. Please check JSON file.</p>"
        );

    });

});


// ==================================
// DISPLAY PRODUCTS
// ==================================

function displayProducts(productArray) {

    $("#productList").empty();

    if (productArray.length === 0) {

        $("#productList").html(
            "<h5 class='text-center text-warning'>No watches found!</h5>"
        );

        return;
    }

    productArray.forEach(function (product) {

        let card = `

        <div class="col-lg-4 col-md-6 col-sm-12">

            <div class="product-card">

                <img src="${product.image}"
                     alt="${product.name}"
                     onerror="this.src='https://placehold.co/600x400?text=Watch'">

                <div class="product-info">

                    <h5>${product.name}</h5>

                    <p>Brand: ${product.brand}</p>

                    <p>Category: ${product.category}</p>

                    <div class="product-price">
                        $${product.price}
                    </div>

                    <button class="btn btn-gold mt-3"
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


// ==================================
// CATEGORY FILTER
// ==================================

$(".filter-btn").click(function () {

    selectedCategory = $(this).data("category");

    $(".filter-btn").removeClass("active");

    $(this).addClass("active");

    filterProducts();

});


// ==================================
// SEARCH FUNCTION
// ==================================

$("#searchInput").on("input", function () {

    filterProducts();

});


// ==================================
// FILTER PRODUCTS
// ==================================

function filterProducts() {

    let searchText = $("#searchInput")
        .val()
        .toLowerCase();

    let filteredProducts = products.filter(function (product) {

        let categoryMatch =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        let searchMatch =
            product.name.toLowerCase().includes(searchText) ||
            product.brand.toLowerCase().includes(searchText);

        return categoryMatch && searchMatch;

    });

    displayProducts(filteredProducts);

}


// ==================================
// PRODUCT DETAILS POPUP
// ==================================

function showDetails(id) {

    let product = products.find(function (item) {

        return item.id === id;

    });

    if (!product) return;

    $("#modalTitle").text(product.name);

    $("#modalBody").html(`

        <img src="${product.image}"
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

    $("#productModal").modal("show");

}


// ==================================
// MENU CLICK EFFECT
// ==================================

$(".nav-link").click(function () {

    $(".nav-link").removeClass("active");

    $(this).addClass("active");

});


// ==================================
// FADE ANIMATION
// ==================================

$(document).ready(function () {

    $(".product-card").hide().fadeIn(800);

});
