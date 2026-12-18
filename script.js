/* ====== À MODIFIER ====== */
var CFG = {
  name: "Meryem Bairi",
  phone: "+212655058525",          // numéro avec indicatif, sans espaces
  whatsapp: "212655058525",        // sans le +
  instagram: "bairimeryem",
  address: "Hay Anas, Safi, Maroc",
  mapsQuery: "32.284932,-9.237102", // ou lien Google Maps du salon
  avatar: "logo.jpeg",              // logo principal
  makeup: [
    { src: "makeup/1.jpeg", alt: "Maquillage de mariée avec un maquillage des yeux lumineux" },
    { src: "makeup/3.jpeg", alt: "Maquillage de soirée avec un teint lumineux" }
  ],
  hair: {
    "Mariage": [
      { src: "coiffure/mariage/11.jpeg", alt: "Chignon de mariée blond avec accessoires dorés" },
      { src: "coiffure/mariage/22.jpeg", alt: "Coiffure de mariée avec un chignon élégant" },
      { src: "coiffure/mariage/33.jpeg", alt: "Coiffure de mariée avec de longues boucles brunes" },
      { src: "coiffure/mariage/44.jpeg", alt: "Chignon de mariée orné de perles" }
    ],
    "Artistes": [{}, {}, {}, {}],
    "Coloration": [{}, {}, {}, {}]
  },
  videos: [
    { label: "Vidéo makeup" },
    { label: "Vidéo coiffure" }
  ] // {src:"data:video/mp4..."}
};
/* ======================== */

var $ = function(i) {
  return document.getElementById(i);
};

function tile(o, lab) {
  var d = document.createElement("div");
  d.className = "tile";
  if (o.src) {
    var im = new Image();
    im.src = o.src;
    im.alt = o.alt || lab;
    im.loading = "lazy";
    d.appendChild(im);
  } else {
    d.innerHTML = "<span>" + lab + "</span>";
  }
  return d;
}

function fill(id, arr, lab) {
  var g = $(id);
  g.innerHTML = "";
  arr.forEach(function(o) {
    g.appendChild(tile(o, lab));
  });
}

$("name").textContent = CFG.name;

if (CFG.avatar) {
  $("avatar").innerHTML = '<img alt="' + CFG.name + '" src="' + CFG.avatar + '">';
}

$("wa").href = "https://wa.me/" + CFG.whatsapp;
$("tel").href = "tel:" + CFG.phone;
$("ig").href = "https://instagram.com/" + CFG.instagram;
$("addr").textContent = CFG.address;
$("map").href = /^http/.test(CFG.mapsQuery)
  ? CFG.mapsQuery
  : "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(CFG.mapsQuery);
$("map2").href = $("map").href;

fill("g-makeup", CFG.makeup, "Makeup");

var cats = Object.keys(CFG.hair);
var cur = cats[0];

function showHair() {
  fill("g-hair", CFG.hair[cur], cur);
  Array.prototype.forEach.call($("tabs").children, function(b) {
    b.setAttribute("aria-selected", b.textContent === cur);
  });
}

cats.forEach(function(c) {
  var b = document.createElement("button");
  b.className = "tab";
  b.setAttribute("role", "tab");
  b.textContent = c;
  b.onclick = function() {
    cur = c;
    showHair();
  };
  $("tabs").appendChild(b);
});

showHair();

CFG.videos.forEach(function(v) {
  var d = document.createElement("div");
  d.className = "vid";
  if (v.src) {
    d.innerHTML = '<video controls playsinline preload="metadata" src="' + v.src + '"></video>';
  } else {
    d.innerHTML = '<div class="play"></div>';
  }
  $("vids").appendChild(d);
});

(function() {
  var d = $("dust");
  for (var i = 0; i < 16; i++) {
    var s = document.createElement("i");
    s.style.left = Math.random() * 100 + "%";
    var z = 2 + Math.random() * 4;
    s.style.width = s.style.height = z + "px";
    s.style.animationDuration = (9 + Math.random() * 10) + "s";
    s.style.animationDelay = (-Math.random() * 14) + "s";
    d.appendChild(s);
  }
})();

var io = new IntersectionObserver(function(es) {
  es.forEach(function(e) {
    if (e.isIntersecting) {
      e.target.classList.add("on");
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll(".rv").forEach(function(s) {
  io.observe(s);
});