// Database management using IndexedDB with fallback to localStorage
const DB_NAME = 'GreekPhysiqueDB';
const DB_VERSION = 2;
const STORE_LOGS = 'workout_logs';
const STORE_MEASUREMENTS = 'measurements';
const STORE_FOODS = 'food_catalog';
const STORE_MEAL_LOGS = 'meal_logs';

// Pre-seeded South Indian & Fitness Food Database
// Macros are per `unitSize` (e.g. 1 pc, 100g, 1 cup, 1 scoop)
const DEFAULT_SOUTH_INDIAN_FOODS = [
    // --- PROTEINS ---
    { id: 'whole_egg', name: 'Whole Egg (Boiled / Omelette)', category: 'protein', unitLabel: 'egg', unitGrams: 50, kcal: 70, protein: 6.0, carbs: 0.5, fat: 5.0, tier: 'green', note: 'Complete protein + choline.' },
    { id: 'egg_white', name: 'Egg White', category: 'protein', unitLabel: 'white', unitGrams: 33, kcal: 17, protein: 3.6, carbs: 0.2, fat: 0.0, tier: 'green', note: 'Pure lean albumin protein, zero fat.' },
    { id: 'soya_chunks', name: 'Soya Chunks (Meal Maker, Dry)', category: 'protein', unitLabel: '10g dry', unitGrams: 10, kcal: 34, protein: 5.2, carbs: 3.0, fat: 0.1, tier: 'green', note: 'Always boil 5-7 min & squeeze water first.' },
    { id: 'low_fat_paneer', name: 'Low-Fat Paneer', category: 'protein', unitLabel: '50g', unitGrams: 50, kcal: 110, protein: 9.0, carbs: 2.0, fat: 7.0, tier: 'green', note: 'Great slow-digesting casein for dinner.' },
    { id: 'regular_paneer', name: 'Regular Full-Fat Paneer', category: 'protein', unitLabel: '50g', unitGrams: 50, kcal: 145, protein: 9.0, carbs: 1.5, fat: 11.5, tier: 'amber', note: 'Higher saturated fat; watch daily fat budget.' },
    { id: 'whey_isolate', name: 'Whey / Plant Protein Isolate', category: 'protein', unitLabel: 'scoop (30g)', unitGrams: 30, kcal: 120, protein: 25.0, carbs: 2.0, fat: 1.5, tier: 'green', note: 'Fastest leucine spike for muscle synthesis.' },
    { id: 'curd_dahi', name: 'Curd / Dahi (Home-Set)', category: 'protein', unitLabel: '100g', unitGrams: 100, kcal: 60, protein: 5.3, carbs: 4.7, fat: 2.3, tier: 'green', note: 'Probiotic gut health + calcium.' },
    { id: 'greek_yogurt', name: 'Greek Yogurt / Hung Curd', category: 'protein', unitLabel: '100g', unitGrams: 100, kcal: 75, protein: 10.0, carbs: 4.0, fat: 2.0, tier: 'green', note: 'Double the protein of regular curd.' },
    { id: 'chana_dry', name: 'Chana / Chickpeas (Kala or Kabuli)', category: 'protein', unitLabel: '50g dry', unitGrams: 50, kcal: 180, protein: 10.0, carbs: 30.0, fat: 3.0, tier: 'green', note: 'High fiber + magnesium + plant protein.' },
    { id: 'roasted_chana', name: 'Roasted Chana (Uppu Kadalai)', category: 'protein', unitLabel: '30g', unitGrams: 30, kcal: 110, protein: 6.0, carbs: 18.0, fat: 1.5, tier: 'green', note: 'Crunchy high-fiber snack.' },
    { id: 'yellow_dal', name: 'Yellow Dal / Toor Dal (Cooked)', category: 'protein', unitLabel: 'bowl (150g)', unitGrams: 150, kcal: 120, protein: 7.0, carbs: 18.0, fat: 2.0, tier: 'green', note: 'Classic South Indian staple.' },
    { id: 'moong_sprouts', name: 'Green Moong Sprouts (Pasi Payaru)', category: 'protein', unitLabel: '50g', unitGrams: 50, kcal: 55, protein: 4.5, carbs: 9.0, fat: 0.3, tier: 'green', note: 'Rich in B-vitamins & folate.' },
    { id: 'tofu', name: 'Extra-Firm Tofu (Soya Paneer)', category: 'protein', unitLabel: '100g', unitGrams: 100, kcal: 120, protein: 12.0, carbs: 2.5, fat: 6.0, tier: 'green', note: 'Lower fat alternative to regular paneer.' },

    // --- SOUTH INDIAN TIFFINS ---
    { id: 'idli', name: 'Idli (Steamed)', category: 'tiffin', unitLabel: 'idli', unitGrams: 45, kcal: 58, protein: 2.0, carbs: 12.0, fat: 0.4, tier: 'green', note: 'Light, fermented, zero-oil breakfast.' },
    { id: 'plain_dosa', name: 'Plain Dosa (Minimal Oil)', category: 'tiffin', unitLabel: 'dosa', unitGrams: 80, kcal: 135, protein: 3.5, carbs: 24.0, fat: 2.5, tier: 'green', note: 'Use 1/2 tsp oil or non-stick pan.' },
    { id: 'masala_dosa', name: 'Masala Dosa (Hotel Style)', category: 'tiffin', unitLabel: 'dosa', unitGrams: 180, kcal: 380, protein: 6.5, carbs: 52.0, fat: 16.0, tier: 'amber', note: 'High oil/potato carbs; eat rarely.' },
    { id: 'pesarattu', name: 'Pesarattu (Green Moong Dosa)', category: 'tiffin', unitLabel: 'dosa', unitGrams: 90, kcal: 145, protein: 7.5, carbs: 22.0, fat: 2.5, tier: 'green', note: 'Best high-protein South Indian dosa!' },
    { id: 'uthapam', name: 'Onion Uthapam', category: 'tiffin', unitLabel: 'uthapam', unitGrams: 110, kcal: 190, protein: 4.5, carbs: 32.0, fat: 4.5, tier: 'green', note: 'Thick fermented pancake; pair with eggs.' },
    { id: 'upma', name: 'Rava / Semolina Upma', category: 'tiffin', unitLabel: 'cup (150g)', unitGrams: 150, kcal: 230, protein: 5.0, carbs: 38.0, fat: 6.5, tier: 'green', note: 'Moderate carb breakfast; add veggies/eggs.' },
    { id: 'pongal', name: 'Ven Pongal (Ghee Pongal)', category: 'tiffin', unitLabel: 'cup (150g)', unitGrams: 150, kcal: 310, protein: 6.5, carbs: 42.0, fat: 12.5, tier: 'amber', note: 'Dense in ghee; limit portion.' },
    { id: 'medu_vada', name: 'Medu Vada (Garee)', category: 'tiffin', unitLabel: 'vada', unitGrams: 55, kcal: 165, protein: 4.0, carbs: 16.0, fat: 9.5, tier: 'amber', note: 'Deep-fried; eat rarely.' },
    { id: 'puri', name: 'Puri / Poori', category: 'tiffin', unitLabel: 'puri', unitGrams: 40, kcal: 125, protein: 2.2, carbs: 14.0, fat: 7.0, tier: 'amber', note: 'Absorbs oil like a sponge; rare treat only.' },
    { id: 'punugulu', name: 'Punugulu (Street Fried)', category: 'snack', unitLabel: '5 pcs', unitGrams: 75, kcal: 210, protein: 2.5, carbs: 24.0, fat: 11.5, tier: 'red', note: 'Red Zone: Reheated palm oil & low protein.' },

    // --- RICE & BREADS ---
    { id: 'cooked_rice', name: 'Cooked White / Matta Rice', category: 'carbs', unitLabel: '100g cooked', unitGrams: 100, kcal: 130, protein: 2.7, carbs: 28.5, fat: 0.3, tier: 'green', note: '150g = 1 standard cup (195 kcal).' },
    { id: 'chapathi', name: 'Whole Wheat Chapathi / Phulka (Dry)', category: 'carbs', unitLabel: 'chapathi', unitGrams: 35, kcal: 80, protein: 3.0, carbs: 16.0, fat: 0.7, tier: 'green', note: 'Keep free of brushed oil or ghee.' },
    { id: 'ragi_roti', name: 'Ragi (Finger Millet) Roti', category: 'carbs', unitLabel: 'roti', unitGrams: 40, kcal: 105, protein: 2.8, carbs: 21.0, fat: 1.0, tier: 'green', note: 'Rich in natural calcium & fiber.' },
    { id: 'parotta', name: 'Malabar / Hotel Parotta', category: 'carbs', unitLabel: 'parotta', unitGrams: 90, kcal: 275, protein: 5.0, carbs: 38.0, fat: 11.5, tier: 'amber', note: 'Refined maida + heavy oil/dalda.' },
    { id: 'curd_rice', name: 'Curd Rice (Thayir Sadam)', category: 'carbs', unitLabel: '100g', unitGrams: 100, kcal: 125, protein: 3.5, carbs: 19.0, fat: 3.5, tier: 'green', note: 'Avoid combining with chapathis at night.' },
    { id: 'sweet_potato', name: 'Sweet Potato (Boiled / Shakarkandi)', category: 'carbs', unitLabel: '100g', unitGrams: 100, kcal: 86, protein: 1.6, carbs: 20.0, fat: 0.1, tier: 'green', note: 'Low-GI clean carbs + potassium.' },

    // --- CURRIES, PORIYALS, CHUTNEYS, FATS & DRINKS ---
    { id: 'egg_curry', name: 'South Indian Egg Curry (Muttai Kuzhambu, 1 Egg + Gravy)', category: 'sides', unitLabel: 'bowl (150g)', unitGrams: 150, kcal: 145, protein: 8.0, carbs: 6.0, fat: 9.5, tier: 'green', note: 'Great lunch curry with 150g rice.' },
    { id: 'paneer_curry', name: 'Homemade Kadai / Paneer Curry (Low Oil)', category: 'sides', unitLabel: 'bowl (150g)', unitGrams: 150, kcal: 215, protein: 14.0, carbs: 7.0, fat: 14.5, tier: 'green', note: 'High-protein dinner curry for chapathis.' },
    { id: 'soya_curry', name: 'Soya Chunks Curry (Meal Maker Gravy)', category: 'sides', unitLabel: 'bowl (150g)', unitGrams: 150, kcal: 165, protein: 18.0, carbs: 13.0, fat: 4.0, tier: 'green', note: 'Ultra-lean protein curry; great with rice or chapathi.' },
    { id: 'chana_masala', name: 'Chana Masala (Chickpea Curry)', category: 'sides', unitLabel: 'bowl (150g)', unitGrams: 150, kcal: 185, protein: 8.5, carbs: 26.0, fat: 5.0, tier: 'green', note: 'Fiber-rich curry; pairs well with chapathis.' },
    { id: 'mix_veg_kurma', name: 'Mixed Veg Kurma (Coconut/Cashew Gravy)', category: 'sides', unitLabel: 'bowl (150g)', unitGrams: 150, kcal: 210, protein: 4.5, carbs: 16.0, fat: 14.0, tier: 'amber', note: 'Higher fat from coconut/cashew; watch daily fat budget.' },
    { id: 'potato_poriyal', name: 'Potato Curry / Aloo Fry (Urulaikizhangu)', category: 'sides', unitLabel: 'bowl (100g)', unitGrams: 100, kcal: 140, protein: 2.2, carbs: 21.0, fat: 5.5, tier: 'green', note: 'Carbs + potassium; keep oil minimal.' },
    { id: 'brinjal_curry', name: 'Brinjal / Gutti Vankaya Curry', category: 'sides', unitLabel: 'bowl (150g)', unitGrams: 150, kcal: 155, protein: 2.5, carbs: 12.0, fat: 11.0, tier: 'amber', note: 'Moderate fat from peanut/sesame masala.' },
    { id: 'bhindi_fry', name: 'Ladies Finger / Vendakkai Poriyal', category: 'sides', unitLabel: 'bowl (100g)', unitGrams: 100, kcal: 95, protein: 2.2, carbs: 9.0, fat: 5.5, tier: 'green', note: 'Light veggie side for rice & sambar.' },
    { id: 'cabbage_poriyal', name: 'Cabbage / Carrot Poriyal (Minimal Oil)', category: 'sides', unitLabel: 'bowl (100g)', unitGrams: 100, kcal: 65, protein: 2.0, carbs: 8.5, fat: 2.5, tier: 'green', note: 'High volume, low calorie fiber side.' },
    { id: 'paneer_butter_masala', name: 'Restaurant Paneer Butter Masala', category: 'sides', unitLabel: 'bowl (200g)', unitGrams: 200, kcal: 420, protein: 14.0, carbs: 18.0, fat: 32.0, tier: 'amber', note: 'Heavy butter/cream; eat rarely as a refeed.' },
    { id: 'sambar', name: 'Sambar (Mixed Veg & Dal)', category: 'sides', unitLabel: 'bowl (150g)', unitGrams: 150, kcal: 75, protein: 3.0, carbs: 12.0, fat: 1.5, tier: 'green', note: 'Great volume & flavor for lunch.' },
    { id: 'rasam', name: 'Rasam', category: 'sides', unitLabel: 'bowl (150ml)', unitGrams: 150, kcal: 35, protein: 1.0, carbs: 6.0, fat: 0.8, tier: 'green', note: 'Ultra-low calorie digestive broth.' },
    { id: 'tomato_chutney', name: 'Tomato / Pudina / Allam Chutney', category: 'sides', unitLabel: 'tbsp (15g)', unitGrams: 15, kcal: 18, protein: 0.4, carbs: 2.5, fat: 0.7, tier: 'green', note: 'Best low-calorie chutney swap.' },
    { id: 'coconut_chutney', name: 'Coconut Chutney', category: 'sides', unitLabel: 'tbsp (15g)', unitGrams: 15, kcal: 55, protein: 0.8, carbs: 2.0, fat: 5.0, tier: 'amber', note: 'Dense in saturated fat; limit to 1 tbsp.' },
    { id: 'groundnut_chutney', name: 'Groundnut / Peanut Chutney (Palli Chutney)', category: 'sides', unitLabel: 'tbsp (20g)', unitGrams: 20, kcal: 65, protein: 2.5, carbs: 2.5, fat: 5.2, tier: 'amber', note: 'Healthy peanut fats + tadka oil; limit to 1-2 tbsp.' },

    // --- RAW FRUITS, RAW VEG & DRIED FRUITS ---
    { id: 'raw_carrot', name: 'Raw Carrot (Gajar)', category: 'fruits', unitLabel: 'medium (80g)', unitGrams: 80, kcal: 33, protein: 0.7, carbs: 7.7, fat: 0.2, tier: 'green', note: 'Rich in Vitamin A (beta-carotene) & high-satiety crunch.' },
    { id: 'raw_cucumber', name: 'Raw Cucumber (Kheera / Dosakai)', category: 'fruits', unitLabel: 'medium (150g)', unitGrams: 150, kcal: 23, protein: 1.0, carbs: 5.5, fat: 0.2, tier: 'green', note: 'Ultra-low calorie hydration & volume for fat loss.' },
    { id: 'banana', name: 'Banana (Yellaki / Robusta)', category: 'fruits', unitLabel: 'medium (118g)', unitGrams: 118, kcal: 105, protein: 1.3, carbs: 27.0, fat: 0.4, tier: 'green', note: 'Great pre-workout potassium (422mg) & fast energy.' },
    { id: 'apple', name: 'Apple (Fresh)', category: 'fruits', unitLabel: 'medium (180g)', unitGrams: 180, kcal: 95, protein: 0.5, carbs: 25.0, fat: 0.3, tier: 'green', note: 'High pectin fiber keeps hunger away while cutting.' },
    { id: 'guava', name: 'Guava (Amrood / Koyyapazham)', category: 'fruits', unitLabel: 'medium (100g)', unitGrams: 100, kcal: 68, protein: 2.6, carbs: 14.3, fat: 1.0, tier: 'green', note: '228mg Vitamin C + high fiber for low calories.' },
    { id: 'papaya', name: 'Papaya (Diced)', category: 'fruits', unitLabel: 'cup (145g)', unitGrams: 145, kcal: 62, protein: 0.7, carbs: 15.7, fat: 0.4, tier: 'green', note: 'Papain enzyme aids protein digestion.' },
    { id: 'pomegranate', name: 'Pomegranate (Anar / Mathulai)', category: 'fruits', unitLabel: '100g seeds', unitGrams: 100, kcal: 83, protein: 1.7, carbs: 18.7, fat: 1.2, tier: 'green', note: 'Antioxidants boost nitric oxide & gym pumps.' },
    { id: 'watermelon', name: 'Watermelon (Diced)', category: 'fruits', unitLabel: 'cup (150g)', unitGrams: 150, kcal: 46, protein: 0.9, carbs: 11.5, fat: 0.2, tier: 'green', note: 'Natural L-citrulline for vascularity & hydration.' },
    { id: 'amla', name: 'Amla (Indian Gooseberry)', category: 'fruits', unitLabel: 'fruit (30g)', unitGrams: 30, kcal: 13, protein: 0.3, carbs: 3.0, fat: 0.1, tier: 'green', note: '180mg Vitamin C; boosts plant iron absorption.' },
    { id: 'dates', name: 'Dates (Khajoor)', category: 'fruits', unitLabel: '2 dates (16g)', unitGrams: 16, kcal: 45, protein: 0.4, carbs: 12.0, fat: 0.0, tier: 'green', note: 'Quick pre-workout carbs + natural minerals.' },
    { id: 'black_raisins', name: 'Black Raisins (Kali Kismis, Soaked)', category: 'fruits', unitLabel: '20g (1 tbsp)', unitGrams: 20, kcal: 60, protein: 0.6, carbs: 15.8, fat: 0.1, tier: 'green', note: 'Organic iron + potassium; soak overnight.' },
    { id: 'dried_figs', name: 'Dried Figs (Anjeer)', category: 'fruits', unitLabel: '2 figs (30g)', unitGrams: 30, kcal: 75, protein: 1.0, carbs: 19.0, fat: 0.3, tier: 'green', note: 'High calcium & fiber dried fruit.' },
    { id: 'walnuts', name: 'Walnuts (Akhrot)', category: 'fats', unitLabel: '4 halves (15g)', unitGrams: 15, kcal: 98, protein: 2.3, carbs: 2.0, fat: 9.8, tier: 'green', note: 'Rich in plant ALA Omega-3s & brain support.' },
    { id: 'cashews', name: 'Cashews (Kaju)', category: 'fats', unitLabel: '10 cashews (15g)', unitGrams: 15, kcal: 83, protein: 2.7, carbs: 4.5, fat: 6.6, tier: 'amber', note: 'Calorie-dense; stick to 8-10 pcs max.' },
    { id: 'cooking_oil', name: 'Cooking Oil / Ghee', category: 'fats', unitLabel: 'tsp (5g)', unitGrams: 5, kcal: 45, protein: 0.0, carbs: 0.0, fat: 5.0, tier: 'green', note: 'Measure strictly; max 1.5 tsp/day.' },
    { id: 'peanuts', name: 'Roasted Peanuts (Groundnuts)', category: 'fats', unitLabel: '15g', unitGrams: 15, kcal: 85, protein: 3.8, carbs: 2.5, fat: 7.2, tier: 'green', note: 'Healthy MUFAs + niacin.' },
    { id: 'almonds', name: 'Almonds (Badam)', category: 'fats', unitLabel: '5 almonds', unitGrams: 6, kcal: 35, protein: 1.3, carbs: 1.2, fat: 3.0, tier: 'green', note: 'Vitamin E + healthy fats.' },
    { id: 'coconut_water', name: 'Tender Coconut Water (Elaneer)', category: 'drinks', unitLabel: 'glass (250ml)', unitGrams: 250, kcal: 45, protein: 0.5, carbs: 10.0, fat: 0.2, tier: 'green', note: '600mg potassium natural electrolyte.' },
    { id: 'black_coffee', name: 'Black Coffee / Zero-Sugar Tea', category: 'drinks', unitLabel: 'cup', unitGrams: 150, kcal: 5, protein: 0.0, carbs: 1.0, fat: 0.0, tier: 'green', note: 'Pre-workout fat oxidation booster.' },

    // --- RED ZONE ITEMS (To trigger smart warnings) ---
    { id: 'sugary_coffee', name: 'Filter Coffee / Chai (With Sugar)', category: 'drinks', unitLabel: 'cup', unitGrams: 150, kcal: 95, protein: 2.5, carbs: 14.0, fat: 3.0, tier: 'red', note: 'Liquid sugar spikes insulin; use stevia/black.' },
    { id: 'egg_puff', name: 'Bakery Egg Puff / Veg Puff', category: 'snack', unitLabel: 'puff', unitGrams: 85, kcal: 320, protein: 7.0, carbs: 28.0, fat: 20.0, tier: 'red', note: 'Red Zone: Laminated with Dalda trans fats.' },
    { id: 'mirchi_bajji', name: 'Mirchi Bajji / Aloo Bonda', category: 'snack', unitLabel: 'piece', unitGrams: 70, kcal: 190, protein: 2.5, carbs: 18.0, fat: 12.0, tier: 'red', note: 'Red Zone: Deep-fried in oxidized palm oil.' },
    { id: 'mixture_namkeen', name: 'Mixture / Murukku / Chips', category: 'snack', unitLabel: '50g', unitGrams: 50, kcal: 275, protein: 4.0, carbs: 26.0, fat: 17.0, tier: 'red', note: 'Red Zone: Hyper-palatable calorie bomb.' },
    { id: 'restaurant_biryani', name: 'Restaurant Egg / Veg Biryani', category: 'carbs', unitLabel: 'plate (400g)', unitGrams: 400, kcal: 880, protein: 22.0, carbs: 105.0, fat: 40.0, tier: 'amber', note: 'Massive oil load; reserve for bi-weekly refeed.' }
];

class PhysiqueDB {
    constructor() {
        this.db = null;
        this.ready = this.init();
    }

    async init() {
        return new Promise((resolve) => {
            const request = indexedDB.open(DB_NAME, DB_VERSION);

            request.onerror = (event) => {
                console.warn('IndexedDB failed, using localStorage fallback', event);
                this.fallback = true;
                this._seedLocalStorageFoods();
                resolve(true);
            };

            request.onsuccess = async (event) => {
                this.db = event.target.result;
                await this._ensureFoodsSeeded();
                resolve(true);
            };

            request.onupgradeneeded = (event) => {
                const db = event.target.result;

                if (!db.objectStoreNames.contains(STORE_LOGS)) {
                    const logStore = db.createObjectStore(STORE_LOGS, { keyPath: 'id', autoIncrement: true });
                    logStore.createIndex('exerciseId', 'exerciseId', { unique: false });
                    logStore.createIndex('date', 'date', { unique: false });
                    logStore.createIndex('dayKey', 'dayKey', { unique: false });
                }

                if (!db.objectStoreNames.contains(STORE_MEASUREMENTS)) {
                    const measureStore = db.createObjectStore(STORE_MEASUREMENTS, { keyPath: 'id', autoIncrement: true });
                    measureStore.createIndex('date', 'date', { unique: false });
                }

                if (!db.objectStoreNames.contains(STORE_FOODS)) {
                    const foodStore = db.createObjectStore(STORE_FOODS, { keyPath: 'id' });
                    foodStore.createIndex('category', 'category', { unique: false });
                }

                if (!db.objectStoreNames.contains(STORE_MEAL_LOGS)) {
                    const mealStore = db.createObjectStore(STORE_MEAL_LOGS, { keyPath: 'id', autoIncrement: true });
                    mealStore.createIndex('date', 'date', { unique: false });
                    mealStore.createIndex('mealType', 'mealType', { unique: false });
                }
            };
        });
    }

    _seedLocalStorageFoods() {
        const existing = JSON.parse(localStorage.getItem('greek_food_catalog') || '[]');
        const existingIds = new Set(existing.map(f => f.id));
        const missing = DEFAULT_SOUTH_INDIAN_FOODS.filter(f => !existingIds.has(f.id));
        if (missing.length > 0) {
            localStorage.setItem('greek_food_catalog', JSON.stringify([...existing, ...missing]));
        }
    }

    async _ensureFoodsSeeded() {
        if (this.fallback || !this.db) return;
        const foods = await this.getAllFoods();
        const existingIds = new Set(foods.map(f => f.id));
        const missing = DEFAULT_SOUTH_INDIAN_FOODS.filter(f => !existingIds.has(f.id));
        if (missing.length > 0) {
            const tx = this.db.transaction([STORE_FOODS], 'readwrite');
            const store = tx.objectStore(STORE_FOODS);
            missing.forEach(f => store.put(f));
            await new Promise(res => { tx.oncomplete = res; tx.onerror = res; });
        }
    }

    // --- WORKOUT LOGS ---
    async addLog(logData) {
        await this.ready;
        logData.timestamp = logData.timestamp || Date.now();
        logData.date = logData.date || new Date().toISOString().split('T')[0];

        if (this.fallback || !this.db) {
            const logs = JSON.parse(localStorage.getItem('greek_logs') || '[]');
            logData.id = Date.now() + Math.random();
            logs.unshift(logData);
            localStorage.setItem('greek_logs', JSON.stringify(logs));
            return logData;
        }

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([STORE_LOGS], 'readwrite');
            const store = transaction.objectStore(STORE_LOGS);
            const request = store.add(logData);
            request.onsuccess = () => { logData.id = request.result; resolve(logData); };
            request.onerror = () => reject(request.error);
        });
    }

    async getLogsByExercise(exerciseId) {
        await this.ready;
        if (this.fallback || !this.db) {
            const logs = JSON.parse(localStorage.getItem('greek_logs') || '[]');
            return logs.filter(l => l.exerciseId === exerciseId);
        }

        return new Promise((resolve) => {
            const transaction = this.db.transaction([STORE_LOGS], 'readonly');
            const store = transaction.objectStore(STORE_LOGS);
            const index = store.index('exerciseId');
            const request = index.getAll(exerciseId);
            request.onsuccess = () => resolve((request.result || []).sort((a, b) => b.timestamp - a.timestamp));
            request.onerror = () => resolve([]);
        });
    }

    async getAllLogs() {
        await this.ready;
        if (this.fallback || !this.db) {
            return JSON.parse(localStorage.getItem('greek_logs') || '[]');
        }
        return new Promise((resolve) => {
            const transaction = this.db.transaction([STORE_LOGS], 'readonly');
            const store = transaction.objectStore(STORE_LOGS);
            const request = store.getAll();
            request.onsuccess = () => resolve((request.result || []).sort((a, b) => b.timestamp - a.timestamp));
            request.onerror = () => resolve([]);
        });
    }

    async deleteLog(id) {
        await this.ready;
        if (this.fallback || !this.db) {
            let logs = JSON.parse(localStorage.getItem('greek_logs') || '[]');
            logs = logs.filter(l => l.id !== id);
            localStorage.setItem('greek_logs', JSON.stringify(logs));
            return true;
        }
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([STORE_LOGS], 'readwrite');
            const store = transaction.objectStore(STORE_LOGS);
            const request = store.delete(id);
            request.onsuccess = () => resolve(true);
            request.onerror = () => reject(request.error);
        });
    }

    async clearAllLogs() {
        await this.ready;
        if (this.fallback || !this.db) {
            localStorage.removeItem('greek_logs');
            return true;
        }
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([STORE_LOGS], 'readwrite');
            const store = transaction.objectStore(STORE_LOGS);
            const request = store.clear();
            request.onsuccess = () => resolve(true);
            request.onerror = () => reject(request.error);
        });
    }

    // --- FOOD CATALOG ---
    async getAllFoods() {
        if (this.fallback || !this.db) {
            return JSON.parse(localStorage.getItem('greek_food_catalog') || JSON.stringify(DEFAULT_SOUTH_INDIAN_FOODS));
        }
        return new Promise((resolve) => {
            const tx = this.db.transaction([STORE_FOODS], 'readonly');
            const store = tx.objectStore(STORE_FOODS);
            const req = store.getAll();
            req.onsuccess = () => resolve(req.result || []);
            req.onerror = () => resolve(DEFAULT_SOUTH_INDIAN_FOODS);
        });
    }

    async addCustomFood(food) {
        await this.ready;
        food.id = food.id || ('custom_' + Date.now());
        food.tier = food.tier || 'green';
        if (this.fallback || !this.db) {
            const foods = await this.getAllFoods();
            foods.push(food);
            localStorage.setItem('greek_food_catalog', JSON.stringify(foods));
            return food;
        }
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction([STORE_FOODS], 'readwrite');
            const store = tx.objectStore(STORE_FOODS);
            const req = store.put(food);
            req.onsuccess = () => resolve(food);
            req.onerror = () => reject(req.error);
        });
    }

    // --- MEAL LOGS (Per-Meal Dynamic Diet Entries) ---
    async addMealItem(entry) {
        await this.ready;
        entry.timestamp = entry.timestamp || Date.now();
        entry.date = entry.date || new Date().toISOString().split('T')[0];

        if (this.fallback || !this.db) {
            const meals = JSON.parse(localStorage.getItem('greek_meal_logs') || '[]');
            entry.id = Date.now() + Math.random();
            meals.push(entry);
            localStorage.setItem('greek_meal_logs', JSON.stringify(meals));
            return entry;
        }
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction([STORE_MEAL_LOGS], 'readwrite');
            const store = tx.objectStore(STORE_MEAL_LOGS);
            const req = store.add(entry);
            req.onsuccess = () => { entry.id = req.result; resolve(entry); };
            req.onerror = () => reject(req.error);
        });
    }

    async getMealItemsByDate(date) {
        await this.ready;
        const targetDate = date || new Date().toISOString().split('T')[0];
        if (this.fallback || !this.db) {
            const meals = JSON.parse(localStorage.getItem('greek_meal_logs') || '[]');
            return meals.filter(m => m.date === targetDate);
        }
        return new Promise((resolve) => {
            const tx = this.db.transaction([STORE_MEAL_LOGS], 'readonly');
            const store = tx.objectStore(STORE_MEAL_LOGS);
            const index = store.index('date');
            const req = index.getAll(targetDate);
            req.onsuccess = () => resolve((req.result || []).sort((a, b) => a.timestamp - b.timestamp));
            req.onerror = () => resolve([]);
        });
    }

    async deleteMealItem(id) {
        await this.ready;
        if (this.fallback || !this.db) {
            let meals = JSON.parse(localStorage.getItem('greek_meal_logs') || '[]');
            meals = meals.filter(m => m.id !== id);
            localStorage.setItem('greek_meal_logs', JSON.stringify(meals));
            return true;
        }
        return new Promise((resolve, reject) => {
            const tx = this.db.transaction([STORE_MEAL_LOGS], 'readwrite');
            const store = tx.objectStore(STORE_MEAL_LOGS);
            const req = store.delete(id);
            req.onsuccess = () => resolve(true);
            req.onerror = () => reject(req.error);
        });
    }

    async clearMealItemsByDate(date) {
        await this.ready;
        const targetDate = date || new Date().toISOString().split('T')[0];
        const items = await this.getMealItemsByDate(targetDate);
        for (const it of items) {
            await this.deleteMealItem(it.id);
        }
        return true;
    }

    async exportData() {
        const logs = await this.getAllLogs();
        const mealLogs = await this.getMealItemsByDate();
        return JSON.stringify({ logs, mealLogs, exportedAt: new Date().toISOString() }, null, 2);
    }

    async importData(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            if (Array.isArray(data.logs)) {
                for (const log of data.logs) {
                    delete log.id;
                    await this.addLog(log);
                }
            }
            if (Array.isArray(data.mealLogs)) {
                for (const m of data.mealLogs) {
                    delete m.id;
                    await this.addMealItem(m);
                }
            }
            return true;
        } catch (e) {
            console.error('Import failed', e);
            return false;
        }
    }
}

window.db = new PhysiqueDB();
