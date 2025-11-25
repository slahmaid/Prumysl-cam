/* =========================================
   1. DATA LAYER (SENSORY & DECOY UPDATED)
   ========================================= */
   const productsDB = [
    {
        id: 1, 
        title: "Prumysl AERO",
        price: 699,
        msrp: 850,
        tag: "Best-Seller",
        image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/mac-card-40-macbook-air-202110?wid=600&hei=500&fmt=p-jpg",
        // SENSORY COPY
        desc: "Silence absolu. Un châssis en alliage froid qui disparaît dans votre main. Plus léger que l'air, plus dur que la roche.",
        specs: ["Infini Solaire", "4K Optique", "Furtif Mode", "1.2kg Poids"],
        colors: ["Noir Carbone", "Blanc Arctique", "Sable"]
    },
    {
        id: 2, 
        title: "Prumysl TITAN",
        price: 1199,
        tag: "Stock Limité",
        image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/mac-card-40-macbook-pro-13-202110_GEO_GB?wid=600&hei=500&fmt=p-jpg",
        // SENSORY COPY
        desc: "Percez le brouillard. Une optique thermique qui transforme la nuit noire en plein jour. Le métal ne gèle pas, vous non plus.",
        specs: ["IP68 Blindage", "LiDAR Vision", "Double Cellule", "10x Zoom"],
        colors: ["Titane Brut", "Gris Orage"]
    },
    {
        id: 6, 
        title: "TITAN + Solar Kit (Decoy)", 
        price: 1450, // The Decoy: Expensive but worse than APEX
        tag: "Bundle",
        image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/mac-card-40-macbook-pro-13-202110_GEO_GB?wid=600&hei=500&fmt=p-jpg",
        desc: "L'édition TITAN avec panneaux standards. Une solution intermédiaire.",
        specs: ["IP68 Blindage", "Gen-1 Panneaux", "Standard Optique", "Pas-de Satellite"], 
        colors: ["Gris Orage"]
    },
    {
        id: 3,
        title: "Solar CORE",
        price: 399,
        tag: "Essentiel",
        image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/mac-card-40-macbook-pro-14-202110?wid=600&hei=500&fmt=p-jpg",
        desc: "Votre réseau électrique personnel. Transformez la lumière en pure puissance 100W pour tous vos équipements.",
        specs: ["100W Sortie", "Rapide Charge", "Pliable Structure", "Indestructible Finition"],
        colors: ["Monolithe Noir"]
    },
    {
        id: 4, 
        title: "Prumysl APEX",
        price: 1599, // The Target
        tag: "Pro Only",
        image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/mac-card-40-macbook-pro-16-202110?wid=600&hei=500&fmt=p-jpg",
        // SENSORY COPY
        desc: "Forgé pour le vide. Titane aérospatial brossé. Conçu pour opérer là où l'oxygène se fait rare et où le réseau n'existe pas.",
        specs: ["Satellite Lien", "2To SSD", "3-Ans Veille", "Titane Châssis"],
        colors: ["Titane Bleu", "Titane Naturel"]
    },
    {
        id: 5,
        title: "Cellules Lithium+",
        price: 49,
        tag: "Pack x4",
        image: "https://images.unsplash.com/photo-1619429027468-1263b0225a9f?q=80&w=1000&auto=format&fit=crop",
        desc: "Zéro perte. Zéro échec. La chimie la plus stable du marché pour ne jamais tomber en panne.",
        specs: ["5000 mAh", "USB-C Recharge", "Froid Résistance", "10-Ans Stockage"],
        colors: ["Standard"]
    }
];

/* =========================================
   2. CORE LOGIC
   ========================================= */
document.addEventListener("DOMContentLoaded", () => {
    
    // A. SENSORY AUDIO INIT
    initSensoryAudio();

    // B. CAROUSEL
    const carousel = document.querySelector('[data-carousel]');
    if (carousel && window.Flickity) {
        new Flickity(carousel, {
            prevNextButtons: false, 
            pageDots: true, 
            wrapAround: true, 
            autoPlay: 5000,
            pauseAutoPlayOnHover: false
        });
        
        // Dynamic Link Binding
        document.querySelectorAll('.card-item').forEach((card, index) => {
            if (!card.querySelector('.card-link')) {
                let link = document.createElement('a');
                link.className = 'card-link';
                // Note: Index mapping depends on your HTML grid order. 
                link.href = `product.html?id=${index + 1}`;
                if(index === 3) link.href = `product.html?id=4`; // Ensure 4th card goes to APEX
                card.appendChild(link);
            }
        });
    }

    // C. PRODUCT PAGE LOGIC
    const productHero = document.querySelector('.p-hero-section');
    if (productHero) {
        initProductPage();
    }

    // D. FIELD REPORT LOGIC
    initFieldReports();
});

function initSensoryAudio() {
    const hoverSfx = document.getElementById('sfx-hover');
    const clickSfx = document.getElementById('sfx-click');

    if(hoverSfx && clickSfx) {
        hoverSfx.volume = 0.15; 
        clickSfx.volume = 0.3;

        const interactives = document.querySelectorAll('a, button, .card-item, .feature-card, input');
        interactives.forEach(el => {
            el.addEventListener('mouseenter', () => {
                hoverSfx.currentTime = 0;
                hoverSfx.play().catch(() => {}); 
            });
            el.addEventListener('mousedown', () => {
                clickSfx.currentTime = 0;
                clickSfx.play().catch(() => {});
            });
        });
    }
}

/**
 * Initializes the Product Page logic
 */
function initProductPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id')) || 1; 
    const product = productsDB.find(p => p.id === productId);

    if (!product) {
        window.location.href = 'index.html';
        return;
    }

    // Render Basic Data
    document.getElementById('subnav-title').innerText = product.title;
    document.getElementById('p-tag').innerText = product.tag;
    document.getElementById('p-title').innerText = product.title;
    document.getElementById('p-hero-desc').innerText = product.desc;
    
    const mainImg = document.getElementById('p-main-img');
    mainImg.src = product.image;
    mainImg.alt = product.title;

    document.getElementById('buy-title').innerText = product.title;
    document.getElementById('buy-img-preview').src = product.image;

    // Price Anchoring
    const priceContainer = document.getElementById('p-price');
    if (product.msrp) {
        priceContainer.innerHTML = `
            <span style="text-decoration: line-through; color: #888; font-size: 1rem; margin-right: 10px;">${product.msrp} €</span>
            ${product.price} €
        `;
    } else {
        priceContainer.innerText = product.price + " €";
    }

    document.title = `${product.title} | Prumysl Expedition`;

    // STRATEGY: COGNITIVE FLUENCY (Power Chunks)
    const grid = document.getElementById('dynamic-specs-grid');
    grid.innerHTML = ''; 
    
    // Large Hero Card
    grid.innerHTML += `
        <div class="feature-card large" style="background-image: url('${product.image}');">
            <div class="feature-content dark">
                <h3>${product.title}</h3>
                <p>Grade Militaire.</p>
            </div>
        </div>
    `;
    
    // Specs Loop (Split Value vs Label)
    product.specs.forEach((spec) => {
        const words = spec.split(" ");
        const val = words.shift();
        const label = words.join(" ");

        grid.innerHTML += `
            <div class="feature-card small">
                <div class="feature-content">
                    <h3>${label}</h3>
                    <span class="stat-value">${val}</span>
                </div>
            </div>
        `;
    });

    // Render Colors
    const colorContainer = document.querySelector('.color-options');
    const colorLabel = document.getElementById('color-name');
    if(colorContainer && product.colors) {
        colorContainer.innerHTML = ''; 
        product.colors.forEach((color, index) => {
            const btn = document.createElement('button');
            btn.className = `color-btn ${index === 0 ? 'selected' : ''}`;
            btn.style.backgroundColor = getColorHex(color); 
            btn.dataset.color = color;
            btn.addEventListener('click', () => {
                document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                colorLabel.innerText = color;
                localStorage.setItem('prumysl_color', color);
            });
            colorContainer.appendChild(btn);
        });
        colorLabel.innerText = product.colors[0];
    }

    // Animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) entry.target.classList.add('is-visible');
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.fade-on-scroll').forEach(el => observer.observe(el));

    // Restore Qty
    const savedQty = localStorage.getItem('prumysl_qty');
    if(savedQty) document.getElementById('qty-input').value = savedQty;

    // STRATEGY: VELVET ROPE & JUSTIFICATION
    const buyBtn = document.querySelector('.action-btn.big');
    const formTitle = document.querySelector('.cod-title');

    if (product.id === 4 && buyBtn) { // Prumysl APEX
        buyBtn.innerText = "Demander une Allocation";
        buyBtn.style.backgroundColor = "#1d1d1f"; 
        formTitle.innerText = "Candidature d'Acquisition";
        
        const warning = document.createElement('div');
        warning.style = "background: #fff3cd; border: 1px solid #ffeeba; color: #856404; padding: 12px; border-radius: 8px; margin-bottom: 20px; font-size: 0.85rem; line-height: 1.4;";
        
        // STRATEGY: JUSTIFICATION (Because Heuristic)
        warning.innerHTML = `
            <strong>⚠️ Restriction Logistique :</strong> 
            En raison de la pénurie mondiale de semi-conducteurs de classe militaire (Grade-IV), 
            ce matériel est rationné. Votre mission doit justifier l'allocation.
        `;
        
        const codWrapper = document.querySelector('.cod-form-wrapper');
        if(codWrapper) codWrapper.insertBefore(warning, document.getElementById('cod-form'));
    }

    initFormLogic(product);

    // STRATEGY: PARALLAX HERO
    const heroSection = document.querySelector('.p-hero-section');
    const heroText = document.querySelector('.p-hero-content');
    const heroImg = document.querySelector('#p-main-img');

    if (heroSection && heroText && heroImg) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            if (scrolled < heroSection.offsetHeight) {
                heroText.style.transform = `translateY(${scrolled * 0.5}px)`;
                heroText.style.opacity = 1 - (scrolled / 400); 
                heroImg.style.transform = `translateY(${scrolled * 0.15}px) scale(${1 + scrolled * 0.0005})`;
            }
        });
    }
}

function initFormLogic(product) {
    const codForm = document.getElementById('cod-form');
    if (!codForm) return;

    codForm.addEventListener('submit', (e) => {
        e.preventDefault(); 
        
        const btn = codForm.querySelector('button');
        const originalText = btn.innerText;
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;

        const phoneRegex = /^[0-9\s\+\-]{10,15}$/;
        if(!phoneRegex.test(phone)) {
            alert("Numéro invalide.");
            return;
        }

        btn.innerText = "Transmission Sécurisée...";
        btn.style.backgroundColor = "#2E8B57";
        
        const successMsg = product.id === 4 
            ? `Candidature reçue, ${name}. Un officier logistique examinera votre dossier sous 24h.`
            : `Ordre confirmé ${name}. Équipement ${product.title} sécurisé.`;

        setTimeout(() => {
            alert(successMsg);
            codForm.reset();
            localStorage.removeItem('prumysl_qty');
            btn.innerText = originalText;
            btn.style.backgroundColor = "";
        }, 1500);
    });
}

// Field Report Logic (UGC)
window.toggleReportForm = function() {
    const form = document.getElementById('report-form-container');
    if (form) {
        form.style.display = (form.style.display === 'block') ? 'none' : 'block';
    }
};

function initFieldReports() {
    const reportForm = document.getElementById('field-report-form');
    const fileInput = document.getElementById('report-img');
    const fileLabel = document.getElementById('file-label');

    if(fileInput) {
        fileInput.addEventListener('change', (e) => {
            if(e.target.files.length > 0) {
                fileLabel.innerText = "Fichier chiffré: " + e.target.files[0].name;
                fileLabel.style.borderColor = "#2E8B57";
                fileLabel.style.color = "#2E8B57";
            }
        });
    }

    if(reportForm) {
        reportForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('report-name').value;
            const loc = document.getElementById('report-loc').value;
            const desc = document.getElementById('report-desc').value;
            const file = fileInput.files[0];

            if(!file) { alert("Preuve visuelle requise."); return; }

            const reader = new FileReader();
            reader.onload = function(e) {
                const imgUrl = e.target.result;
                const newCard = document.createElement('div');
                newCard.className = 'report-card fade-on-scroll is-visible';
                newCard.innerHTML = `
                    <div class="report-status" style="border-color:#0071e3; color:#0071e3; background:rgba(0,113,227,0.1);">TRANSMIS</div>
                    <img src="${imgUrl}" class="report-img">
                    <div class="report-body">
                        <div class="report-meta">
                            <span>OP: @${name.replace(/\s/g, '_').toLowerCase()}</span>
                            <span>LOC: ${loc.toUpperCase()}</span>
                        </div>
                        <p class="report-text">"${desc}"</p>
                        <div class="report-footer">
                            <span>MATÉRIEL: NON IDENTIFIÉ</span>
                            <span>DATE: ${new Date().toLocaleDateString()}</span>
                        </div>
                    </div>
                `;
                const grid = document.getElementById('reports-grid');
                grid.insertBefore(newCard, grid.firstChild);
                reportForm.reset();
                fileLabel.innerText = "Choisir un fichier crypté...";
                fileLabel.style = "";
                toggleReportForm();
                alert("Transmission réussie.");
            };
            reader.readAsDataURL(file);
        });
    }
}

window.updateQty = function(change) {
    const input = document.getElementById('qty-input');
    let val = parseInt(input.value);
    val = Math.max(1, val + change);
    input.value = val;
    localStorage.setItem('prumysl_qty', val);
};

function getColorHex(name) {
    const map = {
        "Noir Carbone": "#1c1c1c",
        "Blanc Arctique": "#f5f5f7",
        "Sable": "#d2b48c",
        "Titane Brut": "#8a8a8a",
        "Gris Orage": "#4a4a4a",
        "Monolithe Noir": "#111111",
        "Titane Bleu": "#3b4f66",
        "Titane Naturel": "#d6d3d1",
        "Standard": "#2E8B57"
    };
    return map[name] || "#333";
}