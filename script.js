$(document).ready(function () {
  // 1. Visitor Counter
  let count = localStorage.getItem("alberto_visitor_count");
  count = count ? parseInt(count, 10) + 1 : 1428;
  localStorage.setItem("alberto_visitor_count", count);
  $("#visitorCount").text(count.toLocaleString().padStart(6, "0"));

  // 2. Active Nav Link Highlight & Mobile Menu Auto-Close
  $(".nav-link").on("click", function () {
    $(".nav-link").removeClass("active-link");
    $(this).addClass("active-link");

    // Collapse mobile menu if open
    const mobileMenuEl = document.getElementById("mobileMenu");
    if (mobileMenuEl && mobileMenuEl.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(mobileMenuEl).hide();
    }
  });

  // 3. Product Line-Up Data (4 Branches, 3 Products Each)
  const branchesData = [
    {
      branch: "Luxury",
      tagline: "Rolex, Gold Chronographs & Tourbillons",
      coverImg: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80",
      products: [
        { id: 1, 
          name: "Rolex Datejust Two-Tone", 
          category: "Luxury", 
          brand: "Rolex", 
          price: "PKR-8,950", 
          movement: "Calibre 3235 Automatic", 
          material: "Oystersteel & 18k Yellow Gold", 
          diameter: "41 mm", 
          water: "100 Meters", 
          short: "Iconic fluted bezel chronograph with Jubilee bracelet.", 
          img: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80" 
        },
        { id: 2, 
          name: "Alberto Royal Tourbillon", 
          category: "Luxury", 
          brand: "Alberto Signature", 
          price: "PKR-4,200", 
          movement: "Open-Heart Tourbillon", 
          material: "18k Rose Gold & Sapphire", 
          diameter: "42 mm", 
          water: "50 Meters", 
          short: "Exposed flying tourbillon escapement with alligator strap.", 
          img: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=800&q=80" 
        },
        { id: 3, 
          name: "Michael Kors Lexington Gold", 
          category: "Luxury", 
          brand: "Michael Kors", 
          price: "PKR-3299", 
          movement: "Precision Chronograph Quartz", 
          material: "Gold-Tone Stainless Steel", 
          diameter: "44 mm", 
          water: "100 Meters", 
          short: "Signature beveled gold bezel with champagne sunray dial.", 
          img: "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&w=800&q=80" 
        }
      ]
    },
    {
      branch: "Vintage",
      tagline: "Bulova Heritage & Classic Dress Watches",
      coverImg: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80",
      products: [
        { id: 4, 
          name: "Bulova Classic Sinatra 1954", 
          category: "Vintage", 
          brand: "Bulova", 
          price: "PKR-2199", 
          movement: "Automatic 21-Jewel", 
          material: "Gold-Tone Steel & Brown Leather", 
          diameter: "39 mm", 
          water: "30 Meters", 
          short: "Mid-century heritage dress timepiece with domed crystal.", 
          img: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80" 
        },
        { id: 5, 
          name: "Alberto Geneva 1962", 
          category: "Vintage", 
          brand: "Alberto Heritage", 
          price: "PKR-1,580", 
          movement: "Manual Hand-Wound Calibre", 
          material: "Polished Steel & Tan Calfskin", 
          diameter: "37 mm", 
          water: "30 Meters", 
          short: "Minimalist ivory dial with slim baton indices.", 
          img: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=800&q=80" 
        },
        { id: 6, 
          name: "Regent Heirloom Pocket Watch", 
          category: "Vintage", 
          brand: "Alberto Heritage", 
          price: "PKR-1,190", 
          movement: "17-Jewel Hand-Wound", 
          material: "Antique Brass & Gold Chain", 
          diameter: "46 mm", 
          water: "Splash Resistant", 
          short: "Engraved hunter-case pocket watch with Roman numerals.", 
          img: "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=800&q=80" 
        }
      ]
    },
    {
      branch: "Smart Watches",
      tagline: "Citizen Eco-Drive & Hybrid Smart Tech",
      coverImg: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=800&q=80",
      products: [
        { id: 7, 
          name: "Citizen CZ Smart Titanium", 
          category: "Smart Watches", 
          brand: "Citizen Eco-Drive", 
          price: "PKR-1299", 
          movement: "Hybrid Bio-Telemetry OS", 
          material: "Grade-5 Titanium & Sapphire", 
          diameter: "44 mm", 
          water: "100 Meters (IP68)", 
          short: "AMOLED sapphire smartwatch with heart rate, GPS & 14-day battery.", 
          img: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=800&q=80" 
        },
        { id: 8, 
          name: "Michael Kors Gen 6 Bradshaw", 
          category: "Smart Watches", 
          brand: "Michael Kors", 
          price: "PKR-2599", 
          movement: "Wear OS Smart Core", 
          material: "Black PVD Stainless Steel", 
          diameter: "42 mm", 
          water: "50 Meters", 
          short: "Touchscreen smart chronograph with wellness & call alerts.", 
          img: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=800&q=80" 
        },
        { id: 9, 
          name: "Citizen Eco-Drive Promaster", 
          category: "Smart Watches", 
          brand: "Citizen Eco-Drive", 
          price: "PKR-1999", 
          movement: "Eco-Drive Solar Satellite", 
          material: "Super Titanium & Ceramic", 
          diameter: "43 mm", 
          water: "200 Meters", 
          short: "Light-powered atomic timekeeping with perpetual calendar.", 
          img: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80" 
        }
      ]
    },
    {
      branch: "Clocks",
      tagline: "Wall, Mantel & Executive Desk Clocks",
      coverImg: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=800&q=80",
      products: [
        { id: 10, 
          name: "Alberto Grand Westminster", 
          category: "Clocks", 
          brand: "Alberto Home", 
          price: "PKR-1,150", 
          movement: "Westminster Brass Pendulum", 
          material: "Solid Walnut & Brushed Brass", 
          diameter: "320 mm", 
          water: "Indoor Architectural", 
          short: "Handcrafted solid walnut mantel & wall clock with acoustic chime.", 
          img: "https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=800&q=80" 
        },
        { id: 11, 
          name: "Bulova Frank Lloyd Wall Clock", 
          category: "Clocks", 
          brand: "Bulova Clocks", 
          price: "PKR-2299", 
          movement: "Silent Sweep Quartz", 
          material: "Matte Black Iron & Gold Gears", 
          diameter: "550 mm", 
          water: "Indoor Architectural", 
          short: "Statement architectural gallery clock with exposed golden gears.", 
          img: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=800&q=80" 
        },
        { id: 12, 
          name: "Alberto Meridian Desk Clock", 
          category: "Clocks", 
          brand: "Alberto Home", 
          price: "PKR-1299", 
          movement: "Precision Marine Quartz", 
          material: "Solid Brushed Brass & Mahogany", 
          diameter: "160 mm", 
          water: "Indoor Desk Piece", 
          short: "Executive marine desk clock with barometer & thermometer.", 
          img: "https://images.unsplash.com/photo-1584208124888-3a20b9c799e2?auto=format&fit=crop&w=800&q=80" 
        }
      ]
    }
  ];

  const flatProducts = branchesData.flatMap(b => b.products);
  const watchModal = new bootstrap.Modal(document.getElementById("watchModal"));

  // Helper to build Product Card HTML
  function buildProductCardHTML(watch) {
    return `
      <div class="col-md-6 col-lg-4">
        <div class="product-card open-watch-modal" data-id="${watch.id}">
          <div class="product-img-wrap">
            <img src="${watch.img}" alt="${watch.name}" />
            <span class="product-cat-badge">${watch.brand}</span>
          </div>
          <div class="product-body">
            <h3 class="product-title">${watch.name}</h3>
            <p class="product-short">${watch.short}</p>
            <div class="product-footer">
              <span class="product-price">${watch.price}</span>
              <button type="button" class="btn-details">View Details</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Render All 4 Category Cards
  function showAllBranches() {
    $("#branchTopbar").removeClass("visible");
    const html = branchesData.map(item => `
      <div class="col-sm-6 col-lg-3">
        <div class="product-card open-branch-card" data-branch="${item.branch}">
          <div class="product-img-wrap">
            <img src="${item.coverImg}" alt="${item.branch}" />
            <span class="product-cat-badge">3 Models</span>
          </div>
          <div class="product-body">
            <h3 class="product-title">${item.branch}</h3>
            <p class="product-short">${item.tagline}</p>
            <div class="product-footer">
              <span class="product-price" style="font-size: 13px;">View Line-Up</span>
              <button type="button" class="btn-details">Open →</button>
            </div>
          </div>
        </div>
      </div>
    `).join("");

    $("#displayRow").hide().html(html).fadeIn(250);
  }

  // Open Specific Category Branch
  function openBranch(branchName) {
    const selected = branchesData.find(b => b.branch === branchName);
    if (!selected) return;

    $("#displayRow").empty();
    $("#loaderText").text(`Loading ${branchName} Watches...`);
    $("#loader").addClass("active");

    setTimeout(() => {
      $("#loader").removeClass("active");
      $("#branchTopbar").addClass("visible");
      $("#activeBranchName").text(`${selected.branch} Line-Up (${selected.products.length} Products)`);

      const html = selected.products.map(buildProductCardHTML).join("");
      $("#displayRow").hide().html(html).fadeIn(250);
    }, 250);
  }

  // 4. Live Search Bar Functionality (jQuery)
  function handleSearch(query) {
    const term = $.trim(query).toLowerCase();

    if (!term) {
      showAllBranches();
      return;
    }

    const productsOffset = $("#products").offset().top - 80;
    if ($(window).scrollTop() < productsOffset - 150) {
      $("html, body").stop().animate({ scrollTop: productsOffset }, 300);
    }

    const matches = flatProducts.filter(p =>
      p.name.toLowerCase().includes(term) ||
      p.brand.toLowerCase().includes(term) ||
      p.category.toLowerCase().includes(term) ||
      p.movement.toLowerCase().includes(term)
    );

    $("#branchTopbar").addClass("visible");
    $("#activeBranchName").text(`Search Results for "${query}" (${matches.length} found)`);

    if (matches.length === 0) {
      $("#displayRow").html(`
        <div class="col-12 text-center py-5">
          <p class="text-secondary fs-5 mb-3">No timepieces matched "<strong>${query}</strong>".</p>
          <button type="button" class="btn-outline" id="clearSearchReset">Show All Collections</button>
        </div>
      `);
    } else {
      $("#displayRow").html(matches.map(buildProductCardHTML).join(""));
    }
  }

  $("#globalSearchInput, #mobileSearchInput").on("input", function () {
    const val = $(this).val();
    $("#globalSearchInput, #mobileSearchInput").not(this).val(val);
    handleSearch(val);
  });

  $(document).on("click", "#clearSearchReset, #btnBackAll", function () {
    $("#globalSearchInput, #mobileSearchInput").val("");
    showAllBranches();
  });

  // Event Delegations for Branches & Navigation Jumps
  $(document).on("click", ".open-branch-card", function () {
    openBranch($(this).data("branch"));
  });

  $(document).on("click", ".branch-jump", function () {
    const branch = $(this).data("branch");
    $("html, body").animate({ scrollTop: $("#products").offset().top - 80 }, 400);
    openBranch(branch);
  });

  // 5. Price List Table
  function renderPriceTable(filter = "All") {
    const list = filter === "All" ? flatProducts : flatProducts.filter(p => p.category === filter);
    const rows = list.map((w, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td class="text-white fw-semibold">${w.name}</td>
        <td>${w.category}</td>
        <td>${w.brand} (${w.movement})</td>
        <td style="color:#F0D58C; font-weight:700;">${w.price}</td>
        <td>
          <button type="button" class="btn-details open-watch-modal" data-id="${w.id}">Popup Specs</button>
        </td>
      </tr>
    `).join("");

    $("#priceTableBody").html(rows);
  }

  $(".filter-pill").on("click", function () {
    $(".filter-pill").removeClass("active");
    $(this).addClass("active");
    renderPriceTable($(this).data("filter"));
  });

  // 6. Watch Specs Modal
  $(document).on("click", ".open-watch-modal", function () {
    const id = parseInt($(this).data("id"), 10);
    const w = flatProducts.find(p => p.id === id);
    if (!w) return;

    $("#modalImg").attr("src", w.img);
    $("#modalCategory").text(`${w.category} • ${w.brand}`);
    $("#modalTitle").text(w.name);
    $("#modalPrice").text(w.price);
    $("#modalSpecs").html(`
      <li><strong>Brand:</strong> ${w.brand}</li>
      <li><strong>Movement:</strong> ${w.movement}</li>
      <li><strong>Material:</strong> ${w.material}</li>
      <li><strong>Case Size:</strong> ${w.diameter}</li>
      <li><strong>Water Resistance:</strong> ${w.water}</li>
      <li><strong>Description:</strong> ${w.short}</li>
    `);
    watchModal.show();
  });

  // 7. Contact Form Submission
  $("#contactForm").on("submit", function (e) {
    e.preventDefault();
    alert("Thank you! Your message has been submitted to Alberto Watch Company.");
    this.reset();
  });

  // 8. Bottom Continuous Scrolling Ticker (Date, Time & Geolocation)
  let userLocationText = "Locating via HTML5 Geolocation...";
  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        userLocationText = `Lat: ${pos.coords.latitude.toFixed(4)}°, Lon: ${pos.coords.longitude.toFixed(4)}°`;
      },
      () => {
        userLocationText = "New York Flagship / Location Permission Not Granted";
      }
    );
  } else {
    userLocationText = "Geolocation Unsupported";
  }

  function updateTicker() {
    const now = new Date();
    const dateStr = now.toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" });
    const timeStr = now.toLocaleTimeString();
    $("#tickerText").text(
      `ALBERTO WATCH COMPANY  |  Date: ${dateStr}  |  Live Time: ${timeStr}  |  Your Location: ${userLocationText}  |  Authorized Dealer: Rolex, Michael Kors, Citizen Eco-Drive & Bulova`
    );
  }

  setInterval(updateTicker, 1000);
  updateTicker();

  // Initialize Views
  showAllBranches();
  renderPriceTable("All");
});