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
    { src: "makeup/first.jpeg", alt: "Maquillage de mariée avec une tenue traditionnelle verte et dorée" },
    { src: "makeup/second.jpeg", alt: "Maquillage de mariée avec une tenue traditionnelle rouge et dorée" },
    { src: "makeup/third.jpeg", alt: "Meryem réalisant un maquillage de mariée" },
    { src: "makeup/forth.jpeg", alt: "Maquillage de mariée avec un maquillage des yeux lumineux" }
  ],
  hair: {
    "Mariage": [
      { src: "coiffure/mariage/second.jpeg", alt: "Longue tresse de mariée sous une couronne dorée" },
      { src: "coiffure/mariage/third.jpeg", alt: "Chignon de mariée avec voile vert et accessoires dorés" },
      { src: "coiffure/mariage/forth.jpeg", alt: "Chignon haut de mariée avec couronne dorée" },
      { src: "coiffure/mariage/first.jpeg", alt: "Coiffure de mariée réalisée pendant les préparatifs" }
    ],
    "Artistes": [
      { src: "coiffure/artist/1.png", alt: "Coiffure bouclée sur une tenue traditionnelle orange" },
      { src: "coiffure/artist/2.png", alt: "Chignon artistique avec accessoires dorés" },
      { src: "coiffure/artist/3.jpeg", alt: "Coiffure bouclée sur une tenue traditionnelle rouge" },
      { src: "coiffure/artist/4.jpeg", alt: "Coiffure bouclée blonde réalisée au salon" }
    ],
    "Coloration": [
      { src: "coiffure/coloration/1.jpeg", alt: "Coloration et coiffure" },
      { src: "coiffure/coloration/2.jpeg", alt: "Coloration et coiffure" },
      { src: "coiffure/coloration/3.jpeg", alt: "Coloration et coiffure" },
      { src: "coiffure/coloration/4.jpeg", alt: "Coloration et coiffure" },
      { src: "coiffure/coloration/5.jpeg", alt: "Coloration et coiffure" },
      { src: "coiffure/coloration/6.jpeg", alt: "Coloration et coiffure" }
    ]
  },
  videos: [
    { src: "evenement/mariage.mp4", label: "Mariage" },
    { src: "evenement/fouzia.mp4", label: "Fouzia" }
  ]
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
    var player = document.createElement("video");
    player.controls = true;
    player.playsInline = true;
    player.muted = true;
    player.loop = true;
    player.preload = "metadata";
    player.src = v.src;
    player.setAttribute("aria-label", v.label || "Vidéo");
    d.appendChild(player);

    var status = document.createElement("span");
    status.className = "video-status";
    status.setAttribute("aria-live", "polite");
    status.hidden = true;
    d.appendChild(status);

    player.addEventListener("error", function() {
      status.textContent = "Impossible de charger cette vidéo.";
      status.hidden = false;
    });

    var videoObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.6 &&
            !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          player.play().catch(function() {
            status.textContent = "Touchez la vidéo pour la lancer.";
            status.hidden = false;
          });
        } else {
          player.pause();
        }
      });
    }, { threshold: [0, 0.6, 1] });
    videoObserver.observe(player);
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