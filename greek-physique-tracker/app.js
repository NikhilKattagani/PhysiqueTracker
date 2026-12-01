// Greek God Physique & Routine Tracker - Application Logic

const EXERCISES_DATA = [
    // DAY 1 (MONDAY)
    {
        id: 'deficit_pushup',
        day: 'monday',
        dayTitle: 'Upper Body A',
        name: 'Deficit / Feet-Elevated Push-Ups',
        muscle: 'Upper Chest (Clavicular Head)',
        category: 'chest',
        equipment: 'Dumbbells + Chair/Bench',
        sets: 3,
        reps: '10–15 reps',
        tempo: '3-0-1 (3s down, deep stretch, explosive push)',
        cue: 'Hands on dumbbells, feet on chair. Lower chest deep below dumbbell level for massive upper-chest stretch.',
        image: 'images/incline_pushup_press.png',
        fallbackIcon: 'flame',
        keyMovement: true
    },
    {
        id: 'floor_press',
        day: 'monday',
        dayTitle: 'Upper Body A',
        name: 'Dumbbell Floor Press (or Incline)',
        muscle: 'Chest & Triceps',
        category: 'chest',
        equipment: 'Fixed Dumbbells',
        sets: 3,
        reps: '12–20 reps (or 1.5 reps)',
        tempo: '3-1-1 (3s down, 1s dead-stop on floor, press)',
        cue: 'Elbows at 45 degrees. Pause gently on floor to eliminate stretch-reflex momentum before pressing.',
        image: 'images/floor_press.png',
        fallbackIcon: 'shield'
    },
    {
        id: 'single_arm_row',
        day: 'monday',
        dayTitle: 'Upper Body A',
        name: 'Single-Arm Dumbbell Row',
        muscle: 'Lats (V-Taper Width) & Mid-Back',
        category: 'back',
        equipment: 'Fixed Dumbbell + Chair',
        sets: 3,
        reps: '12–15 reps / arm',
        tempo: '3-1-1 (Pull to hip, 1s squeeze, 3s descent)',
        cue: 'Hand on chair. Pull elbow backward toward hip like pulling a lawnmower cord. Squeeze lat at peak.',
        image: 'images/single_arm_dumbbell_row.png',
        fallbackIcon: 'anchor',
        keyMovement: true
    },
    {
        id: 'seated_lateral_raise',
        day: 'monday',
        dayTitle: 'Upper Body A',
        name: 'Seated Strict Lateral Raises',
        muscle: 'Lateral Deltoids (Frame Widening)',
        category: 'shoulders',
        equipment: 'Fixed Dumbbells + Chair',
        sets: 4,
        reps: '15–20 reps',
        tempo: '2-1-2 (2s up, 1s peak hold, 2s down)',
        cue: 'Sit on edge of chair. Lean torso 10° forward. Lead with elbows, raise to parallel, pause for 1-2 sec.',
        image: 'images/seated_lateral_raise.png',
        fallbackIcon: 'compass',
        keyMovement: true
    },
    {
        id: 'dumbbell_pullover',
        day: 'monday',
        dayTitle: 'Upper Body A',
        name: 'Dumbbell Pullover (Across Floor/Bed)',
        muscle: 'Latissimus Dorsi & Serratus',
        category: 'back',
        equipment: '1 Fixed Dumbbell',
        sets: 3,
        reps: '12–15 reps',
        tempo: '3-2-1 (3s down, 2s deep stretch pause, pull)',
        cue: 'Hold 1 dumbbell overhead with both hands. Lower behind head feeling the ribcage and lats flare open.',
        image: 'images/dumbbell_pullover.png',
        fallbackIcon: 'wind'
    },
    {
        id: 'bent_rear_delt_fly',
        day: 'monday',
        dayTitle: 'Upper Body A',
        name: 'Bent-Over Rear Delt Flyes',
        muscle: 'Rear Deltoids & Rotator Cuff',
        category: 'shoulders',
        equipment: 'Fixed Dumbbells',
        sets: 3,
        reps: '15–20 reps',
        tempo: '2-1-1 (Squeeze rear shoulder, control return)',
        cue: 'Hinge forward until torso is parallel. Lead out with pinkies. Opens rounded shoulders for upright posture.',
        image: 'images/rear_delt_fly.png',
        fallbackIcon: 'crosshair'
    },

    // DAY 2 (TUESDAY)
    {
        id: 'bulgarian_split_squat',
        day: 'tuesday',
        dayTitle: 'Lower Body A & Core',
        name: 'Bulgarian Split Squat',
        muscle: 'Quads (Teardrop) & Glutes',
        category: 'legs',
        equipment: 'Fixed Dumbbells + Chair/Bed',
        sets: 3,
        reps: '10–14 reps / leg',
        tempo: '3-1-1 (3s descent, 1s bottom pause, drive)',
        cue: 'Rear foot elevated on chair. Keep torso upright. Front knee tracks over toes. Doubles effective load!',
        image: 'images/bulgarian_split_squat.png',
        fallbackIcon: 'activity',
        keyMovement: true
    },
    {
        id: 'dumbbell_rdl',
        day: 'tuesday',
        dayTitle: 'Lower Body A & Core',
        name: 'Dumbbell Romanian Deadlift (RDL)',
        muscle: 'Hamstrings & Glute-Ham Tie-In',
        category: 'legs',
        equipment: 'Fixed Dumbbells',
        sets: 3,
        reps: '12–16 reps',
        tempo: '3-2-1 (3s hips back, 2s deep hamstring stretch)',
        cue: 'Slight knee bend. Push hips back toward the wall. Stop when hamstrings are fully lengthened.',
        image: 'images/dumbbell_rdl.png',
        fallbackIcon: 'move'
    },
    {
        id: 'goblet_squat_1_5',
        day: 'tuesday',
        dayTitle: 'Lower Body A & Core',
        name: 'Goblet Squat (1.5 Rep Style)',
        muscle: 'Quads & Adductors',
        category: 'legs',
        equipment: '1 Fixed Dumbbell',
        sets: 3,
        reps: '12–15 reps',
        tempo: 'Full down -> Halfway up -> Full down -> Up = 1 rep',
        cue: 'Hold dumbbell at chest. Squat deep, come up halfway, drop back down, then stand tall.',
        image: 'images/goblet_squat.png',
        fallbackIcon: 'minimize-2'
    },
    {
        id: 'single_leg_calf_raise',
        day: 'tuesday',
        dayTitle: 'Lower Body A & Core',
        name: 'Single-Leg Standing Calf Raise',
        muscle: 'Gastrocnemius (Calf Symmetry)',
        category: 'legs',
        equipment: '1 Dumbbell + Stair/Step',
        sets: 4,
        reps: '15–20 reps / leg',
        tempo: '2-2-1 (2s stretch hold at bottom, explosive rise)',
        cue: 'Ball of foot on stair edge. Hold bottom stretch for 2 seconds to eliminate Achilles bounce.',
        image: 'images/calf_raise.png',
        fallbackIcon: 'chevrons-up'
    },
    {
        id: 'lying_leg_raise',
        day: 'tuesday',
        dayTitle: 'Lower Body A & Core',
        name: 'Lying Leg / Pelvic Raises',
        muscle: 'Lower Rectus Abdominis',
        category: 'core',
        equipment: 'Bodyweight or Light DB',
        sets: 3,
        reps: '12–15 reps',
        tempo: 'Slow lowering, curl pelvis toward ribs at top',
        cue: 'Do not just swing legs. Focus on posterior pelvic tilt, pulling belt buckle toward belly button.',
        image: 'images/leg_raise.png',
        fallbackIcon: 'layers'
    },
    {
        id: 'stomach_vacuum_tue',
        day: 'tuesday',
        dayTitle: 'Lower Body A & Core',
        name: 'Stomach Vacuums (Waist Cinching)',
        muscle: 'Transverse Abdominis (TVA)',
        category: 'core',
        equipment: 'Bodyweight (Empty Stomach)',
        sets: 4,
        reps: '30-second holds',
        tempo: 'Full exhalation -> Draw navel into spine -> Hold',
        cue: 'Completely exhale all air. Suck stomach in and upward behind ribs. Permanently slims waist circumference.',
        image: 'images/stomach_vacuum.png',
        fallbackIcon: 'target',
        keyMovement: true
    },

    // DAY 4 (THURSDAY)
    {
        id: 'kneeling_overhead_press',
        day: 'thursday',
        dayTitle: 'Upper Body B',
        name: 'Kneeling Dumbbell Overhead Press',
        muscle: 'Front & Lateral Deltoids',
        category: 'shoulders',
        equipment: 'Fixed Dumbbells',
        sets: 3,
        reps: '10–15 reps',
        tempo: '3-0-1 (Control descent to ear level, press)',
        cue: 'Kneel tall on a mat. Eliminates leg drive and forces pure shoulder and core stabilization.',
        image: 'images/kneeling_press.png',
        fallbackIcon: 'arrow-up-circle',
        keyMovement: true
    },
    {
        id: 'leaning_egyptian_lateral',
        day: 'thursday',
        dayTitle: 'Upper Body B',
        name: 'Leaning Egyptian Lateral Raise',
        muscle: 'Lateral Deltoids (Peak Tension)',
        category: 'shoulders',
        equipment: 'Fixed Dumbbell + Doorframe',
        sets: 4,
        reps: '15–20 reps / arm',
        tempo: '2-1-2 (Continuous resistance at stretch)',
        cue: 'Hold doorframe with one hand, lean body outward 30°. Raise dumbbell diagonally for constant tension.',
        image: 'images/leaning_lateral.png',
        fallbackIcon: 'maximize-2'
    },
    {
        id: 'doorframe_inverted_row',
        day: 'thursday',
        dayTitle: 'Upper Body B',
        name: 'Doorframe / Towel Inverted Rows',
        muscle: 'Upper Lats, Rhomboids & Rear Delts',
        category: 'back',
        equipment: 'Doorframe / Towel',
        sets: 3,
        reps: '10–15 reps',
        tempo: 'Slow controlled pull, 1s peak chest squeeze',
        cue: 'Wrap towel around door handle or hold doorframe. Lean back and row chest toward the door.',
        image: 'images/door_row.png',
        fallbackIcon: 'repeat'
    },
    {
        id: 'incline_bicep_curl',
        day: 'thursday',
        dayTitle: 'Upper Body B',
        name: 'Incline / Wall-Supported Bicep Curl',
        muscle: 'Biceps Long Head (Bicep Peak)',
        category: 'arms',
        equipment: 'Fixed Dumbbells + Chair/Wall',
        sets: 3,
        reps: '12–16 reps',
        tempo: '3-1-1 (3s lowering, deep stretch, curl)',
        cue: 'Lean back against chair or wall. Keep elbows pinned behind your hips to maximize long-head stretch.',
        image: 'images/bicep_curl.png',
        fallbackIcon: 'zap'
    },
    {
        id: 'overhead_tricep_extension',
        day: 'thursday',
        dayTitle: 'Upper Body B',
        name: 'Overhead Single-DB Tricep Extension',
        muscle: 'Triceps Long Head (Arm Thickness)',
        category: 'arms',
        equipment: '1 Fixed Dumbbell',
        sets: 3,
        reps: '12–16 reps',
        tempo: '3-1-1 (Full elbow bend, stretch, extend)',
        cue: 'Hold 1 dumbbell with both hands behind head. Long head of triceps accounts for 60% of total arm mass.',
        image: 'images/tricep_extension.png',
        fallbackIcon: 'arrow-down-circle'
    },
    {
        id: 'dumbbell_hammer_curl',
        day: 'thursday',
        dayTitle: 'Upper Body B',
        name: 'Dumbbell Hammer Curls',
        muscle: 'Brachialis & Forearms',
        category: 'arms',
        equipment: 'Fixed Dumbbells',
        sets: 3,
        reps: '12–15 reps',
        tempo: '2-1-1 (Palms facing each other)',
        cue: 'Neutral grip. Targets the brachialis muscle underneath the bicep, pushing the peak up higher.',
        image: 'images/hammer_curl.png',
        fallbackIcon: 'tool'
    },

    // DAY 5 (FRIDAY)
    {
        id: 'walking_lunges',
        day: 'friday',
        dayTitle: 'Lower Body B & Arms',
        name: 'Dumbbell Walking Lunges',
        muscle: 'Quads, Hamstrings & Glutes',
        category: 'legs',
        equipment: 'Fixed Dumbbells',
        sets: 3,
        reps: '20 total paces',
        tempo: 'Continuous steady cadence, tap back knee',
        cue: 'Chest high. Step forward and lower back knee to within 1 inch of floor. Constant quad tension.',
        image: 'images/walking_lunges.png',
        fallbackIcon: 'navigation'
    },
    {
        id: 'single_leg_rdl',
        day: 'friday',
        dayTitle: 'Lower Body B & Arms',
        name: 'Single-Leg Dumbbell RDL',
        muscle: 'Hamstrings & Glute Balance',
        category: 'legs',
        equipment: '1 or 2 Fixed Dumbbells',
        sets: 3,
        reps: '10–12 reps / leg',
        tempo: '3-second hinge down on one foot',
        cue: 'Stand on one leg, hinge forward extending opposite leg back like a pendulum. Unlocks deep hamstring fibers.',
        image: 'images/single_leg_rdl.png',
        fallbackIcon: 'git-commit'
    },
    {
        id: 'diamond_pushups',
        day: 'friday',
        dayTitle: 'Lower Body B & Arms',
        name: 'Diamond Push-Ups (or Chair Dips)',
        muscle: 'Triceps Lateral Head (Horseshoe)',
        category: 'arms',
        equipment: 'Bodyweight / Chair',
        sets: 3,
        reps: '12–20 reps',
        tempo: '2-0-1 (Thumbs and index fingers touching)',
        cue: 'Hands in diamond shape on floor or bed. Locks out triceps at the top for the coveted horseshoe look.',
        image: 'images/diamond_pushup.png',
        fallbackIcon: 'disc'
    },
    {
        id: 'bicep_21s',
        day: 'friday',
        dayTitle: 'Lower Body B & Arms',
        name: 'Bicep "21s" Protocol',
        muscle: 'Biceps Full Sweep & Pump',
        category: 'arms',
        equipment: 'Fixed Dumbbells',
        sets: 2,
        reps: '21 reps per set',
        tempo: '7 bottom-to-half + 7 half-to-top + 7 full',
        cue: '7 reps from bottom to 90 degrees, 7 reps from 90 degrees to top, 7 full range reps without rest.',
        image: 'images/bicep_21s.png',
        fallbackIcon: 'sun'
    },
    {
        id: 'lateral_burnout_100',
        day: 'friday',
        dayTitle: 'Lower Body B & Arms',
        name: 'Lateral Raise 100-Rep Burnout',
        muscle: 'Lateral Deltoids (Metabolic Stress)',
        category: 'shoulders',
        equipment: 'Fixed Dumbbells',
        sets: 4,
        reps: '25 reps per mini-set',
        tempo: 'Paced reps with only 15s rest between mini-sets',
        cue: 'Perform 25 strict reps, rest 15 seconds, repeat 4 times. Floods side delts with blood and growth factors.',
        image: 'images/seated_lateral_raise.png',
        fallbackIcon: 'zap'
    },
    {
        id: 'russian_twists',
        day: 'friday',
        dayTitle: 'Lower Body B & Arms',
        name: 'Dumbbell Russian Twists / Woodchoppers',
        muscle: 'Serratus Anterior & Obliques',
        category: 'core',
        equipment: '1 Fixed Dumbbell',
        sets: 3,
        reps: '15 reps / side',
        tempo: 'Controlled side-to-side rotation',
        cue: 'Lean torso back 45 degrees, feet off floor. Rotate dumbbell across ribs to carve serratus cuts.',
        image: 'images/russian_twist.png',
        fallbackIcon: 'refresh-cw'
    },

    // DAY 6 (SATURDAY)
    {
        id: 'stomach_vacuum_sat',
        day: 'saturday',
        dayTitle: 'Core, Serratus & Cardio',
        name: 'Stomach Vacuum Mastery',
        muscle: 'Transverse Abdominis (Waist)',
        category: 'core',
        equipment: 'Bodyweight (Fasted Morning)',
        sets: 4,
        reps: '30-second holds',
        tempo: 'Exhale -> Vacuum in -> Hold',
        cue: 'Empty stomach. Stand tall, hands behind head. Hold vacuum for 30s. Tightens abdominal wall permanently.',
        image: 'images/stomach_vacuum.png',
        fallbackIcon: 'target',
        keyMovement: true
    },
    {
        id: 'plank_pushup',
        day: 'saturday',
        dayTitle: 'Core, Serratus & Cardio',
        name: 'Plank-to-Pushup Transitions',
        muscle: 'Core Bracing & Serratus',
        category: 'core',
        equipment: 'Bodyweight',
        sets: 3,
        reps: '12–15 reps',
        tempo: 'From forearm plank to pushup top and back',
        cue: 'Keep hips completely still and parallel to the floor without rocking side-to-side.',
        image: 'images/plank_pushup.png',
        fallbackIcon: 'shield'
    },
    {
        id: 'incline_walk_zone2',
        day: 'saturday',
        dayTitle: 'Core, Serratus & Cardio',
        name: 'Zone 2 Fat-Burn Incline Walk',
        muscle: 'Aerobic Fat Oxidation',
        category: 'cardio',
        equipment: 'Treadmill Incline or Outdoor Walk',
        sets: 1,
        reps: '35–45 minutes (10,000 steps)',
        tempo: 'Moderate brisk pace (conversational heart rate)',
        cue: 'Burns pure subcutaneous fat without spiking cortisol or breaking down leg muscle.',
        image: 'images/incline_walk.png',
        fallbackIcon: 'map-pin'
    }
];

// App State
let currentDay = 'all';
let searchQuery = '';
let selectedMuscle = 'all';
let sortBy = 'default';
let activeTimer = null;
let timerSeconds = 60;
let timerRunning = false;
let currentExerciseForLog = null;
let loggedExerciseIdsToday = new Set();

// Initialize App
document.addEventListener('DOMContentLoaded', async () => {
    await refreshLoggedStatus();
    renderDayTabs();
    renderExercises();
    setupEventListeners();
    updateMetricsDashboard();
    lucide.createIcons();
});

// Refresh logged status from DB
async function refreshLoggedStatus() {
    const today = new Date().toISOString().split('T')[0];
    const logs = await window.db.getAllLogs();
    loggedExerciseIdsToday = new Set(
        logs.filter(l => l.date === today).map(l => l.exerciseId)
    );
}

// Render Day Tabs
function renderDayTabs() {
    const days = [
        { key: 'all', label: 'All Days', icon: 'grid' },
        { key: 'monday', label: 'Mon (Upper A)', icon: 'award' },
        { key: 'tuesday', label: 'Tue (Lower A)', icon: 'activity' },
        { key: 'thursday', label: 'Thu (Upper B)', icon: 'shield' },
        { key: 'friday', label: 'Fri (Lower B/Arms)', icon: 'flame' },
        { key: 'saturday', label: 'Sat (Core/Cardio)', icon: 'target' }
    ];

    const container = document.getElementById('day-tabs-container');
    container.innerHTML = days.map(d => `
        <button onclick="setDayFilter('${d.key}')" 
                class="day-tab snap-start px-3.5 sm:px-4 py-2.5 rounded-xl border border-slate-800 text-xs sm:text-sm font-medium flex items-center gap-2 whitespace-nowrap min-h-[42px] ${currentDay === d.key ? 'active' : 'text-slate-400 hover:text-slate-200 hover:border-slate-700 bg-slate-900/50'}">
            <i data-lucide="${d.icon}" class="w-4 h-4"></i>
            <span>${d.label}</span>
        </button>
    `).join('');
    lucide.createIcons();
}

function setDayFilter(dayKey) {
    currentDay = dayKey;
    renderDayTabs();
    renderExercises();
}

// Filter and Sort Exercises
function getFilteredAndSortedExercises() {
    let result = [...EXERCISES_DATA];

    // Day filter
    if (currentDay !== 'all') {
        result = result.filter(ex => ex.day === currentDay);
    }

    // Muscle category filter
    if (selectedMuscle !== 'all') {
        result = result.filter(ex => ex.category === selectedMuscle);
    }

    // Search query
    if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        result = result.filter(ex => 
            ex.name.toLowerCase().includes(q) ||
            ex.muscle.toLowerCase().includes(q) ||
            ex.equipment.toLowerCase().includes(q) ||
            ex.dayTitle.toLowerCase().includes(q)
        );
    }

    // Sorting
    switch (sortBy) {
        case 'name-asc':
            result.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name-desc':
            result.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case 'muscle':
            result.sort((a, b) => a.muscle.localeCompare(b.muscle));
            break;
        case 'logged':
            result.sort((a, b) => {
                const aLogged = loggedExerciseIdsToday.has(a.id);
                const bLogged = loggedExerciseIdsToday.has(b.id);
                return (bLogged ? 1 : 0) - (aLogged ? 1 : 0);
            });
            break;
        default:
            // default order in array
            break;
    }

    return result;
}

// Render Exercises Grid
function renderExercises() {
    const list = getFilteredAndSortedExercises();
    const container = document.getElementById('exercises-grid');
    const countBadge = document.getElementById('exercise-count');
    countBadge.innerText = `${list.length} Exercises`;

    if (list.length === 0) {
        container.innerHTML = `
            <div class="col-span-full py-16 text-center text-slate-500">
                <i data-lucide="search-x" class="w-12 h-12 mx-auto mb-3 opacity-40"></i>
                <p class="text-lg font-medium text-slate-400">No exercises found</p>
                <p class="text-sm">Try clearing your search query or filters</p>
            </div>
        `;
        lucide.createIcons();
        return;
    }

    container.innerHTML = list.map(ex => {
        const isLogged = loggedExerciseIdsToday.has(ex.id);
        return `
            <div class="exercise-card glass-panel rounded-2xl p-5 border flex flex-col justify-between ${isLogged ? 'completed' : ''}">
                <div>
                    <!-- Top Bar: Day and Muscle Badge -->
                    <div class="flex items-center justify-between gap-2 mb-3">
                        <span class="text-xs uppercase font-bold tracking-wider px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-300 border border-amber-500/20">
                            ${ex.day.toUpperCase()}
                        </span>
                        <span class="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 border border-slate-700/60 truncate max-w-[160px]">
                            ${ex.muscle}
                        </span>
                    </div>

                    <!-- Image / Preview -->
                    <div class="relative w-full h-44 mb-4 rounded-xl overflow-hidden bg-slate-950 border border-slate-800 flex items-center justify-center group cursor-pointer" onclick="openImageModal('${ex.id}')">
                        ${ex.image ? `
                            <img src="${ex.image}" alt="${ex.name}" 
                                 class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90 group-hover:opacity-100">
                            <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                            <div class="absolute bottom-2 right-2 px-2 py-1 rounded bg-slate-900/80 text-[11px] text-amber-300 font-medium flex items-center gap-1 backdrop-blur-sm border border-amber-500/30">
                                <i data-lucide="zoom-in" class="w-3 h-3"></i> Form View
                            </div>
                        ` : `
                            <div class="flex flex-col items-center justify-center text-center p-4 bg-gradient-to-b from-slate-900/90 to-slate-950 w-full h-full">
                                <div class="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-2">
                                    <i data-lucide="${ex.fallbackIcon || 'dumbbell'}" class="w-6 h-6"></i>
                                </div>
                                <span class="text-xs font-semibold text-slate-300">${ex.muscle}</span>
                                <span class="text-[10px] text-slate-500 mt-1">Illustration pending Gemini quota reset</span>
                            </div>
                        `}
                        ${ex.keyMovement ? `
                            <div class="absolute top-2 left-2 px-2 py-0.5 rounded bg-amber-500/90 text-slate-950 text-[10px] font-black tracking-wider uppercase shadow-lg">
                                Key Greek Lift
                            </div>
                        ` : ''}
                    </div>

                    <!-- Title & Details -->
                    <h3 class="text-lg font-bold text-slate-100 mb-1 group-hover:text-amber-300 transition-colors">
                        ${ex.name}
                    </h3>
                    
                    <div class="flex items-center gap-4 text-xs text-slate-400 mb-3">
                        <span class="flex items-center gap-1 text-amber-300 font-semibold">
                            <i data-lucide="layers" class="w-3.5 h-3.5"></i> ${ex.sets} Sets × ${ex.reps}
                        </span>
                        <span class="flex items-center gap-1 text-slate-400 truncate">
                            <i data-lucide="dumbbell" class="w-3.5 h-3.5"></i> ${ex.equipment}
                        </span>
                    </div>

                    <!-- Form Cue -->
                    <p class="text-xs text-slate-300 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800/80 mb-4 line-clamp-2 leading-relaxed">
                        <span class="text-amber-400/90 font-semibold">Cue:</span> ${ex.cue}
                    </p>
                </div>

                <!-- Action Bottom Bar -->
                <div class="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                    <button onclick="openLogModal('${ex.id}')" 
                            class="flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition-all active:scale-[0.98] flex items-center justify-center gap-1.5 shadow-sm min-h-[44px] ${isLogged ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30' : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold'}">
                        <i data-lucide="${isLogged ? 'check-circle-2' : 'plus-circle'}" class="w-4 h-4"></i>
                        <span>${isLogged ? 'Logged Today (+ Set)' : 'Log Sets & Reps'}</span>
                    </button>
                    <button onclick="showExerciseHistory('${ex.id}')" title="View History"
                            class="p-2.5 rounded-xl bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700 active:scale-[0.96] transition-all border border-slate-700/60 min-h-[44px] min-w-[44px] flex items-center justify-center">
                        <i data-lucide="history" class="w-4 h-4"></i>
                    </button>
                </div>
            </div>
        `;
    }).join('');
    lucide.createIcons();
}

// Event Listeners for Search & Sorting
function setupEventListeners() {
    const searchInput = document.getElementById('search-input');
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderExercises();
    });

    const muscleFilter = document.getElementById('muscle-filter');
    muscleFilter.addEventListener('change', (e) => {
        selectedMuscle = e.target.value;
        renderExercises();
    });

    const sortSelect = document.getElementById('sort-select');
    sortSelect.addEventListener('change', (e) => {
        sortBy = e.target.value;
        renderExercises();
    });
}

// Log Modal Functions
async function openLogModal(exerciseId) {
    const ex = EXERCISES_DATA.find(e => e.id === exerciseId);
    if (!ex) return;

    currentExerciseForLog = ex;
    document.getElementById('modal-exercise-name').innerText = ex.name;
    document.getElementById('modal-exercise-target').innerText = `${ex.muscle} • Target: ${ex.sets} sets × ${ex.reps}`;
    
    // Auto-calculate next set number based on today's logs
    const today = new Date().toISOString().split('T')[0];
    const logs = await window.db.getLogsByExercise(ex.id);
    const todayLogs = logs.filter(l => l.date === today);
    const nextSetNumber = todayLogs.length + 1;
    document.getElementById('input-set-num').value = nextSetNumber;

    // Prefill with last used weight if available
    if (logs.length > 0 && logs[0].weight) {
        document.getElementById('input-weight').value = logs[0].weight;
    } else {
        document.getElementById('input-weight').value = '';
    }

    document.getElementById('input-reps').value = '';
    document.getElementById('input-notes').value = '';

    renderRecentLogsList(logs);

    document.getElementById('log-modal').classList.remove('hidden');
    document.getElementById('log-modal').classList.add('flex');
    document.getElementById('input-reps').focus();
    lucide.createIcons();
}

function closeLogModal() {
    document.getElementById('log-modal').classList.add('hidden');
    document.getElementById('log-modal').classList.remove('flex');
    currentExerciseForLog = null;
}

async function saveCurrentLog(e) {
    if (e) e.preventDefault();
    if (!currentExerciseForLog) return;

    const setNumber = parseInt(document.getElementById('input-set-num').value) || 1;
    const reps = parseInt(document.getElementById('input-reps').value);
    const weight = document.getElementById('input-weight').value.trim() || 'Fixed DB';
    const rpe = document.getElementById('input-rpe').value;
    const notes = document.getElementById('input-notes').value.trim();

    if (!reps || reps <= 0) {
        alert('Please enter the number of reps performed.');
        return;
    }

    const logEntry = {
        exerciseId: currentExerciseForLog.id,
        exerciseName: currentExerciseForLog.name,
        dayKey: currentExerciseForLog.day,
        setNumber: setNumber,
        reps: reps,
        weight: weight,
        rpe: rpe,
        notes: notes
    };

    await window.db.addLog(logEntry);
    await refreshLoggedStatus();
    renderExercises();
    updateMetricsDashboard();

    // Auto-start rest timer
    startRestTimer(60);

    // Refresh history inside modal
    const logs = await window.db.getLogsByExercise(currentExerciseForLog.id);
    renderRecentLogsList(logs);

    // Set up for next set
    document.getElementById('input-set-num').value = setNumber + 1;
    document.getElementById('input-reps').value = '';
    document.getElementById('input-notes').value = '';

    // Trigger visual toast
    showToast(`Logged Set ${setNumber}: ${reps} reps!`);
}

function renderRecentLogsList(logs) {
    const container = document.getElementById('modal-recent-logs');
    if (!logs || logs.length === 0) {
        container.innerHTML = `<p class="text-xs text-slate-500 py-3 text-center">No previous logs for this exercise yet.</p>`;
        return;
    }

    container.innerHTML = logs.slice(0, 5).map(l => `
        <div class="flex items-center justify-between text-xs py-2 border-b border-slate-800 text-slate-300">
            <div>
                <span class="font-bold text-amber-300">Set ${l.setNumber}:</span>
                <span class="font-medium text-white">${l.reps} reps</span>
                <span class="text-slate-400">@ ${l.weight}</span>
                ${l.rpe ? `<span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">RPE ${l.rpe}</span>` : ''}
            </div>
            <div class="flex items-center gap-2">
                <span class="text-[11px] text-slate-500">${l.date}</span>
                <button onclick="deleteSingleLog(${l.id})" class="text-red-400/60 hover:text-red-400 p-1">
                    <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                </button>
            </div>
        </div>
    `).join('');
    lucide.createIcons();
}

async function deleteSingleLog(id) {
    await window.db.deleteLog(id);
    await refreshLoggedStatus();
    renderExercises();
    updateMetricsDashboard();
    if (currentExerciseForLog) {
        const logs = await window.db.getLogsByExercise(currentExerciseForLog.id);
        renderRecentLogsList(logs);
    }
}

// Show Exercise History Modal
async function showExerciseHistory(exerciseId) {
    const ex = EXERCISES_DATA.find(e => e.id === exerciseId);
    if (!ex) return;
    openLogModal(exerciseId);
}

// Mobile Stepper Helper
function adjustNumber(inputId, delta, minVal = 1) {
    const el = document.getElementById(inputId);
    if (!el) return;
    const current = parseInt(el.value) || 0;
    const next = Math.max(minVal, current + delta);
    el.value = next;
}

// Rest Timer Functions
function setTimerPreset(seconds) {
    timerSeconds = seconds;
    updateTimerDisplay();
}

function updateTimerButtons(isRunning) {
    const headerHtml = isRunning
        ? `<i data-lucide="pause" class="w-3.5 h-3.5"></i> <span class="hidden sm:inline">Pause</span>`
        : `<i data-lucide="play" class="w-3.5 h-3.5"></i> <span class="hidden sm:inline">Start</span>`;
    const mobileHtml = isRunning
        ? `<i data-lucide="pause" class="w-4 h-4"></i> Pause`
        : `<i data-lucide="play" class="w-4 h-4"></i> Start`;

    const hBtn = document.getElementById('timer-toggle-btn');
    if (hBtn) hBtn.innerHTML = headerHtml;
    const mBtn = document.getElementById('mobile-timer-toggle-btn');
    if (mBtn) mBtn.innerHTML = mobileHtml;
}

function toggleTimer() {
    if (timerRunning) {
        clearInterval(activeTimer);
        timerRunning = false;
        updateTimerButtons(false);
    } else {
        timerRunning = true;
        updateTimerButtons(true);
        activeTimer = setInterval(() => {
            if (timerSeconds > 0) {
                timerSeconds--;
                updateTimerDisplay();
            } else {
                clearInterval(activeTimer);
                timerRunning = false;
                playTimerBeep();
                updateTimerButtons(false);
                showToast('Rest time complete! Start your next set.');
            }
        }, 1000);
    }
    lucide.createIcons();
}

function resetTimer() {
    clearInterval(activeTimer);
    timerRunning = false;
    timerSeconds = 60;
    updateTimerDisplay();
    updateTimerButtons(false);
    lucide.createIcons();
}

function startRestTimer(seconds) {
    clearInterval(activeTimer);
    timerSeconds = seconds;
    updateTimerDisplay();
    toggleTimer();
}

function updateTimerDisplay() {
    const mins = Math.floor(timerSeconds / 60);
    const secs = timerSeconds % 60;
    const str = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    const el = document.getElementById('timer-display');
    if (el) el.innerText = str;
    const mEl = document.getElementById('mobile-timer-display');
    if (mEl) mEl.innerText = str;
}

function playTimerBeep() {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
    } catch (e) {
        console.log('Audio notification played');
    }
}

// Metrics Dashboard (Total Sets logged, streak, etc.)
async function updateMetricsDashboard() {
    const logs = await window.db.getAllLogs();
    const today = new Date().toISOString().split('T')[0];
    const todayLogs = logs.filter(l => l.date === today);

    const totalSetsEl = document.getElementById('stat-total-sets');
    if (totalSetsEl) totalSetsEl.innerText = logs.length;

    const todaySetsEl = document.getElementById('stat-today-sets');
    if (todaySetsEl) todaySetsEl.innerText = todayLogs.length;

    const totalReps = logs.reduce((sum, l) => sum + (parseInt(l.reps) || 0), 0);
    const totalRepsEl = document.getElementById('stat-total-reps');
    if (totalRepsEl) totalRepsEl.innerText = totalReps;
}

// Image Zoom Modal
function openImageModal(exerciseId) {
    const ex = EXERCISES_DATA.find(e => e.id === exerciseId);
    if (!ex) return;

    document.getElementById('zoom-modal-title').innerText = ex.name;
    document.getElementById('zoom-modal-muscle').innerText = ex.muscle;
    document.getElementById('zoom-modal-cue').innerText = ex.cue;
    document.getElementById('zoom-modal-tempo').innerText = ex.tempo;
    
    const img = document.getElementById('zoom-modal-img');
    if (ex.image) {
        img.src = ex.image;
        img.classList.remove('hidden');
    } else {
        img.removeAttribute('src');
        img.classList.add('hidden');
    }

    document.getElementById('image-zoom-modal').classList.remove('hidden');
    document.getElementById('image-zoom-modal').classList.add('flex');
    lucide.createIcons();
}

function closeImageModal() {
    document.getElementById('image-zoom-modal').classList.add('hidden');
    document.getElementById('image-zoom-modal').classList.remove('flex');
}

// ============================================================
// DYNAMIC SOUTH INDIAN FOOD TRACKER & RECOMMENDATION ENGINE
// ============================================================

const DAILY_MACRO_TARGETS = {
    kcal: 1760,
    protein: 147,
    carbs: 196,
    fat: 50
};

const MEAL_SLOTS = [
    { key: 'breakfast', title: 'Breakfast', time: '8:30 AM', icon: 'sunrise' },
    { key: 'lunch', title: 'Lunch (Rice-Based)', time: '1:30 PM', icon: 'sun' },
    { key: 'evening', title: 'Evening Snack', time: '5:30 PM', icon: 'zap' },
    { key: 'dinner', title: 'Dinner (Chapathi-Based)', time: '8:30 PM', icon: 'moon' }
];

const DIET_AVOID = [
    { name: 'Liquid Sugar (Sweetened Chai / Filter Coffee)', impact: '~150–200 empty kcal/day', reason: 'Does not trigger fullness in the brain; spikes insulin and promotes waist fat.' },
    { name: 'Roadside Deep-Fried Snacks (Punugulu, Bajji, Bonda, Pakoda)', impact: '~350–450 kcal/plate • 0g protein', reason: 'Deep-fried in reheated oxidized palm oil loaded with trans fats.' },
    { name: 'Bakery Puffs & Dalda Items (Egg Puff, Veg Puff, Cream Biscuits)', impact: '~320 kcal/puff • High trans fat', reason: 'Puff pastry dough is laminated with Dalda (hydrogenated vegetable fat).' },
    { name: 'Packaged Mixture, Murukku, Chakli & Banana Chips', impact: '550+ kcal per 100g', reason: 'Hyper-palatable calorie bomb — 100g equals 3 full plates of rice.' },
    { name: 'Alcohol & Sugary Cocktails', impact: 'Halts fat burning', reason: 'Stops liver fat oxidation, spikes cortisol, and lowers testosterone.' }
];

const DIET_RARE = [
    { name: 'Puri / Poori (4 pieces)', limit: 'Max 1x every 14 days', note: 'Puris soak up oil like sponges (~500 kcal). Drop lunch rice if eaten.' },
    { name: 'Medu Vada (Garee)', limit: 'Rarely', note: 'Deep-fried lentil batter holds heavy oil. Swap for Idli on regular days.' },
    { name: 'Hotel / Malabar Parotta', limit: 'Rarely', note: '100% refined maida + heavy oil/dalda (~550 kcal for 2). Swap for dry Chapathi.' },
    { name: 'Commercial Restaurant Biryani', limit: 'Bi-weekly Refeed Meal', note: '900–1,200 kcal/plate due to excess oil/ghee. Prefer home-cooked Egg/Paneer Biryani.' },
    { name: 'Heavy Coconut Chutney & Cream Gravies', limit: 'Small portion only', note: '3 scoops coconut chutney adds 180 kcal. Use Tomato/Mint chutney instead.' },
    { name: 'Indian Sweets (Mysore Pak, Gulab Jamun, Laddu)', limit: 'Festivals only', note: '200–280 kcal per single piece of pure sugar + ghee.' }
];

const DIET_SWAPS = [
    { old: '4 Puris + Potato Curry', swap: '2–3 Idlis + Tomato Chutney + 1 Boiled Egg', gain: 'Saves ~250 kcal, +10g protein' },
    { old: '2 Hotel Parottas', swap: '2 Whole Wheat Chapathis (no oil)', gain: 'Saves ~250 kcal, 0 trans fats' },
    { old: 'Roadside Punugulu / Bajji', swap: '50g Boiled/Dry-Roasted Soya + Chaat Masala', gain: 'Saves ~200 kcal, +26g protein' },
    { old: 'Tea / Coffee with 2 spoons Sugar', swap: 'Black Coffee OR Stevia Chai', gain: 'Saves ~150 kcal daily' },
    { old: 'Bakery Egg Puff', swap: '2 Boiled Eggs with Salt & Black Pepper', gain: 'Pure protein, 0g Dalda' },
    { old: 'Heavy Coconut Chutney', swap: 'Tomato, Pudina, or Allam Chutney', gain: 'Cuts fat calories by 70%' }
];

const DIET_SUPPLEMENTS = [
    { name: 'Creatine Monohydrate', dose: '5g daily', timing: 'Evening Shake / Post-Workout', tier: 'Essential' },
    { name: 'Whey / Plant Protein Isolate', dose: '1 Scoop (25g protein)', timing: '5:30 PM Snack', tier: 'Essential' },
    { name: 'Vitamin D3 + K2', dose: '2,000–4,000 IU/day (or 60k IU 1x/wk)', timing: 'With Breakfast', tier: 'Essential' },
    { name: 'Vitamin B12 (Methylcobalamin)', dose: '1,000 mcg 2x/wk (Neurobion/Cobadex)', timing: 'Morning', tier: 'Essential' },
    { name: 'Omega-3 (Algal or Fish Oil)', dose: '1,000 mg EPA+DHA', timing: 'With Lunch/Dinner', tier: 'Recommended' },
    { name: 'Magnesium Bisglycinate / ZMA', dose: '250–400 mg', timing: '30 min Before Bed', tier: 'Recommended' }
];

let currentMainView = 'workout';
let currentDietTab = 'meals';
let cachedFoods = [];
let todayMealItems = [];
let activePickerMeal = 'breakfast';
let selectedFoodForCalc = null;

function switchMainView(view) {
    currentMainView = view;
    const workoutEl = document.getElementById('workout-view');
    const dietEl = document.getElementById('diet-view');
    const dWork = document.getElementById('desktop-nav-workout');
    const dDiet = document.getElementById('desktop-nav-diet');
    const mWork = document.getElementById('mobile-nav-workout');
    const mDiet = document.getElementById('mobile-nav-diet');

    if (view === 'diet') {
        workoutEl.classList.add('hidden');
        dietEl.classList.remove('hidden');
        if (dWork) dWork.className = 'px-3.5 py-2 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-all flex items-center gap-2';
        if (dDiet) dDiet.className = 'px-3.5 py-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 text-xs font-bold text-emerald-300 transition-all flex items-center gap-2';
        if (mWork) { mWork.classList.remove('text-amber-300'); mWork.classList.add('text-slate-400'); }
        if (mDiet) { mDiet.classList.remove('text-slate-400'); mDiet.classList.add('text-emerald-300'); }
        renderDietView();
    } else {
        dietEl.classList.add('hidden');
        workoutEl.classList.remove('hidden');
        if (dWork) dWork.className = 'px-3.5 py-2 rounded-xl border border-amber-500/40 bg-amber-500/15 text-xs font-bold text-amber-300 transition-all flex items-center gap-2';
        if (dDiet) dDiet.className = 'px-3.5 py-2 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-all flex items-center gap-2';
        if (mWork) { mWork.classList.remove('text-slate-400'); mWork.classList.add('text-amber-300'); }
        if (mDiet) { mDiet.classList.remove('text-emerald-300'); mDiet.classList.add('text-slate-400'); }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    lucide.createIcons();
}

function setDietTab(tab) {
    currentDietTab = tab;
    renderDietView();
}

function computeConsumedAndRemaining() {
    const consumed = { kcal: 0, protein: 0, carbs: 0, fat: 0 };
    todayMealItems.forEach(item => {
        consumed.kcal += Number(item.kcal) || 0;
        consumed.protein += Number(item.protein) || 0;
        consumed.carbs += Number(item.carbs) || 0;
        consumed.fat += Number(item.fat) || 0;
    });
    const remaining = {
        kcal: Math.round(DAILY_MACRO_TARGETS.kcal - consumed.kcal),
        protein: Math.round((DAILY_MACRO_TARGETS.protein - consumed.protein) * 10) / 10,
        carbs: Math.round((DAILY_MACRO_TARGETS.carbs - consumed.carbs) * 10) / 10,
        fat: Math.round((DAILY_MACRO_TARGETS.fat - consumed.fat) * 10) / 10
    };
    return { consumed, remaining };
}

// Smart Recommendation Engine based on Remaining Macros & Food Quality
function evaluateFoodRecommendation(food, qty, remaining) {
    const addKcal = Math.round(food.kcal * qty);
    const addProt = Math.round(food.protein * qty * 10) / 10;
    const addCarb = Math.round(food.carbs * qty * 10) / 10;
    const addFat = Math.round(food.fat * qty * 10) / 10;

    if (food.tier === 'red') {
        return {
            status: 'avoid',
            badge: '🚫 Not Recommended (Red Zone)',
            css: 'bg-red-500/15 border-red-500/40 text-red-300',
            reason: `${food.note} Avoid during your fat-loss cut.`
        };
    }

    if (addKcal > remaining.kcal + 80) {
        return {
            status: 'avoid',
            badge: '🚫 Exceeds Remaining Calories',
            css: 'bg-red-500/15 border-red-500/40 text-red-300',
            reason: `Adds ${addKcal} kcal, leaving only ${remaining.kcal} kcal in today's budget. Reduce quantity or skip.`
        };
    }

    if (addFat > remaining.fat + 5) {
        return {
            status: 'caution',
            badge: '⚠️ Caution: Over Fat Limit',
            css: 'bg-amber-500/15 border-amber-500/40 text-amber-300',
            reason: `Adds ${addFat}g fat while only ${Math.max(0, remaining.fat)}g fat remains today. Lower the quantity or pick a leaner protein.`
        };
    }

    if (food.tier === 'amber') {
        return {
            status: 'caution',
            badge: '⚠️ Eat Rarely (Amber Zone)',
            css: 'bg-amber-500/15 border-amber-500/40 text-amber-300',
            reason: `${food.note} Fits remaining ${remaining.kcal} kcal, but keep to a rare refeed.`
        };
    }

    if (addCarb > remaining.carbs + 15 && addProt < 8) {
        return {
            status: 'caution',
            badge: '⚠️ High Carbs for Remaining Budget',
            css: 'bg-amber-500/15 border-amber-500/40 text-amber-300',
            reason: `Adds ${addCarb}g carbs (remaining: ${Math.max(0, remaining.carbs)}g) with low protein (${addProt}g). Pair with Eggs, Soya, or Paneer.`
        };
    }

    if (remaining.protein > 25 && addProt >= 10) {
        return {
            status: 'recommended',
            badge: '✅ Highly Recommended (Protein Boost)',
            css: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300',
            reason: `Great fit! Gives +${addProt}g protein toward your ${remaining.protein}g remaining target within ${remaining.kcal} kcal.`
        };
    }

    return {
        status: 'recommended',
        badge: '✅ Recommended (Fits Daily Macros)',
        css: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300',
        reason: `Cleanly fits your remaining ${remaining.kcal} kcal, ${Math.max(0, remaining.protein)}g protein, and ${Math.max(0, remaining.fat)}g fat.`
    };
}

async function renderDietView() {
    cachedFoods = await window.db.getAllFoods();
    todayMealItems = await window.db.getMealItemsByDate();

    const { consumed, remaining } = computeConsumedAndRemaining();

    const setEl = (id, text) => { const el = document.getElementById(id); if (el) el.innerText = text; };
    setEl('diet-kcal-progress', `${Math.round(consumed.kcal)} / ${DAILY_MACRO_TARGETS.kcal}`);
    setEl('diet-kcal-rem', remaining.kcal >= 0 ? `${remaining.kcal} left` : `${Math.abs(remaining.kcal)} over`);
    setEl('diet-protein-progress', `${Math.round(consumed.protein)} / ${DAILY_MACRO_TARGETS.protein}g`);
    setEl('diet-protein-rem', remaining.protein >= 0 ? `${remaining.protein}g left` : `+${Math.abs(remaining.protein)}g`);
    setEl('diet-carbs-progress', `${Math.round(consumed.carbs)} / ${DAILY_MACRO_TARGETS.carbs}g`);
    setEl('diet-carbs-rem', remaining.carbs >= 0 ? `${remaining.carbs}g left` : `${Math.abs(remaining.carbs)}g over`);
    setEl('diet-fats-progress', `${Math.round(consumed.fat)} / ${DAILY_MACRO_TARGETS.fat}g`);
    setEl('diet-fats-rem', remaining.fat >= 0 ? `${remaining.fat}g left` : `${Math.abs(remaining.fat)}g over`);

    const tabs = [
        { key: 'meals', label: 'Daily Meals (Add/Remove)', icon: 'utensils' },
        { key: 'avoid', label: 'Avoid Completely', icon: 'ban' },
        { key: 'rare', label: 'Eat Rarely', icon: 'alert-triangle' },
        { key: 'swaps', label: 'Smart Swaps', icon: 'repeat' },
        { key: 'supps', label: 'Supplements', icon: 'pill' }
    ];

    const tabsEl = document.getElementById('diet-tabs-container');
    if (tabsEl) {
        tabsEl.innerHTML = tabs.map(t => `
            <button onclick="setDietTab('${t.key}')"
                    class="day-tab snap-start px-3.5 py-2.5 rounded-xl border border-slate-800 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap min-h-[42px] ${currentDietTab === t.key ? 'active' : 'text-slate-400 bg-slate-900/50 hover:text-slate-200'}">
                <i data-lucide="${t.icon}" class="w-3.5 h-3.5"></i>
                <span>${t.label}</span>
            </button>
        `).join('');
    }

    const container = document.getElementById('diet-content-container');
    if (!container) return;

    if (currentDietTab === 'meals') {
        container.innerHTML = MEAL_SLOTS.map(slot => {
            const items = todayMealItems.filter(it => it.mealType === slot.key);
            const mKcal = Math.round(items.reduce((s, i) => s + (Number(i.kcal) || 0), 0));
            const mProt = Math.round(items.reduce((s, i) => s + (Number(i.protein) || 0), 0) * 10) / 10;
            const mCarb = Math.round(items.reduce((s, i) => s + (Number(i.carbs) || 0), 0) * 10) / 10;
            const mFat = Math.round(items.reduce((s, i) => s + (Number(i.fat) || 0), 0) * 10) / 10;

            return `
                <div class="glass-panel rounded-2xl p-4 sm:p-5 border border-slate-800">
                    <div class="flex items-start justify-between gap-3 mb-3">
                        <div>
                            <span class="text-[11px] font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1">
                                <i data-lucide="${slot.icon}" class="w-3.5 h-3.5"></i> ${slot.time}
                            </span>
                            <h3 class="text-base sm:text-lg font-extrabold text-white mt-0.5">${slot.title}</h3>
                            <p class="text-xs text-slate-400 font-mono mt-0.5">
                                <span class="text-amber-300 font-bold">${mKcal} kcal</span> • 
                                <span class="text-emerald-400 font-bold">${mProt}g P</span> • 
                                <span class="text-sky-400">${mCarb}g C</span> • 
                                <span class="text-amber-400">${mFat}g F</span>
                            </p>
                        </div>
                        <button onclick="openFoodPickerModal('${slot.key}')"
                                class="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-slate-950 text-xs font-black flex items-center gap-1.5 min-h-[42px] active:scale-95 transition-transform shadow-sm shrink-0">
                            <i data-lucide="plus" class="w-4 h-4"></i> Add Food
                        </button>
                    </div>

                    ${items.length === 0 ? `
                        <div class="text-center py-5 rounded-xl bg-slate-900/50 border border-dashed border-slate-800 text-xs text-slate-500">
                            No items added yet. Tap <strong>+ Add Food</strong> to pick South Indian foods & calculate macros.
                        </div>
                    ` : `
                        <div class="space-y-2">
                            ${items.map(it => `
                                <div class="flex items-center justify-between gap-2 text-xs bg-slate-900/80 px-3 py-2.5 rounded-xl border border-slate-800">
                                    <div class="min-w-0">
                                        <div class="flex items-center gap-1.5">
                                            <span class="font-bold text-slate-100 truncate">${it.foodName}</span>
                                            <span class="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-amber-300 font-mono shrink-0">${it.qty} × ${it.unitLabel}</span>
                                        </div>
                                        <div class="text-[11px] text-slate-400 font-mono mt-0.5">
                                            ${Math.round(it.kcal)} kcal • <span class="text-emerald-400 font-semibold">${it.protein}g P</span> • ${it.carbs}g C • ${it.fat}g F
                                        </div>
                                    </div>
                                    <button onclick="removeMealItem(${it.id})" title="Remove item"
                                            class="p-2 rounded-lg text-red-400/70 hover:text-red-400 hover:bg-red-500/10 transition-colors min-h-[38px] min-w-[38px] flex items-center justify-center shrink-0">
                                        <i data-lucide="trash-2" class="w-4 h-4"></i>
                                    </button>
                                </div>
                            `).join('')}
                        </div>
                    `}
                </div>
            `;
        }).join('');
    } else if (currentDietTab === 'avoid') {
        container.innerHTML = `
            <div class="glass-panel rounded-2xl p-4 border border-red-500/30 bg-red-500/5">
                <h3 class="text-sm font-extrabold text-red-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <i data-lucide="ban" class="w-4 h-4"></i> Red Zone — Avoid Completely During Cut
                </h3>
                <div class="space-y-2.5">
                    ${DIET_AVOID.map(a => `
                        <div class="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                            <div class="flex items-center justify-between gap-2">
                                <span class="text-xs sm:text-sm font-bold text-slate-100">${a.name}</span>
                                <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-red-500/15 text-red-300 shrink-0">${a.impact}</span>
                            </div>
                            <p class="text-xs text-slate-400 mt-1">${a.reason}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    } else if (currentDietTab === 'rare') {
        container.innerHTML = `
            <div class="glass-panel rounded-2xl p-4 border border-amber-500/30 bg-amber-500/5">
                <h3 class="text-sm font-extrabold text-amber-300 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <i data-lucide="alert-triangle" class="w-4 h-4"></i> Amber Zone — Eat Rarely (1x / 10–14 Days)
                </h3>
                <div class="space-y-2.5">
                    ${DIET_RARE.map(r => `
                        <div class="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                            <div class="flex items-center justify-between gap-2">
                                <span class="text-xs sm:text-sm font-bold text-slate-100">${r.name}</span>
                                <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 shrink-0">${r.limit}</span>
                            </div>
                            <p class="text-xs text-slate-400 mt-1">${r.note}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    } else if (currentDietTab === 'swaps') {
        container.innerHTML = `
            <div class="glass-panel rounded-2xl p-4 border border-emerald-500/30 bg-emerald-500/5 space-y-2.5">
                <h3 class="text-sm font-extrabold text-emerald-300 uppercase tracking-wider mb-2 flex items-center gap-2">
                    <i data-lucide="repeat" class="w-4 h-4"></i> Smart South Indian Swaps
                </h3>
                ${DIET_SWAPS.map(s => `
                    <div class="p-3 rounded-xl bg-slate-900/80 border border-slate-800 space-y-1">
                        <div class="text-xs text-red-400/90 line-through">${s.old}</div>
                        <div class="text-xs sm:text-sm font-bold text-emerald-300">→ ${s.swap}</div>
                        <div class="text-[11px] text-amber-300 font-semibold">${s.gain}</div>
                    </div>
                `).join('')}
            </div>
        `;
    } else if (currentDietTab === 'supps') {
        container.innerHTML = `
            <div class="glass-panel rounded-2xl p-4 border border-slate-800 space-y-2.5">
                <h3 class="text-sm font-extrabold text-amber-300 uppercase tracking-wider mb-2 flex items-center gap-2">
                    <i data-lucide="pill" class="w-4 h-4"></i> Essential & Recommended Supplements
                </h3>
                ${DIET_SUPPLEMENTS.map(sp => `
                    <div class="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between gap-2">
                        <div>
                            <div class="text-xs sm:text-sm font-bold text-white">${sp.name}</div>
                            <div class="text-[11px] text-slate-400">${sp.dose} • ${sp.timing}</div>
                        </div>
                        <span class="text-[10px] font-bold px-2 py-1 rounded-md shrink-0 ${sp.tier === 'Essential' ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30' : 'bg-slate-800 text-slate-300'}">${sp.tier}</span>
                    </div>
                `).join('')}
            </div>
        `;
    }

    lucide.createIcons();
}

// --- FOOD PICKER & CALCULATOR MODAL ---

async function openFoodPickerModal(mealKey) {
    activePickerMeal = mealKey;
    selectedFoodForCalc = null;
    cachedFoods = await window.db.getAllFoods();
    todayMealItems = await window.db.getMealItemsByDate();

    const slot = MEAL_SLOTS.find(s => s.key === mealKey);
    document.getElementById('picker-meal-label').innerText = slot ? slot.title : mealKey;

    const { remaining } = computeConsumedAndRemaining();
    document.getElementById('picker-remaining-banner').innerText =
        `Remaining: ${remaining.kcal} kcal • ${remaining.protein}g P • ${remaining.carbs}g C • ${remaining.fat}g F`;

    document.getElementById('food-search-input').value = '';
    document.getElementById('food-category-filter').value = 'all';
    document.getElementById('selected-food-calc').classList.add('hidden');
    document.getElementById('custom-food-form').classList.add('hidden');

    renderFoodCatalogList();

    const searchEl = document.getElementById('food-search-input');
    const catEl = document.getElementById('food-category-filter');
    searchEl.oninput = renderFoodCatalogList;
    catEl.onchange = renderFoodCatalogList;

    document.getElementById('food-picker-modal').classList.remove('hidden');
    document.getElementById('food-picker-modal').classList.add('flex');
    lucide.createIcons();
}

function closeFoodPickerModal() {
    document.getElementById('food-picker-modal').classList.add('hidden');
    document.getElementById('food-picker-modal').classList.remove('flex');
}

function renderFoodCatalogList() {
    const q = (document.getElementById('food-search-input').value || '').toLowerCase().trim();
    const cat = document.getElementById('food-category-filter').value;
    const { remaining } = computeConsumedAndRemaining();

    let filtered = cachedFoods.filter(f => {
        const matchQ = !q || f.name.toLowerCase().includes(q) || (f.note && f.note.toLowerCase().includes(q));
        const matchC = cat === 'all' || f.category === cat;
        return matchQ && matchC;
    });

    const listEl = document.getElementById('food-catalog-list');
    if (filtered.length === 0) {
        listEl.innerHTML = `<p class="text-center text-xs text-slate-500 py-8">No matching foods. Tap <strong>+ Custom</strong> above to add it to the database.</p>`;
        return;
    }

    listEl.innerHTML = filtered.map(f => {
        const evalRes = evaluateFoodRecommendation(f, 1, remaining);
        const isSelected = selectedFoodForCalc && selectedFoodForCalc.id === f.id;
        const badgeColor = evalRes.status === 'recommended' ? 'text-emerald-400' : (evalRes.status === 'caution' ? 'text-amber-400' : 'text-red-400');
        const statusIcon = evalRes.status === 'recommended' ? 'check-circle-2' : (evalRes.status === 'caution' ? 'alert-triangle' : 'ban');

        return `
            <button type="button" onclick="selectFoodForCalc('${f.id}')"
                    class="w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between gap-2 ${isSelected ? 'bg-emerald-500/15 border-emerald-500/60' : 'bg-slate-900/80 border-slate-800 hover:border-slate-600'}">
                <div class="min-w-0">
                    <div class="flex items-center gap-1.5">
                        <i data-lucide="${statusIcon}" class="w-3.5 h-3.5 ${badgeColor} shrink-0"></i>
                        <span class="text-xs sm:text-sm font-bold text-white truncate">${f.name}</span>
                    </div>
                    <div class="text-[11px] text-slate-400 font-mono mt-0.5">
                        per ${f.unitLabel}: ${f.kcal} kcal • <span class="text-emerald-400">${f.protein}g P</span> • ${f.carbs}g C • ${f.fat}g F
                    </div>
                </div>
                <span class="text-[11px] font-bold px-2 py-1 rounded-lg bg-slate-800 text-amber-300 shrink-0">Select</span>
            </button>
        `;
    }).join('');
    lucide.createIcons();
}

function selectFoodForCalc(foodId) {
    const food = cachedFoods.find(f => f.id === foodId);
    if (!food) return;
    selectedFoodForCalc = food;

    document.getElementById('calc-food-name').innerText = food.name;
    document.getElementById('calc-food-unit').innerText = `Unit: ${food.unitLabel} (${food.kcal} kcal, ${food.protein}g P)`;
    document.getElementById('calc-food-qty').value = 1;
    document.getElementById('selected-food-calc').classList.remove('hidden');

    renderFoodCatalogList();
    updateFoodCalcPreview();
}

function adjustFoodQty(delta) {
    const el = document.getElementById('calc-food-qty');
    const cur = parseFloat(el.value) || 1;
    const next = Math.max(0.5, Math.round((cur + delta) * 10) / 10);
    el.value = next;
    updateFoodCalcPreview();
}

function updateFoodCalcPreview() {
    if (!selectedFoodForCalc) return;
    const qty = Math.max(0.1, parseFloat(document.getElementById('calc-food-qty').value) || 1);
    const { remaining } = computeConsumedAndRemaining();

    const kcal = Math.round(selectedFoodForCalc.kcal * qty);
    const prot = Math.round(selectedFoodForCalc.protein * qty * 10) / 10;
    const carb = Math.round(selectedFoodForCalc.carbs * qty * 10) / 10;
    const fat = Math.round(selectedFoodForCalc.fat * qty * 10) / 10;

    document.getElementById('calc-res-kcal').innerText = kcal;
    document.getElementById('calc-res-prot').innerText = `${prot}g`;
    document.getElementById('calc-res-carb').innerText = `${carb}g`;
    document.getElementById('calc-res-fat').innerText = `${fat}g`;

    const rec = evaluateFoodRecommendation(selectedFoodForCalc, qty, remaining);
    const recBox = document.getElementById('calc-recommendation-box');
    recBox.className = `p-2.5 rounded-xl text-xs border ${rec.css}`;
    recBox.innerHTML = `<div class="font-extrabold mb-0.5">${rec.badge}</div><div class="opacity-90">${rec.reason}</div>`;
}

async function confirmAddFoodToMeal() {
    if (!selectedFoodForCalc) return;
    const qty = Math.max(0.1, parseFloat(document.getElementById('calc-food-qty').value) || 1);

    const entry = {
        mealType: activePickerMeal,
        foodId: selectedFoodForCalc.id,
        foodName: selectedFoodForCalc.name,
        unitLabel: selectedFoodForCalc.unitLabel,
        qty: qty,
        kcal: Math.round(selectedFoodForCalc.kcal * qty),
        protein: Math.round(selectedFoodForCalc.protein * qty * 10) / 10,
        carbs: Math.round(selectedFoodForCalc.carbs * qty * 10) / 10,
        fat: Math.round(selectedFoodForCalc.fat * qty * 10) / 10
    };

    await window.db.addMealItem(entry);
    closeFoodPickerModal();
    await renderDietView();
    showToast(`Added ${qty} × ${selectedFoodForCalc.name}`);
}

async function removeMealItem(id) {
    await window.db.deleteMealItem(id);
    await renderDietView();
    showToast('Removed item from meal');
}

function toggleCustomFoodForm() {
    document.getElementById('custom-food-form').classList.toggle('hidden');
}

async function saveNewCustomFood(e) {
    e.preventDefault();
    const name = document.getElementById('cf-name').value.trim();
    const unitLabel = document.getElementById('cf-unit').value.trim();
    const kcal = parseFloat(document.getElementById('cf-kcal').value) || 0;
    const protein = parseFloat(document.getElementById('cf-protein').value) || 0;
    const carbs = parseFloat(document.getElementById('cf-carbs').value) || 0;
    const fat = parseFloat(document.getElementById('cf-fat').value) || 0;

    if (!name || !unitLabel) return;
    const newFood = {
        name,
        category: 'protein',
        unitLabel,
        kcal,
        protein,
        carbs,
        fat,
        tier: 'green',
        note: 'Custom added food item'
    };

    const saved = await window.db.addCustomFood(newFood);
    cachedFoods = await window.db.getAllFoods();
    document.getElementById('custom-food-form').classList.add('hidden');
    document.getElementById('custom-food-form').reset();
    selectFoodForCalc(saved.id);
    showToast(`Saved "${name}" to food database!`);
}

async function clearTodayMeals() {
    if (confirm('Clear all food items logged for today?')) {
        await window.db.clearMealItemsByDate();
        await renderDietView();
        showToast('Cleared today’s meals');
    }
}

async function loadRecommendedDayTemplate() {
    await window.db.clearMealItemsByDate();
    const foods = await window.db.getAllFoods();
    const find = (id) => foods.find(f => f.id === id);

    const template = [
        { meal: 'breakfast', id: 'whole_egg', qty: 1 },
        { meal: 'breakfast', id: 'idli', qty: 2 },
        { meal: 'breakfast', id: 'black_coffee', qty: 1 },
        { meal: 'lunch', id: 'cooked_rice', qty: 1.5 },
        { meal: 'lunch', id: 'whole_egg', qty: 2 },
        { meal: 'lunch', id: 'chana_dry', qty: 1 },
        { meal: 'lunch', id: 'sambar', qty: 1 },
        { meal: 'evening', id: 'soya_chunks', qty: 5 },
        { meal: 'evening', id: 'whey_isolate', qty: 1 },
        { meal: 'dinner', id: 'chapathi', qty: 2 },
        { meal: 'dinner', id: 'low_fat_paneer', qty: 2 },
        { meal: 'dinner', id: 'curd_dahi', qty: 1.5 },
        { meal: 'dinner', id: 'yellow_dal', qty: 1 },
        { meal: 'dinner', id: 'cooking_oil', qty: 1.5 }
    ];

    for (const t of template) {
        const f = find(t.id);
        if (!f) continue;
        await window.db.addMealItem({
            mealType: t.meal,
            foodId: f.id,
            foodName: f.name,
            unitLabel: f.unitLabel,
            qty: t.qty,
            kcal: Math.round(f.kcal * t.qty),
            protein: Math.round(f.protein * t.qty * 10) / 10,
            carbs: Math.round(f.carbs * t.qty * 10) / 10,
            fat: Math.round(f.fat * t.qty * 10) / 10
        });
    }

    await renderDietView();
    showToast('Loaded Recommended South Indian Recomp Day!');
}
