
const herbs = [
    {
        id: 1,
        name: "Tulsi (Holy Basil)",
        nameTamil: "துளசி",
        botanicalName: "Ocimum tenuiflorum",
        category: "ayurveda",
        type: "herb",
        therapeutic: "immunity",
        goal: "immunity",
        image: "tulsi_plant_1767972301495.png",
        description: "Known as the 'Queen of Herbs', Tulsi is revered for its healing properties. It's an adaptogen that helps the body cope with stress and environmental toxins.",
        descriptionTamil: "மூலிகைகளின் ராணி என்று அழைக்கப்படும் துளசி அதன் மருத்துவ குணங்களுக்காகப் போற்றப்படுகிறது. இது உடல் அழுத்தத்தையும் சுற்றுச்சூழல் நச்சுகளையும் சமாளிக்க உதவுகிறது.",
        benefits: ["Respiratory support", "Immune modulation", "Stress relief", "Antioxidant"],
        partsUsed: "Leaves, Stems, Whole plant",
        methodOfUse: "Fresh juice or decoction (tea).",
        caution: "Monitor blood sugar if on diabetes medication.",
        ayushSector: "Ayurveda, Siddha"
    },
    {
        id: 2,
        name: "Ashwagandha",
        nameTamil: "அமுக்கரா",
        botanicalName: "Withania somnifera",
        category: "ayurveda",
        type: "shrub",
        therapeutic: "stress",
        goal: "stress",
        image: "ashwagandha_plant_1767972324723.png",
        description: "A paramount rejuvenative herb. It helps strengthen the nervous system, improves sleep, and increases general vitality.",
        descriptionTamil: "ஒரு சிறந்த புத்துணர்ச்சி மூலிகை. இது நரம்பு மண்டலத்தை பலப்படுத்தவும், தூக்கத்தை மேம்படுத்தவும் மற்றும் பொதுவான உயிர்ச்சக்தியை அதிகரிக்கவும் உதவுகிறது.",
        benefits: ["Cortisol reduction", "Sleep support", "Physical recovery", "Anxiety relief"],
        partsUsed: "Roots",
        methodOfUse: "Root powder with warm milk and honey.",
        caution: "Avoid in cases of hyperthyroidism.",
        ayushSector: "Ayurveda, Unani"
    },
    {
        id: 3,
        name: "Neem",
        nameTamil: "வேம்பு",
        botanicalName: "Azadirachta indica",
        category: "unani",
        type: "tree",
        therapeutic: "skin",
        goal: "skin",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Neem_Tree_(Azadirachta_indica)_1.jpg",
        description: "A powerful natural antimicrobial agent. Famous for its blood-purifying properties and its effectiveness in treating skin and dental issues.",
        descriptionTamil: "ஒரு சக்திவாய்ந்த இயற்கை எதிர் உயிரி. அதன் இரத்த சுத்திகரிப்பு பண்புகள் மற்றும் தோல் மற்றும் பல் பிரச்சனைகளுக்கு சிகிச்சையளிப்பதில் அதன் செயல்திறனுக்காக பிரபலமானது.",
        benefits: ["Skin health", "Blood purification", "Dental care"],
        partsUsed: "Bark, Leaves, Seeds",
        methodOfUse: "Internal decoction or topical paste for skin.",
        caution: "Not for pregnant women or young children.",
        ayushSector: "Unani, Siddha, Ayurveda"
    },
    {
        id: 4,
        name: "Brahmi",
        nameTamil: "வல்லாரை",
        botanicalName: "Bacopa monnieri",
        category: "ayurveda",
        type: "herb",
        therapeutic: "memory",
        goal: "memory",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Bacopa_monnieri_W_IMG_1612.jpg",
        description: "A highly valued nootropic in Ayurveda. It supports memory, focus, and overall cognitive function by aiding synaptic communication.",
        descriptionTamil: "ஆயுர்வேதத்தில் மிகவும் மதிக்கப்படும் ஒரு மூலிகை. இது நினைவாற்றல், கவனம் மற்றும் ஒட்டுமொத்த அறிவாற்றல் செயல்பாட்டை ஆதரிக்கிறது.",
        benefits: ["Memory retention", "Stress reduction", "Better concentration"],
        partsUsed: "Whole plant",
        methodOfUse: "Medicated Ghee (Brahmi Ghrita) or juice.",
        caution: "May cause heart rate moderation; monitor if on heart medication.",
        ayushSector: "Ayurveda, Homeopathy"
    },
    {
        id: 5,
        name: "Amla (Indian Gooseberry)",
        nameTamil: "நெல்லி",
        botanicalName: "Phyllanthus emblica",
        category: "siddha",
        type: "tree",
        therapeutic: "immunity",
        goal: "immunity",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Phyllanthus_emblica_Bra52.png",
        description: "The richest natural source of Vitamin C. It rejuvenates all tissues in the body and builds immense immunity (Ojas).",
        descriptionTamil: "வைட்டமின் சி-ன் பணக்கார இயற்கை ஆதாரம். இது உடலில் உள்ள அனைத்து திசுக்களையும் புத்துயிர் பெறச் செய்து நோய் எதிர்ப்பு சக்தியை உருவாக்குகிறது.",
        benefits: ["Immune booster", "Hair health", "Digestion", "Anti-aging"],
        partsUsed: "Fruit",
        methodOfUse: "Fresh fruit, powder (Churna), or Chyawanprash.",
        caution: "Avoid if prone to hyperacidity.",
        ayushSector: "Siddha, Ayurveda"
    },
    {
        id: 6,
        name: "Arjuna",
        nameTamil: "மருதம்",
        botanicalName: "Terminalia arjuna",
        category: "ayurveda",
        type: "tree",
        therapeutic: "heart",
        goal: "heart",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Terminalia_arjuna_01.JPG",
        description: "The guardian of the heart. Arjuna bark strengthens cardiac muscles, regulates blood pressure, and improves circulation.",
        descriptionTamil: "இதயத்தின் பாதுகாவலர். அர்ஜுனா பட்டை இதய தசைகளை பலப்படுத்துகிறது, இரத்த அழுத்தத்தை ஒழுங்குபடுத்துகிறது மற்றும் இரத்த ஓட்டத்தை மேம்படுத்துகிறது.",
        benefits: ["Cardiac wellness", "Blood pressure regulation", "Cholesterol control"],
        partsUsed: "Bark",
        methodOfUse: "Ksheerapaka (Milk decoction) of bark powder.",
        caution: "Consult physician if on blood thinners.",
        ayushSector: "Ayurveda"
    },
    {
        id: 7,
        name: "Triphala",
        nameTamil: "திரிபலா",
        botanicalName: "Polyherbal Formulation",
        category: "ayurveda",
        type: "formulation",
        therapeutic: "digestion",
        goal: "digestion",
        image: "https://upload.wikimedia.org/wikipedia/commons/e/ed/Dry_fruits_of_Terminalia_chebula.jpg",
        description: "A classic tridoshic formulation consisting of Amalaki, Bibhitaki, and Haritaki. It is the premier tonic for digestive health.",
        descriptionTamil: "அமலக்கி, பிபிதாகி மற்றும் ஹரிதாகி ஆகியவற்றைக் கொண்ட ஒரு உன்னதமான திரிதோஷ உருவாக்கம். இது செரிமான ஆரோக்கியத்திற்கான முதன்மையான மருந்தாகும்.",
        benefits: ["Gentle laxative", "Detoxification", "Eye health", "Digestion"],
        partsUsed: "Fruits of 3 plants",
        methodOfUse: "Powder with warm water at bedtime.",
        caution: "Avoid during pregnancy.",
        ayushSector: "Ayurveda"
    },
    {
        id: 8,
        name: "Aloe Vera",
        nameTamil: "சோற்று கற்றாழை",
        botanicalName: "Aloe barbadensis miller",
        category: "unani",
        type: "succulent",
        therapeutic: "skin",
        goal: "skin",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Aloe_vera_plant.JPG",
        description: "A miracle plant for skin and gut. Known as 'Ghritkumari', it cools the body and heals wounds rapidly.",
        descriptionTamil: "தோல் மற்றும் குடலுக்கான ஒரு அற்புதமான தாவரம். இது உடலை குளிர்விக்கிறது மற்றும் காயங்களை விரைவாக குணப்படுத்துகிறது.",
        benefits: ["Skin hydration", "Sunburn relief", "Digestive soother"],
        partsUsed: "Leaf gel",
        methodOfUse: "Fresh gel applied topically or juice consumed.",
        caution: "Latex part can be a strong laxative.",
        ayushSector: "Unani, Ayurveda, Homeopathy"
    },
    {
        id: 9,
        name: "Shankhpushpi",
        nameTamil: "சங்குபுஷ்பம்",
        botanicalName: "Convolvulus pluricaulis",
        category: "ayurveda",
        type: "herb",
        therapeutic: "memory",
        goal: "memory",
        image: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Convolvulus_prostratus_-_Shankhpushpi.jpg",
        description: "One of the best brain tonics (Medhya Rasayana). It calms the mind and improves memory recall specifically.",
        descriptionTamil: "சிறந்த மூளை மருமக்களில் ஒன்று. இது மனதைக் அமைதிப்படுத்துகிறது மற்றும் நினைவாற்றல் நினைவுகூறலை மேம்படுத்துகிறது.",
        benefits: ["Mental fatigue", "Memory enhancement", "Sleep quality"],
        partsUsed: "Whole plant",
        methodOfUse: "Paste or powder with milk.",
        caution: "None known; generally safe.",
        ayushSector: "Ayurveda"
    },
    {
        id: 10,
        name: "Ginger (Adrak)",
        nameTamil: "இஞ்சி",
        botanicalName: "Zingiber officinale",
        category: "siddha",
        type: "rhizome",
        therapeutic: "digestion",
        goal: "digestion",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Zingiber_officinale_001.JPG",
        description: "Universal medicine ('Vishwabheshaj'). It kindles the digestive fire (Agni) and burns toxins (Ama).",
        descriptionTamil: "விஸ்வபேஷஜ் (உலகளாவிய மருந்து). இது செரிமான நெருப்பைத் தூண்டுகிறது மற்றும் நச்சுகளை எரிக்கிறது.",
        benefits: ["Anti-nausea", "Digestion aid", "Anti-inflammatory"],
        partsUsed: "Rhizome",
        methodOfUse: "Fresh ginger tea or dried powder (Shonti).",
        caution: "Avoid in high doses if suffering from acidity/ulcers.",
        ayushSector: "Siddha, Ayurveda, Unani"
    },
    {
        id: 11,
        name: "Sarpagandha",
        nameTamil: "சர்ப்பகந்தா",
        botanicalName: "Rauvolfia serpentina",
        category: "unani",
        type: "shrub",
        therapeutic: "stress",
        goal: "stress",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Rauvolfia_serpentina_003.JPG",
        description: "World-renowned for lowering high blood pressure and treating insanity/anxiety in traditional systems.",
        descriptionTamil: "இரத்த அழுத்தம் குறைப்பதற்கும், கவலைகளுக்கு சிகிச்சை அளிப்பதற்கும் உலகப் புகழ்பெற்றது.",
        benefits: ["Hypertension", "Insomnia", "Anxiety"],
        partsUsed: "Roots",
        methodOfUse: "Strictly under medical supervision.",
        caution: "Can cause depression; strictly physician prescribed.",
        ayushSector: "Unani, Ayurveda"
    },
    {
        id: 12,
        name: "Turmeric (Haldi)",
        nameTamil: "மஞ்சள்",
        botanicalName: "Curcuma longa",
        category: "ayurveda",
        type: "rhizome",
        therapeutic: "immunity",
        goal: "immunity",
        image: "https://upload.wikimedia.org/wikipedia/commons/e/e9/Organic_Turmeric_Rhizome_%28Root%29.jpg",
        description: "The golden spice of life. Potent anti-inflammatory and antiseptic that purifies the blood and skin.",
        descriptionTamil: "வாழ்வின் தங்க மசாலா. இரத்தம் மற்றும் தோலை சுத்தப்படுத்தும் ஆற்றல் வாய்ந்த அழற்சி எதிர்ப்பு மற்றும் கிருமி நாசினி.",
        benefits: ["Anti-inflammatory", "Wound healing", "Immunity", "Skin glow"],
        partsUsed: "Rhizome",
        methodOfUse: "Golden milk (Haldi Doodh) or topical paste.",
        caution: "Caution with bile duct obstruction.",
        ayushSector: "Ayurveda, Siddha, Unani"
    },
    {
        id: 13,
        name: "Moringa",
        nameTamil: "முருங்கை",
        botanicalName: "Moringa oleifera",
        category: "siddha",
        type: "tree",
        therapeutic: "immunity",
        goal: "immunity",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Moringa_oleifera_01.JPG",
        description: "The 'Miracle Tree'. Its leaves are a superfood packed with vitamins, minerals, and protein.",
        descriptionTamil: "அற்புத மரம். இதன் இலைகள் வைட்டமின்கள், தாதுக்கள் மற்றும் புரதங்கள் நிறைந்த சூப்பர்ஃபுட் ஆகும்.",
        benefits: ["Nutrient density", "Energy boost", "Joint health"],
        partsUsed: "Leaves, Drumsticks",
        methodOfUse: "Leaf powder in smoothies or curries.",
        caution: "Roots can be toxic; avoid root consumption.",
        ayushSector: "Siddha, Ayurveda"
    },
    {
        id: 14,
        name: "Guggul",
        nameTamil: "குக்குலு",
        botanicalName: "Commiphora wightii",
        category: "ayurveda",
        type: "resin",
        therapeutic: "heart",
        goal: "heart",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Commiphora_wightii_06.JPG",
        description: "A resin known for its 'scraping' action. It is excellent for lowering cholesterol and managing weight.",
        descriptionTamil: "கொழுப்பைக் குறைப்பதற்கும் எடையை நிர்வகிப்பதற்கும் இது சிறந்தது.",
        benefits: ["Lipid management", "Joint mobility", "Weight loss"],
        partsUsed: "Resin",
        methodOfUse: "Purified extract tablets.",
        caution: "Avoid in pregnancy and excessive bleeding.",
        ayushSector: "Ayurveda"
    },
    {
        id: 15,
        name: "Calendula",
        nameTamil: "காலெண்டுலா",
        botanicalName: "Calendula officinalis",
        category: "homeopathy",
        type: "flower",
        therapeutic: "skin",
        goal: "skin",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Calendula_officinalis_003.JPG",
        description: "A primary homeopathic remedy for wounds and skin healing. It prevents suppuration and promotes healthy granulation.",
        descriptionTamil: "காயங்கள் மற்றும் தோல் குணப்படுத்துவதற்கான முதன்மையான ஒரு தீர்வு.",
        benefits: ["Wound healing", "Antiseptic", "Skin soothing"],
        partsUsed: "Flowers",
        methodOfUse: "Tincture or ointment applied topically.",
        caution: "Allergy to Asteraceae family plants.",
        ayushSector: "Homeopathy"
    }
];

// Initialize State
let allHerbs = herbs;
let myGarden = [];

try {
    const storedHerbs = localStorage.getItem('ayush_herbs');
    if (storedHerbs) allHerbs = JSON.parse(storedHerbs);

    const storedGarden = localStorage.getItem('ayush_garden');
    if (storedGarden) myGarden = JSON.parse(storedGarden);
} catch (e) {
    console.warn("Storage access denied or failed:", e);
}

// Save State
const saveHerbs = () => {
    try {
        localStorage.setItem('ayush_herbs', JSON.stringify(allHerbs));
    } catch (e) { }
};
const saveGarden = () => {
    try {
        localStorage.setItem('ayush_garden', JSON.stringify(myGarden));
    } catch (e) { }
};

// Global Error Handling to prevent silent failures
window.onerror = function (msg, url, lineNo, columnNo, error) {
    console.error('Global Error caught:', msg, 'at', url, ':', lineNo);
    // Emergency reveal
    const loader = document.getElementById('loader');
    if (loader) loader.style.display = 'none';
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('active'));
    return false;
};

document.addEventListener('DOMContentLoaded', () => {
    // 0. Emergency Loader Removal Helper
    const removeLoader = () => {
        const loader = document.getElementById('loader');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => { if (loader) loader.style.display = 'none'; }, 800);
        }
    };

    // Helper to reuse Card HTML (Defined early to avoid ReferenceError)
    const createCardHTML = (herb, isSaved) => {
        // Check if saved if not explicitly passed
        const saved = isSaved || myGarden.includes(herb.id);
        const name = currentLang === 'ta' ? (herb.nameTamil || herb.name) : herb.name;
        const desc = currentLang === 'ta' ? (herb.descriptionTamil || herb.description) : herb.description;

        return `
            <div class="herb-card reveal active" onclick="openDetails(${herb.id})">
                <div class="herb-img-wrapper" style="position: relative;">
                    <img src="${herb.image}" alt="${name}">
                    <button onclick="toggleBookmark(event, ${herb.id})" style="position: absolute; top: 1rem; right: 1rem; background: rgba(255,255,255,0.8); border: none; width: 35px; height: 35px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; transition: transform 0.2s;">
                        <i class="${saved ? 'fas' : 'far'} fa-heart" style="color: ${saved ? '#e74c3c' : 'var(--primary)'};"></i>
                    </button>
                </div>
                <div class="herb-info">
                    <span style="font-size: 0.75rem; color: var(--accent); font-weight: 700; text-transform: uppercase;">${herb.category}</span>
                    <h3 class="herb-name">${name}</h3>
                    <p style="font-size: 0.9rem; color: var(--text-muted);">${desc.substring(0, 80)}...</p>
                </div>
            </div>
        `;
    };

    const herbGrid = document.getElementById('herb-grid');
    const modal = document.getElementById('plant-modal');
    const modalBody = document.getElementById('modal-body');
    const closer = document.querySelector('.close-modal');
    const searchInput = document.getElementById('plantSearch');
    const filterAyush = document.getElementById('ayushFilter');
    const filterTherapy = document.getElementById('therapeuticFilter');

    // Initial Render
    const render = (data) => {
        if (!herbGrid) return;
        if (data.length === 0) {
            herbGrid.innerHTML = `
                <div style="grid-column: 1/-1; padding: 4rem; text-align: center; opacity: 0.5;">
                    <p>No plants found matching those criteria.</p>
                </div>
            `;
            return;
        }
        herbGrid.innerHTML = data.map(herb => createCardHTML(herb)).join('');
    };

    const updateFilters = () => {
        const query = searchInput.value.toLowerCase();
        const fAyush = filterAyush.value.toLowerCase();
        const fTherapy = filterTherapy.value.toLowerCase();

        const filtered = allHerbs.filter(h => {
            const hName = h.name ? h.name.toLowerCase() : '';
            const hBot = h.botanicalName ? h.botanicalName.toLowerCase() : '';
            const hCat = h.category ? h.category.toLowerCase() : '';
            const hSec = h.ayushSector ? h.ayushSector.toLowerCase() : '';
            const hTherap = h.therapeutic ? h.therapeutic.toLowerCase() : '';

            const matchesQuery = hName.includes(query) || hBot.includes(query);
            const matchesAyush = fAyush === 'all' || hCat === fAyush || hSec.includes(fAyush);
            const matchesTherapy = fTherapy === 'all' || hTherap === fTherapy;
            return matchesQuery && matchesAyush && matchesTherapy;
        });
        render(filtered);
    };

    // 1. Initial UI Setup
    try {
        if (window.cancelSafetyHatch) window.cancelSafetyHatch();
        removeLoader();
        render(allHerbs);
    } catch (err) {
        console.error("Initialization error:", err);
        removeLoader();
    }




    [searchInput, filterAyush, filterTherapy].forEach(el => {
        if (el) el.addEventListener('input', updateFilters);
    });

    // Image Zoom Logic
    // Image Zoom Logic
    window.zoom = (e) => {
        const zoomer = e.currentTarget;
        const img = zoomer.querySelector('img');
        if (!img) return;

        // Calculate position relative to the container
        const rect = zoomer.getBoundingClientRect();

        // Handle both Mouse and Touch events
        let clientX, clientY;
        if (e.touches && e.touches.length > 0) {
            clientX = e.touches[0].clientX;
            clientY = e.touches[0].clientY;
        } else {
            clientX = e.clientX;
            clientY = e.clientY;
        }

        const x = clientX - rect.left;
        const y = clientY - rect.top;

        const xPercent = (x / rect.width) * 100;
        const yPercent = (y / rect.height) * 100;

        // Move the image origin to the mouse/touch position
        img.style.transformOrigin = `${xPercent}% ${yPercent}%`;
        img.style.transform = "scale(2)"; // Zoom level
    };

    window.resetZoom = (e) => {
        const zoomer = e.currentTarget;
        const img = zoomer.querySelector('img');
        if (img) {
            img.style.transformOrigin = "center center";
            img.style.transform = "scale(1)";
        }
    };

    window.openDetails = (id) => {
        const herb = allHerbs.find(h => h.id === id);
        if (!herb) return;

        // Logic for Related Herbs (Realtime Recommendation)
        const related = allHerbs.filter(h =>
            h.id !== herb.id && (h.goal === herb.goal || h.category === herb.category)
        ).slice(0, 3);

        const relatedHTML = related.length ? `
            <div style="margin-top: 3rem; border-top: 1px solid #eee; padding-top: 2rem;">
                <h3 style="color: var(--primary); margin-bottom: 1.5rem;">Related Healing</h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem;">
                    ${related.map(r => `
                        <div onclick="openDetails(${r.id})" style="cursor: pointer; text-align: center;">
                            <img src="${r.image}" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; border: 2px solid var(--accent); margin-bottom: 0.5rem;">
                            <h4 style="font-size: 0.9rem; color: var(--text-main);">${r.name}</h4>
                            <span style="font-size: 0.7rem; color: var(--text-muted);">${r.category}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        ` : '';

        // Notes Logic
        const existingNotes = JSON.parse(localStorage.getItem(`notes_${herb.id}`)) || "";

        modalBody.innerHTML = `
            <div class="modal-details-grid">
                <div class="modal-image-col">
                   <div class="zoom-container" onmousemove="zoom(event)" onmouseleave="resetZoom(event)" ontouchmove="zoom(event)" ontouchend="resetZoom(event)">
                        <img src="${herb.image}" alt="${herb.name}">
                   </div>
                   <p class="zoom-hint"><i class="fas fa-search-plus"></i> Hover to Zoom</p>
                </div>
                <div class="modal-info-col">
                    <h2>${herb.name}</h2>
                    <p class="botanical-name">${herb.botanicalName}</p>
                    
                    <div class="description-section">
                        <div class="voice-controls" style="margin-bottom: 1rem; display: flex; gap: 0.5rem; flex-wrap: wrap; align-items: center;">
                            <span style="font-size: 0.8rem; font-weight: 600; color: var(--text-muted);">Language:</span>
                            <button onclick="setLanguage('en', ${herb.id})" class="voice-opt ${currentLang === 'en' ? 'active' : ''}" data-lang="en">English</button>
                            ${voiceOptions.ta ? `
                                <button onclick="setLanguage('ta', ${herb.id})" class="voice-opt ${currentLang === 'ta' ? 'active' : ''}" data-lang="ta">தமிழ் (Tamil)</button>
                            ` : ''}
                        </div>
                        <button onclick="speakDescription(${herb.id})" class="btn btn-outline speak-btn">
                            <i class="fas fa-volume-up"></i> Listen to Description
                        </button>
                        <p>${currentLang === 'ta' ? (herb.descriptionTamil || herb.description) : herb.description}</p>
                    </div>

                    <div class="info-grid-small">
                        <div class="info-box">
                            <h4>Parts Used</h4>
                            <p>${herb.partsUsed}</p>
                        </div>
                        <div class="info-box">
                            <h4>Method of Use</h4>
                            <p>${herb.methodOfUse}</p>
                        </div>
                    </div>

                    <!-- Personal Notes Section -->
                    <div class="notes-section">
                        <h4><i class="fas fa-sticky-note"></i> My Botanical Notes</h4>
                        <textarea id="herb-notes" placeholder="Record your observations or medicinal recipes here...">${existingNotes}</textarea>
                        <button onclick="saveNotes(${herb.id})" class="btn btn-primary btn-sm">Save Note</button>
                    </div>

                    <div class="caution-box">
                        <h4>Safety Precaution</h4>
                        <p>${herb.caution}</p>
                    </div>
                    ${relatedHTML}
                </div>
            </div>
        `;
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    };

    if (closer) {
        closer.onclick = () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        };
    }

    try {
        render(allHerbs);
    } catch (e) { }


    // Discovery Logic
    const optBtns = document.querySelectorAll('.option-btn');
    const resultDiv = document.getElementById('discovery-result');

    optBtns.forEach(btn => {
        btn.onclick = () => {
            optBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const match = allHerbs.find(h => h.goal === btn.dataset.value);
            if (match) {
                const name = currentLang === 'ta' ? (match.nameTamil || match.name) : match.name;
                const desc = currentLang === 'ta' ? (match.descriptionTamil || match.description) : match.description;

                resultDiv.innerHTML = `
                    <div style="display: flex; gap: 2rem; align-items: center; justify-content: center; text-align: left; max-width: 600px; margin: 0 auto;">
                        <img src="${match.image}" style="width: 100px; height: 100px; border-radius: 50%; object-fit: cover; border: 3px solid var(--accent);">
                        <div>
                            <h4 style="color: white; font-size: 1.5rem;">The perfect match: ${name}</h4>
                            <p style="color: rgba(255,255,255,0.7); margin-bottom: 1rem;">${desc.substring(0, 100)}...</p>
                            <button class="btn btn-primary" onclick="openDetails(${match.id})" style="padding: 0.5rem 1rem; font-size: 0.8rem;">Full Profile</button>
                        </div>
                    </div>
                `;
                resultDiv.style.display = 'block';
            }
        };
    });

    // Trivia Quiz
    const quiz = [
        { q: "Which herb is known as 'Holy Basil'?", a: ["Brahmi", "Tulsi", "Neem"], c: 1 },
        { q: "Ashwagandha primarily targets which goal?", a: ["Skin Vitality", "Stress Relief", "Digestion"], c: 1 }
    ];
    let curQ = 0;
    window.loadQuiz = () => {
        const body = document.getElementById('quiz-question');
        const opts = document.getElementById('quiz-options');
        if (!body) return;
        body.innerText = quiz[curQ].q;
        opts.innerHTML = quiz[curQ].a.map((o, i) => `
            <button onclick="checkAnswer(${i})" style="padding: 0.6rem; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); color: #fff; cursor: pointer; border-radius: 8px; text-align: left; font-size: 0.8rem;">${o}</button>
        `).join('');
    };

    window.checkAnswer = (i) => {
        const feed = document.getElementById('quiz-feedback');
        if (i === quiz[curQ].c) {
            feed.innerText = "Correct! Well done.";
            feed.style.color = "var(--accent)";
        } else {
            feed.innerText = "Incorrect. Try again!";
            feed.style.color = "#ff6b6b";
        }
        setTimeout(() => {
            curQ = (curQ + 1) % quiz.length;
            feed.innerText = "";
            loadQuiz();
        }, 2000);
    };

    loadQuiz();

    // Scroll Observer
    if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver((e) => {
            e.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('active'); });
        }, { threshold: 0.1 });
        document.querySelectorAll('.reveal').forEach(r => obs.observe(r));
    } else {
        // Fallback for browsers without IntersectionObserver
        document.querySelectorAll('.reveal').forEach(r => r.classList.add('active'));
    }

    // Mobile Nav Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Close mobile menu when link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // --- REALTIME & INTERACTIVE FEATURES ---

    // 1. Time-Based Greeting
    const updateTimeGreeting = () => {
        const hour = new Date().getHours();
        const greetingEl = document.getElementById('time-greeting');
        let msg = "Welcome to Nature";
        if (hour < 12) msg = "Rise & Shine with Immunity Herbs";
        else if (hour < 18) msg = "Afternoon Energy Boost";
        else msg = "Relax & Unwind with Calming Herbs";

        if (greetingEl) greetingEl.innerHTML = `<i class="far fa-clock"></i> ${msg}`;
    };
    updateTimeGreeting();
    setInterval(updateTimeGreeting, 60000); // Update every minute

    // 2. Navigation Logic (Home vs My Garden)
    window.showSection = (sectionId) => {
        const homeSections = document.getElementById('home-sections');
        const gardenSection = document.getElementById('my-garden');
        const hero = document.getElementById('home');

        if (sectionId === 'home') {
            homeSections.style.display = 'block';
            hero.style.display = 'flex';
            gardenSection.style.display = 'none';
            // Scroll to top or specific section if url hash
        } else if (sectionId === 'my-garden') {
            homeSections.style.display = 'none';
            hero.style.display = 'none';
            gardenSection.style.display = 'block';
            renderMyGarden();
        }
    };

    // 3. Add Plant Logic
    window.openAddModal = () => document.getElementById('add-modal').style.display = 'flex';
    window.closeAddModal = () => document.getElementById('add-modal').style.display = 'none';

    document.getElementById('add-plant-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const newPlant = {
            id: Date.now(),
            name: formData.get('name'),
            botanicalName: formData.get('botanicalName'),
            category: formData.get('category'),
            therapeutic: formData.get('therapeutic'),
            goal: formData.get('therapeutic'), // simple mapping
            image: formData.get('image'),
            description: formData.get('description'),
            partsUsed: "Leaves/Roots", // Default
            methodOfUse: "Generic Decoration", // Default
            caution: "Consult physician before use.", // Default
            ayushSector: "User Contributed"
        };

        allHerbs.push(newPlant);
        saveHerbs();
        render(allHerbs); // Re-render main grid
        alert('Plant added successfully! It is now part of the global garden.');
        e.target.reset();
        closeAddModal();
    });

    // 4. Bookmark Logic
    window.toggleBookmark = (e, id) => {
        e.stopPropagation();
        const index = myGarden.indexOf(id);
        if (index === -1) {
            myGarden.push(id);
            // Visual feedback
            e.target.classList.remove('far');
            e.target.classList.add('fas');
            e.target.style.color = '#e74c3c';
        } else {
            myGarden.splice(index, 1);
            e.target.classList.remove('fas');
            e.target.classList.add('far');
            e.target.style.color = 'var(--primary)';
        }
        saveGarden();
        // If in 'My Garden' view, re-render
        if (document.getElementById('my-garden').style.display === 'block') {
            renderMyGarden();
        }
    };

    window.renderMyGarden = () => {
        const grid = document.getElementById('my-garden-grid');
        const emptyMsg = document.getElementById('empty-garden-msg');

        const savedHerbs = allHerbs.filter(h => myGarden.includes(h.id));

        if (savedHerbs.length === 0) {
            grid.innerHTML = '';
            emptyMsg.style.display = 'block';
        } else {
            emptyMsg.style.display = 'none';
            grid.innerHTML = savedHerbs.map(herb => createCardHTML(herb, true)).join('');
        }
    };

    // (createCardHTML was moved to top)

    // Image Zoom Features
    // 1. AUDIO SYSTEM
    let ambientAudio;
    try {
        ambientAudio = new Audio('https://upload.wikimedia.org/wikipedia/commons/2/20/20090610_0_ambience.ogg');
        ambientAudio.loop = true;
        ambientAudio.volume = 0.3;
    } catch (e) {
        console.warn("Audio initialization failed:", e);
    }

    let voiceOptions = {
        en: null,
        ta: null
    };
    let currentLang = 'en';

    const loadVoices = () => {
        if (!('speechSynthesis' in window)) return;
        const voices = window.speechSynthesis.getVoices();

        // English (Female)
        voiceOptions.en = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Female') || v.name.includes('Zira') || v.name.includes('Samantha'))) ||
            voices.find(v => v.lang.startsWith('en'));

        // Tamil (Female)
        voiceOptions.ta = voices.find(v => v.lang.startsWith('ta') && (v.name.includes('Female') || v.name.includes('Google தமிழ்'))) ||
            voices.find(v => v.lang.startsWith('ta'));

        // Initial selected voice
        selectedVoice = voiceOptions[currentLang];
    };

    if ('speechSynthesis' in window) {
        if (window.speechSynthesis.onvoiceschanged !== undefined) {
            window.speechSynthesis.onvoiceschanged = loadVoices;
        }
        loadVoices();
    }

    window.setLanguage = (lang, id) => {
        currentLang = lang;
        selectedVoice = voiceOptions[lang];

        // Sync global selector
        const globalSelect = document.getElementById('global-lang-select');
        if (globalSelect) globalSelect.value = lang;

        // Update UI Text if modal is open
        const herb = allHerbs.find(h => h.id === id);
        if (herb) {
            const title = document.querySelector('.modal-info-col h2');
            const desc = document.querySelector('.description-section p');
            if (title) title.innerText = lang === 'ta' ? (herb.nameTamil || herb.name) : herb.name;
            if (desc) desc.innerText = lang === 'ta' ? (herb.descriptionTamil || herb.description) : herb.description;
        }

        // Re-render grid to reflect name changes
        updateFilters();

        // Visual feedback for buttons in modal
        document.querySelectorAll('.voice-opt').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.lang === lang) btn.classList.add('active');
        });
    };

    window.changeGlobalLanguage = (lang) => {
        currentLang = lang;
        selectedVoice = voiceOptions[lang];

        // If modal is open, we need to find which herb is being viewed to update it
        // We can get this from the modal-body's current content or a global variable
        // For simplicity, let's just refresh the grid
        updateFilters();

        // If modal is open, we can try to find the active herb id
        // In this app, we don't store it globally yet, but we can check the Listen button's onclick
        const speakBtn = document.querySelector('.speak-btn');
        if (speakBtn) {
            const match = speakBtn.getAttribute('onclick').match(/\d+/);
            if (match) setLanguage(lang, parseInt(match[0]));
        }
    };



    window.speakDescription = (id) => {
        const herb = allHerbs.find(h => h.id === id);
        if (!herb) return;
        const text = currentLang === 'ta' ? (herb.descriptionTamil || herb.description) : herb.description;

        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = 0.9;
            utterance.pitch = 1.0;
            if (selectedVoice) utterance.voice = selectedVoice;

            // UI Feedback
            const btn = document.querySelector('.fa-volume-up');
            let iconElement;
            if (btn) {
                if (btn.tagName === 'I') iconElement = btn;
                else iconElement = btn.parentElement.querySelector('i') || btn;
            }

            if (iconElement) {
                iconElement.className = 'fas fa-volume-up fa-beat';
                iconElement.style.color = 'var(--accent)';
                utterance.onend = () => {
                    if (document.body.contains(iconElement)) {
                        iconElement.className = 'fas fa-volume-up';
                        iconElement.style.color = '';
                    }
                };
            }
            window.speechSynthesis.speak(utterance);
        } else {
            alert('Text-to-speech not supported.');
        }
    };

    // 2. EXACT PROCEDURAL 3D MODELS (The "Proper" Plants)
    const createRealisticPlant = (herb) => {
        const group = new THREE.Group();
        const name = herb.name.toLowerCase();

        // Materials (Reusable)
        const woodMat = new THREE.MeshStandardMaterial({ color: 0x5D4037, roughness: 1.0 });
        const greenMat = new THREE.MeshStandardMaterial({ color: 0x2E7D32, roughness: 0.8, side: THREE.DoubleSide });
        const lightGreenMat = new THREE.MeshStandardMaterial({ color: 0x66BB6A, roughness: 0.6, side: THREE.DoubleSide });
        const flowerPurpleMat = new THREE.MeshStandardMaterial({ color: 0x9C27B0 });
        const fruitGreenMat = new THREE.MeshStandardMaterial({ color: 0xCDDC39 });
        const berryRedMat = new THREE.MeshStandardMaterial({ color: 0xD32F2F });
        const aloeMat = new THREE.MeshStandardMaterial({ color: 0x43A047, roughness: 0.3, metalness: 0.1 });
        const flowerWhiteMat = new THREE.MeshStandardMaterial({ color: 0xFFFFFF });
        const drumstickMat = new THREE.MeshStandardMaterial({ color: 0x33691E });

        // Helper: Create a Tree (Neem, Amla, Arjuna, Moringa)
        const createTree = (foliageType, extraFeature) => {
            // Trunk
            const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.6, 6, 12), woodMat);
            trunk.position.y = 3;
            group.add(trunk);

            // Branches
            for (let i = 0; i < 5; i++) {
                const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.2, 3), woodMat);
                branch.position.y = 3 + i * 0.5;
                branch.rotation.z = Math.PI / 3;
                branch.rotation.y = i * (Math.PI * 2 / 5);
                branch.translateY(1.5);
                group.add(branch);

                // Foliage
                const foliage = new THREE.Mesh(new THREE.DodecahedronGeometry(1.5), greenMat);
                foliage.position.set(0, 1.5, 0); // End of branch
                foliage.scale.set(1, 0.6, 1);
                branch.add(foliage);

                // Extras (Fruits/Drumsticks)
                if (extraFeature === 'amla') {
                    for (let j = 0; j < 5; j++) {
                        const fruit = new THREE.Mesh(new THREE.SphereGeometry(0.2), fruitGreenMat);
                        fruit.position.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5);
                        foliage.add(fruit);
                    }
                } else if (extraFeature === 'moringa') {
                    const drumstick = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2), drumstickMat);
                    drumstick.position.y = -1;
                    drumstick.rotation.z = Math.random();
                    foliage.add(drumstick);
                }
            }
            // Top Canopy
            const top = new THREE.Mesh(new THREE.DodecahedronGeometry(2), greenMat);
            top.position.y = 6;
            group.add(top);
        };

        // Helper: Create Shrub (Tulsi, Ashwagandha, Sarpagandha)
        const createShrub = (hasFlowers, flowerColor, hasBerries) => {
            // Multiple stems
            for (let i = 0; i < 5; i++) {
                const stemHeight = 2 + Math.random();
                const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, stemHeight), woodMat);
                stem.rotation.x = (Math.random() - 0.5) * 0.5;
                stem.rotation.z = (Math.random() - 0.5) * 0.5;
                stem.position.y = stemHeight / 2;
                group.add(stem);

                // Leaves
                const leaves = new THREE.Mesh(new THREE.SphereGeometry(0.6), greenMat);
                leaves.scale.set(1, 0.5, 1);
                leaves.position.y = stemHeight / 2;
                stem.add(leaves);

                if (hasFlowers) {
                    const flower = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.5),
                        flowerColor === 'purple' ? flowerPurpleMat : flowerWhiteMat);
                    flower.position.y = 0.4;
                    leaves.add(flower);
                }
                if (hasBerries) {
                    const berry = new THREE.Mesh(new THREE.SphereGeometry(0.15), berryRedMat);
                    berry.position.set(0.3, 0.1, 0);
                    leaves.add(berry);
                }
            }
        };

        // Helper: Aloe Style
        const createAloe = () => {
            for (let i = 0; i < 12; i++) {
                const blade = new THREE.Mesh(new THREE.ConeGeometry(0.2, 3, 5), aloeMat);
                blade.position.y = 0;
                blade.rotation.x = 0.5 + Math.random() * 0.2;
                blade.rotation.y = i * (Math.PI * 2 / 12);
                blade.translateY(1.5);
                group.add(blade);
            }
        };

        // Helper: Rhizome/Grass (Ginger, Turmeric)
        const createRhizomePlant = () => {
            for (let i = 0; i < 8; i++) {
                const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.2, 4, 0.05), lightGreenMat);
                leaf.position.y = 2;
                leaf.rotation.y = i * (Math.PI * 2 / 8);
                leaf.rotation.x = 0.2;
                group.add(leaf);
            }
        };


        // --- SELECTION LOGIC ---
        if (name.includes('tulsi')) {
            createShrub(true, 'purple', false);
        } else if (name.includes('neem') || name.includes('arjuna')) {
            createTree('dense', null);
        } else if (name.includes('amla')) {
            createTree('sparse', 'amla');
        } else if (name.includes('moringa')) {
            createTree('sparse', 'moringa');
        } else if (name.includes('aloe')) {
            createAloe();
        } else if (name.includes('ashwagandha')) {
            createShrub(false, null, true); // Red berries
        } else if (name.includes('turmeric') || name.includes('ginger')) {
            createRhizomePlant();
        } else if (name.includes('brahmi') || name.includes('shankh')) {
            // Ground creeper
            for (let i = 0; i < 10; i++) {
                const vine = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 4, 20), greenMat);
                vine.rotation.x = Math.PI / 2;
                vine.position.set((Math.random() - 0.5) * 3, 0.1, (Math.random() - 0.5) * 3);
                group.add(vine);
            }
        } else {
            // Default Fallback
            createShrub(true, 'white', false);
        }

        // Add 3D Name Label (Kept for UX)
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.width = 512; canvas.height = 128;
        context.fillStyle = "rgba(0,0,0,0.6)"; context.fillRect(0, 0, 512, 128);
        context.font = "Bold 40px Arial"; context.fillStyle = "#A5D6A7"; context.textAlign = "center";
        context.fillText(herb.name, 256, 80);
        const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(canvas), transparent: true }));
        sprite.position.set(0, 7, 0);
        sprite.scale.set(4, 1, 1);
        group.add(sprite);

        // Hitbox
        const hitbox = new THREE.Mesh(new THREE.BoxGeometry(4, 8, 4), new THREE.MeshBasicMaterial({ visible: false }));
        hitbox.position.y = 4;
        hitbox.userData = { id: herb.id };
        group.add(hitbox);

        // Shadow
        group.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });

        return group;
    };

    // 3. 3D VIRTUAL TOUR LOGIC
    let scene, camera, renderer, controls, tourActive = false, animationId;
    const meshes = [];

    window.start3DTour = () => {
        document.getElementById('virtual-garden-overlay').style.display = 'block';
        document.body.style.overflow = 'hidden';

        // Start Audio
        // Note: Browsers block audio if not triggered by user interaction directly.
        // Since start3DTour is called by button click, it should work.
        ambientAudio.play().catch(e => console.log("Audio autoplay blocked", e));

        if (!scene) initThreeJS();
        tourActive = true;
        animateTour();

        // Welcome Speech
        setTimeout(() => speakDescription("Welcome to the Virtual Herbal Sanctuary. Take a deep breath and explore."), 1000);
    };

    window.close3DTour = () => {
        document.getElementById('virtual-garden-overlay').style.display = 'none';
        document.body.style.overflow = 'auto';
        tourActive = false;
        ambientAudio.pause();
        cancelAnimationFrame(animationId);
        window.speechSynthesis.cancel();
    };

    const initThreeJS = () => {
        const container = document.getElementById('canvas-container');

        // Scene Setup
        scene = new THREE.Scene();
        scene.background = new THREE.Color(0x87CEEB); // Sky
        scene.fog = new THREE.Fog(0x87CEEB, 10, 60);

        // Camera
        camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.set(0, 8, 18);

        // Renderer
        renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        container.appendChild(renderer.domElement);

        // Controls
        controls = new THREE.OrbitControls(camera, renderer.domElement);
        controls.enableDamping = true;
        controls.dampingFactor = 0.05;
        controls.maxPolarAngle = Math.PI / 2 - 0.05;
        controls.minDistance = 5;
        controls.maxDistance = 30;
        controls.autoRotate = true;
        controls.autoRotateSpeed = 0.5;

        // Environment
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        scene.add(ambientLight);

        const sunLight = new THREE.DirectionalLight(0xffffff, 1.2);
        sunLight.position.set(20, 50, 20);
        sunLight.castShadow = true;
        sunLight.shadow.mapSize.width = 2048;
        sunLight.shadow.mapSize.height = 2048;
        scene.add(sunLight);

        // Ground with Texture (Procedural Green Noise or just color)
        const groundGeo = new THREE.PlaneGeometry(200, 200);
        const groundMat = new THREE.MeshStandardMaterial({ color: 0x33691E, roughness: 1 });
        const ground = new THREE.Mesh(groundGeo, groundMat);
        ground.rotation.x = -Math.PI / 2;
        ground.receiveShadow = true;
        scene.add(ground);

        // Place Plants
        const radius = 12;
        allHerbs.forEach((herb, index) => {
            const angle = (index / allHerbs.length) * Math.PI * 2;
            const x = Math.cos(angle) * radius;
            const z = Math.sin(angle) * radius;

            // Pedestal
            const pedGeo = new THREE.CylinderGeometry(1.5, 1.8, 0.5, 32);
            const pedMat = new THREE.MeshStandardMaterial({ color: 0x8D6E63 }); // Stone/Earth color
            const pedestal = new THREE.Mesh(pedGeo, pedMat);
            pedestal.position.set(x, 0.25, z);
            pedestal.receiveShadow = true;
            scene.add(pedestal);

            // Plant Model
            const plantModel = createRealisticPlant(herb);
            plantModel.position.set(x, 0.5, z);

            // Random Variation
            plantModel.rotation.y = Math.random() * Math.PI;
            const scaleVar = 0.8 + Math.random() * 0.4;
            plantModel.scale.set(scaleVar, scaleVar, scaleVar);

            // Add Hitbox
            const hitbox = new THREE.Mesh(
                new THREE.BoxGeometry(4, 8, 4),
                new THREE.MeshBasicMaterial({ visible: false })
            );
            hitbox.position.set(0, 4, 0); // Local to plant
            hitbox.userData = { id: herb.id };
            plantModel.add(hitbox);
            meshes.push(hitbox);

            scene.add(plantModel);
        });

        // Click Handler
        const raycaster = new THREE.Raycaster();
        const mouse = new THREE.Vector2();

        // Hover Handler (Visual Feedback)
        let hoveredObject = null;

        window.addEventListener('mousemove', (e) => {
            if (!tourActive) return;

            // 1. Raycast
            mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
            mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
            raycaster.setFromCamera(mouse, camera);
            const intersects = raycaster.intersectObjects(meshes);

            // 2. Handle Intersections
            if (intersects.length > 0) {
                document.body.style.cursor = 'pointer';
                const hitObject = intersects[0].object;

                if (hoveredObject !== hitObject) {
                    hoveredObject = hitObject;
                    controls.autoRotate = false;
                }
            } else {
                document.body.style.cursor = 'default';
                if (hoveredObject) {
                    controls.autoRotate = true;
                    hoveredObject = null;
                }
            }
        });

        window.addEventListener('mousedown', (e) => {
            if (!tourActive) return;
            mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
            mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
            raycaster.setFromCamera(mouse, camera);
            const intersects = raycaster.intersectObjects(meshes); // Intersect hitboxes
            if (intersects.length > 0) {
                controls.autoRotate = false;
                const id = intersects[0].object.userData.id;
                const herb = allHerbs.find(h => h.id === id);
                if (herb) speakDescription(herb.name);
                setTimeout(() => openDetails(id), 1000);
            }
        });

        window.addEventListener('resize', () => {
            if (camera && renderer) {
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
            }
        });
    };

    const animateTour = () => {
        if (!tourActive) return;
        animationId = requestAnimationFrame(animateTour);
        controls.update(); // Damping & AutoRotate
        renderer.render(scene, camera);
    };

});

// PWA Service Worker Registration & Install Logic
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then(reg => {
                if (reg.installing) console.log('Service Worker installing');
                else if (reg.waiting) console.log('Service Worker installed');
                else if (reg.active) console.log('Service Worker active');
            })
            .catch(err => console.log('Service Worker Registration Failed: ', err));
    });
}

let deferredPrompt;
const installBtn = document.getElementById('install-btn');

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (installBtn) {
        installBtn.style.display = 'block';
        installBtn.textContent = 'Install App';
    }
});

if (installBtn) {
    installBtn.addEventListener('click', () => {
        if (deferredPrompt) {
            deferredPrompt.prompt();
            deferredPrompt.userChoice.then((choiceResult) => {
                deferredPrompt = null;
                if (choiceResult.outcome === 'accepted') installBtn.style.display = 'none';
            });
        } else {
            alert("To install this app:\n\n1. Search for 'Install' in your browser's menu.\n2. Note: This requires HTTPS or a local server.");
        }
    });

    // Show button if not already installed (delayed check)
    setTimeout(() => {
        const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
        if (!isStandalone && installBtn.style.display === 'none') {
            installBtn.style.display = 'block';
        }
    }, 3000);
}
