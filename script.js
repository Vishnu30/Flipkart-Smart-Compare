// Minimal, robust Smart Compare+ implementation (no fancy templates)

var PRODUCTS = [
  // Mobiles
  {
    id: "m1",
    name: "PixelView X2 5G",
    category: "Mobile",
    brand: "PixelView",
    price: 32999,
    rating: 4.5,
    ratingCount: 18432,
    tags: ["camera-first", "5G"],
    specs: { cameraMP: 50, batteryMah: 4800, fastChargeW: 30 }
  },
  {
    id: "m2",
    name: "Nova Blaze 9 Pro",
    category: "Mobile",
    brand: "Nova",
    price: 25999,
    rating: 4.3,
    ratingCount: 41220,
    tags: ["gaming", "battery-heavy", "5G"],
    specs: { cameraMP: 64, batteryMah: 6000, fastChargeW: 67 }
  },
  {
    id: "m3",
    name: "MiCity Lite 5G",
    category: "Mobile",
    brand: "MiCity",
    price: 17999,
    rating: 4.1,
    ratingCount: 33109,
    tags: ["value", "lightweight"],
    specs: { cameraMP: 48, batteryMah: 5000, fastChargeW: 33 }
  },
  {
    id: "m4",
    name: "RealSync Max 5G",
    category: "Mobile",
    brand: "RealSync",
    price: 21999,
    rating: 4.2,
    ratingCount: 20110,
    tags: ["balanced", "5G"],
    specs: { cameraMP: 50, batteryMah: 5000, fastChargeW: 33 }
  },

  // Laptops
  {
    id: "l1",
    name: "ThinkBook Edge 14",
    category: "Laptop",
    brand: "ThinkBook",
    price: 58999,
    rating: 4.4,
    ratingCount: 8123,
    tags: ["student", "office"],
    specs: { ramGB: 16, storageGB: 512, batteryHours: 9 }
  },
  {
    id: "l2",
    name: "GameForge 5 RTX",
    category: "Laptop",
    brand: "GameForge",
    price: 84999,
    rating: 4.5,
    ratingCount: 5422,
    tags: ["gaming", "creator"],
    specs: { ramGB: 16, storageGB: 1024, batteryHours: 6 }
  },
  {
    id: "l3",
    name: "UltraBook Air 13",
    category: "Laptop",
    brand: "Skyware",
    price: 69999,
    rating: 4.6,
    ratingCount: 9850,
    tags: ["ultrabook", "battery"],
    specs: { ramGB: 8, storageGB: 512, batteryHours: 14 }
  },

  // TVs
  {
    id: "t1",
    name: "ViewMax 55\" 4K QLED",
    category: "TV",
    brand: "ViewMax",
    price: 55999,
    rating: 4.4,
    ratingCount: 15430,
    tags: ["4K", "QLED", "Dolby"],
    specs: { screenSizeIn: 55, panelType: "QLED", refreshHz: 120 }
  },
  {
    id: "t2",
    name: "BudgetScreen 43\" 4K Smart TV",
    category: "TV",
    brand: "BudgetScreen",
    price: 28999,
    rating: 4.1,
    ratingCount: 19440,
    tags: ["4K", "value"],
    specs: { screenSizeIn: 43, panelType: "LED", refreshHz: 60 }
  },

  // Appliances
  {
    id: "a1",
    name: "FreshWash 7kg Front Load",
    category: "Appliance",
    brand: "FreshWash",
    price: 32999,
    rating: 4.3,
    ratingCount: 6230,
    tags: ["washing-machine", "inverter"],
    specs: { capacityKg: 7, starRating: 5, type: "Front load" }
  },
  {
    id: "a2",
    name: "CoolBreeze 1.5T Inverter AC",
    category: "Appliance",
    brand: "CoolBreeze",
    price: 36999,
    rating: 4.2,
    ratingCount: 7120,
    tags: ["AC", "inverter"],
    specs: { ton: 1.5, starRating: 5, type: "Split AC" }
  }
];



function formatPrice(v) {
  return "₹" + v.toLocaleString("en-IN");
}

function scoreProduct(p) {
  if (p.category === "Mobile") {
    var s = p.specs;
    var score = 0;
    score += Math.min(50, s.cameraMP);
    score += Math.min(30, (s.batteryMah / 5000) * 20);
    score += s.fastChargeW >= 60 ? 10 : 5;
    if (p.rating >= 4.4) score += 10;
    return Math.max(20, Math.min(98, Math.round(score)));
  } else if (p.category === "Laptop") {
    var s2 = p.specs;
    var sc = 0;
    sc += s2.ramGB >= 16 ? 25 : 15;
    sc += s2.storageGB >= 1024 ? 20 : 15;
    sc += s2.batteryHours >= 10 ? 20 : 10;
    if (p.rating >= 4.4) sc += 10;
    return Math.max(25, Math.min(98, Math.round(sc)));
  }
  return 50;
}

var state = {
  view: "explore",
  search: "",
  category: "All",
  compareIds: [],
  tab: "overview",
  toast: null
};

function setToast(msg) {
  state.toast = msg;
  render();
  setTimeout(function () {
    state.toast = null;
    var t = document.querySelector(".toast");
    if (t) t.remove();
  }, 2200);
}

function filteredProducts() {
  var q = state.search.toLowerCase();
  return PRODUCTS.filter(function (p) {
    if (state.category !== "All" && p.category !== state.category) return false;
    if (!q) return true;
    var hay = (p.name + " " + p.brand + " " + p.category + " " + p.tags.join(" ")).toLowerCase();
    return hay.indexOf(q) !== -1;
  });
}

function compareProducts() {
  return state.compareIds
    .map(function (id) {
      return PRODUCTS.find(function (p) {
        return p.id === id;
      });
    })
    .filter(Boolean);
}

function renderHeader() {
  return '' +
    '<div class="header">' +
      '<div class="header-left">' +
        '<div class="logo">f</div>' +
        '<div>' +
          '<div class="brand-text-small">Smart Compare+</div>' +
          '<div class="brand-text-main">Flipkart concept demo<span class="tag">static · logic-driven</span></div>' +
        '</div>' +
      '</div>' +
      '<div class="header-right">' +
        '<div class="pill"><span class="dot"></span>Runs fully in your browser</div>' +
        '<div class="avatar">' +
          '<div class="avatar-icon">🧑🏻‍💻</div>' +
          '<div style="font-size:11px;">PM candidate<br/><span style="color:#a5b4d0;">Concept prototype</span></div>' +
        '</div>' +
      '</div>' +
    '</div>';
}

function renderHero() {
  var total = PRODUCTS.length;
  return '' +
    '<div class="hero">' +
      '<div class="hero-left">' +
        '<div class="hero-kicker">High-consideration purchases · Flipkart style</div>' +
        '<div class="hero-title">Compare phones & laptops like a PM designed it.</div>' +
        '<div class="hero-sub">Add 2–3 products, and Smart Compare+ will score them and highlight trade-offs using transparent rules – no backend, no real Flipkart data.</div>' +
      '</div>' +
      '<div class="hero-right">' +
        '<div class="metric">' +
          '<span>Demo catalog</span>' +
          '<strong>' + total + ' products</strong>' +
          '<span>Mobiles · laptops · TVs · appliances</span>' +
        '</div>' +
      '</div>' +
    '</div>';
}

function renderSidebar() {
  return '' +
    '<div class="sidebar">' +
      '<div>' +
        '<div class="sidebar-section-title">Workspace</div>' +
        '<div class="nav-group">' +
          '<div class="nav-item ' + (state.view === "explore" ? "active" : "") + '" data-view="explore">' +
            '<div class="nav-icon">🛒</div>' +
            '<div><div>Find & compare</div><div style="font-size:10px;color:#a5b4d0;">Search, filter, add to tray</div></div>' +
          '</div>' +
          '<div class="nav-item ' + (state.view === "compare" ? "active" : "") + '" data-view="compare">' +
            '<div class="nav-icon">📊</div>' +
            '<div><div>Smart comparison</div><div style="font-size:10px;color:#a5b4d0;">Scores & insights</div></div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="sidebar-footer">' +
        'Prototype only, not connected to Flipkart systems. All data is mocked for discussion and interview use.' +
      '</div>' +
    '</div>';
}

function renderExploreView() {
  var prods = filteredProducts();
  var compareList = compareProducts();
  var html = '';
  html += renderHero();
  html += '<div class="grid">';
  html += '<div class="card">';
  html += '<div class="card-header"><div><div class="card-title">Search catalog</div><div class="card-sub">Filter by brand, category or tags</div></div></div>';
  html += '<div class="search-row">';
  html += '<input class="input" id="searchInput" placeholder="Search by name, brand, tag..." value="' + state.search + '"/>';
  html += '<select class="select" id="categorySelect">';
  ["All","Mobile","Laptop","TV","Appliance"].forEach(function(cat){
    html += '<option value="' + cat + '"' + (state.category===cat ? " selected" : "") + '>' + cat + (cat==="All"?"":"s") + '</option>';
  });
  html += '</select></div>';
  html += '<div class="list">';
  prods.forEach(function(p){
    var inCompare = state.compareIds.indexOf(p.id) !== -1;
    var score = scoreProduct(p);
    html += '<div class="prod">';
    html += '<div class="prod-meta">';
    html += '<div class="prod-name">' + p.name + '</div>';
    html += '<div class="prod-tags">' + p.brand + ' · ' + p.category + '</div>';
    html += '<div class="badges">';
    html += '<span class="badge badge-rating">★ ' + p.rating + ' (' + (p.ratingCount/1000).toFixed(1) + 'k)</span>';
    html += '<span class="badge badge-cat">' + p.tags.slice(0,2).join(" · ") + '</span>';
    html += '</div></div>';
    html += '<div class="prod-right">';
    html += '<div>' + formatPrice(p.price) + '</div>';
    html += '<div style="font-size:10px;color:#a5b4d0;">Smart score: ' + score + '/100</div>';
    html += '<button class="' + (inCompare ? "btn-secondary" : "btn-primary") + '" data-toggle="' + p.id + '">' + (inCompare ? "Remove" : "Add to compare") + '</button>';
    html += '</div></div>';
  });
  html += '</div></div>'; // list + card

  html += '<div class="card">';
  html += '<div class="card-header">';
  html += '<div><div class="card-title">Compare tray</div><div class="card-sub">' + (compareList.length===0 ? "Pick at least 2 items to unlock Smart Compare." : compareList.length + " selected · ready to compare") + '</div></div>';
  html += '<div><button class="btn-secondary" id="clearTray">Clear</button> ';
  html += '<button class="btn-primary" id="openCompare"' + (compareList.length<2 ? ' disabled style="opacity:0.5;cursor:not-allowed;"' : "") + '>Open Smart Compare</button></div>';
  html += '</div>';
  html += '<div class="tray">';
  if(compareList.length===0){
    html += '<span>No products added yet. Use “Add to compare” to see them here.</span>';
  } else {
    compareList.forEach(function(p){
      html += '<div class="tray-pill"><span>' + p.name + '</span><button data-remove="' + p.id + '">✕</button></div>';
    });
  }
  html += '</div>';
  html += '<div style="margin-top:10px;font-size:11px;color:#a5b4d0;">In production this tray would sit at the bottom of listing pages and persist across sessions.</div>';
  html += '</div>'; // second card
  html += '</div>'; // grid
  return html;
}

function renderCategoryRows(list) {
  var rows = "";
  var hasMobile = list.some(function(p){return p.category==="Mobile";});
  var hasLaptop = list.some(function(p){return p.category==="Laptop";});
  var hasTV = list.some(function(p){return p.category==="TV";});
  var hasAppliance = list.some(function(p){return p.category==="Appliance";});

  if(hasMobile){
    rows += '<tr><td>Camera</td>';
    list.forEach(function(p){
      rows += '<td>' + (p.category==="Mobile" ? (p.specs.cameraMP + " MP") : "–") + '</td>';
    });
    rows += '</tr>';
    rows += '<tr><td>Battery</td>';
    list.forEach(function(p){
      rows += '<td>' + (p.category==="Mobile" ? (p.specs.batteryMah + " mAh") : "–") + '</td>';
    });
    rows += '</tr>';
    rows += '<tr><td>Fast charging</td>';
    list.forEach(function(p){
      rows += '<td>' + (p.category==="Mobile" ? (p.specs.fastChargeW + " W") : "–") + '</td>';
    });
    rows += '</tr>';
  }
  if(hasLaptop){
    rows += '<tr><td>RAM / Storage</td>';
    list.forEach(function(p){
      rows += '<td>' + (p.category==="Laptop" ? (p.specs.ramGB + " GB / " + p.specs.storageGB + " GB") : "–") + '</td>';
    });
    rows += '</tr>';
    rows += '<tr><td>Battery life</td>';
    list.forEach(function(p){
      rows += '<td>' + (p.category==="Laptop" ? (p.specs.batteryHours + " hrs") : "–") + '</td>';
    });
    rows += '</tr>';
  }
  if(hasTV){
    rows += '<tr><td>Screen size</td>';
    list.forEach(function(p){
      rows += '<td>' + (p.category==="TV" ? (p.specs.screenSizeIn + " inch") : "–") + '</td>';
    });
    rows += '</tr>';
    rows += '<tr><td>Panel / refresh</td>';
    list.forEach(function(p){
      rows += '<td>' + (p.category==="TV" ? (p.specs.panelType + " · " + p.specs.refreshHz + " Hz") : "–") + '</td>';
    });
    rows += '</tr>';
  }
  if(hasAppliance){
    rows += '<tr><td>Capacity / tonnage</td>';
    list.forEach(function(p){
      rows += '<td>' + (p.category==="Appliance" ? ( (p.specs.capacityKg ? (p.specs.capacityKg + " kg") : (p.specs.ton + "T")) ) : "–") + '</td>';
    });
    rows += '</tr>';
    rows += '<tr><td>Energy rating</td>';
    list.forEach(function(p){
      rows += '<td>' + (p.category==="Appliance" ? (p.specs.starRating + "★") : "–") + '</td>';
    });
    rows += '</tr>';
  }
  return rows;
}
function renderDecisionInsights(list){
  var html = "";
  if(!list.length) return html;
  var best = list[0];
  var bestScore = scoreProduct(best);
  list.forEach(function(p){
    var sc = scoreProduct(p);
    if(sc>bestScore){best=p;bestScore=sc;}
  });
  html += '<li><strong>' + best.name + '</strong> is the strongest overall option in this set with a smart score of <strong>' + bestScore + '/100</strong>.</li>';
  var cheapest = list[0];
  list.forEach(function(p){ if(p.price < cheapest.price) cheapest = p; });
  if(cheapest.id !== best.id){
    html += '<li><strong>' + cheapest.name + '</strong> is the most affordable at ' + formatPrice(cheapest.price) + ', ideal when budget is the primary constraint.</li>';
  }
  html += '<li>This section is rule-based; in a real Flipkart setup the scoring weights would be tuned on click-through, add-to-cart and return data.</li>';
  return html;
}

function renderCompareView() {
  var list = compareProducts();
  if(list.length < 2){
    state.view = "explore";
    return renderExploreView();
  }
  var scores = list.map(function(p){ return {p:p, s:scoreProduct(p)}; });
  var maxScore = Math.max.apply(null, scores.map(function(x){return x.s;}));
  var minPrice = Math.min.apply(null, scores.map(function(x){return x.p.price;}));

  var html = '';
  html += renderHero();
  html += '<div class="card">';
  html += '<div class="card-header"><div><div class="card-title">Smart comparison</div><div class="card-sub">Scores, strengths and trade-offs</div></div>';
  html += '<div><button class="btn-secondary" id="backExplore">← Back</button></div></div>';
  html += '<div class="tabs">';
  ["overview","specs"].forEach(function(tab){
    html += '<div class="tab ' + (state.tab===tab?"active":"") + '" data-tab="' + tab + '">' + (tab==="overview"?"Overview":"Detailed specs") + '</div>';
  });
  html += '</div>';

  if(state.tab === "overview" || state.tab === "specs"){
    html += '<div class="table-wrap"><table><thead><tr><th>Attribute</th>';
    scores.forEach(function(x){
      html += '<th><div style="font-size:12px;">' + x.p.name + '</div>';
      html += '<div style="font-size:10px;color:#a5b4d0;">' + x.p.brand + ' · ' + x.p.category + '</div>';
      html += '<div style="margin-top:2px;font-size:11px;">' + formatPrice(x.p.price) + ' · ' + x.s + '/100</div>';
      html += '<div style="margin-top:2px;font-size:10px;">';
      if(x.s === maxScore) html += '<span class="badge-small badge-best">Top performance</span> ';
      if(x.p.price === minPrice) html += '<span class="badge-small badge-value">Best value</span>';
      html += '</div></th>';
    });
    html += '</tr></thead><tbody>';
    html += '<tr><td>Rating (approx.)</td>';
    list.forEach(function(p){
      html += '<td>★ ' + p.rating + ' (' + (p.ratingCount/1000).toFixed(1) + 'k)</td>';
    });
    html += '</tr>';
    html += '<tr><td>Key highlights</td>';
    list.forEach(function(p){
      html += '<td>' + p.tags.slice(0,3).join(" · ") + '</td>';
    });
    html += '</tr>';
    html += renderCategoryRows(list);
    html += '</tbody></table></div>';
  }

  html += '<div class="grid" style="margin-top:8px;">';
  html += '<div class="card" style="background:#0c182b;"><div class="card-header"><div><div class="card-title">Decision summary</div><div class="card-sub">Plain-English recommendation</div></div></div>';
  html += '<ul class="insights">' + renderDecisionInsights(list) + '</ul></div>';

  html += '<div class="card" style="background:#0c182b;"><div class="card-header"><div><div class="card-title">What this could unlock</div><div class="card-sub">How Flipkart could use a layer like this</div></div></div>';
  html += '<ul class="insights"><li>Reduce pre-purchase anxiety for high-consideration products like phones and laptops.</li><li>Give growth and merchandising teams a way to quickly spin up decision helpers for campaign landing pages.</li><li>Turn comparison actions into signals for better recommendations and better-priced bundles.</li></ul></div>';

  html += '</div></div>'; // grid + card
  return html;
}

function renderShell(inner) {
  var app = document.getElementById("app");
  var html = '';
  html += '<div class="app">';
  html += renderHeader();
  html += '<div class="main">';
  html += renderSidebar();
  html += '<div class="content">' + inner + '</div>';
  html += '</div>'; // main
  if(state.toast){
    html += '<div class="toast"><span>✅</span><span>' + state.toast + '</span></div>';
  }
  html += '</div>'; // app
  app.innerHTML = html;
}

function attachHandlers() {
  document.querySelectorAll("[data-view]").forEach(function(el){
    el.addEventListener("click", function(){
      var v = el.getAttribute("data-view");
      state.view = v;
      render();
    });
  });

  if(state.view === "explore"){
    var searchInput = document.getElementById("searchInput");
    if(searchInput){
      searchInput.addEventListener("input", function(e){
        state.search = e.target.value;
        render();
      });
    }
    var catSel = document.getElementById("categorySelect");
    if(catSel){
      catSel.addEventListener("change", function(e){
        state.category = e.target.value;
        render();
      });
    }
    document.querySelectorAll("[data-toggle]").forEach(function(el){
      el.addEventListener("click", function(){
        var id = el.getAttribute("data-toggle");
        var idx = state.compareIds.indexOf(id);
        if(idx !== -1) state.compareIds.splice(idx,1);
        else{
          if(state.compareIds.length >= 3){ setToast("You can compare at most 3 products."); return; }
          state.compareIds.push(id);
        }
        render();
      });
    });
    document.querySelectorAll("[data-remove]").forEach(function(el){
      el.addEventListener("click", function(){
        var id = el.getAttribute("data-remove");
        state.compareIds = state.compareIds.filter(function(x){return x!==id;});
        render();
      });
    });
    var clearBtn = document.getElementById("clearTray");
    if(clearBtn) clearBtn.addEventListener("click", function(){ state.compareIds=[]; render(); });
    var openBtn = document.getElementById("openCompare");
    if(openBtn && compareProducts().length>=2){
      openBtn.addEventListener("click", function(){ state.view="compare"; render(); });
    }
  }

  if(state.view === "compare"){
    var backBtn = document.getElementById("backExplore");
    if(backBtn) backBtn.addEventListener("click", function(){ state.view="explore"; render(); });
    document.querySelectorAll("[data-tab]").forEach(function(el){
      el.addEventListener("click", function(){
        state.tab = el.getAttribute("data-tab");
        render();
      });
    });
  }
}

function render() {
  var inner = state.view === "explore" ? renderExploreView() : renderCompareView();
  renderShell(inner);
  attachHandlers();
}

document.addEventListener("DOMContentLoaded", function(){
  render();
});
