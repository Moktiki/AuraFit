
document.addEventListener("DOMContentLoaded", () => {

    const fitnessRecipes = [
        {
            name: "High-Protein Tandoori Paneer Tikka Salad",
            description: "Succulent cottage cheese (paneer) cubes marinated in Greek yogurt and stone-ground spices, clay-oven grilled with vibrant bell peppers and red onions, served on a bed of fresh greens.",
            calories: 390,
            protein: 26,
            carbs: 22,
            fats: 22
        },
        {
            name: "Soya Chunk Matar Curry with Brown Rice",
            description: "Juicy, protein-packed soya chunks and fresh green peas slow-simmered in an aromatic, lightly spiced tomato-onion curry gravy, served with fluffy brown basmati rice.",
            calories: 420,
            protein: 32,
            carbs: 52,
            fats: 8
        },
        {
            name: "High-Protein Palak Paneer with Missi Roti",
            description: "Soft low-fat paneer cubes cooked in a vibrant, iron-rich spinach puree tempered with cumin, garlic, and fresh ginger. Served with a high-protein chickpea-flour Missi Roti.",
            calories: 460,
            protein: 24,
            carbs: 42,
            fats: 20
        },
        {
            name: "Masala Egg Bhurji with Multigrain Toast",
            description: "Three organic eggs scrambled North-Indian style with finely chopped onions, juicy tomatoes, fiery green chilies, and fresh coriander. Served with two slices of toasted multigrain sourdough.",
            calories: 350,
            protein: 22,
            carbs: 24,
            fats: 16
        },
        {
            name: "Sattu Badam Power Shake",
            description: "A traditional North Indian cooling protein drink made with roasted black chickpea flour (sattu), blended with chilled low-fat milk, crushed almonds, cardamom, fennel seeds, and jaggery.",
            calories: 340,
            protein: 24,
            carbs: 38,
            fats: 10
        }
    ];

    const foodLibrarySeed = [
        { name: "Low-Fat Paneer (Cottage Cheese)", unit: "100g", calories: 160, protein: 18, carbs: 4, fats: 8 },
        { name: "Soya Chunks / Granules (Dry)", unit: "50g", calories: 170, protein: 26, carbs: 15, fats: 1 },
        { name: "Boiled Kala Chana (Black Chickpeas)", unit: "150g", calories: 160, protein: 10, carbs: 28, fats: 3 },
        { name: "Yellow Moong Dal (Cooked)", unit: "150g", calories: 150, protein: 9, carbs: 24, fats: 2 },
        { name: "Whole Wheat Roti / Chapati", unit: "1 medium (40g)", calories: 110, protein: 4, carbs: 22, fats: 1 },
        { name: "Missi Roti (Gram Flour Roti)", unit: "1 medium (45g)", calories: 140, protein: 6, carbs: 24, fats: 3 },
        { name: "Greek Yogurt / Hung Curd", unit: "150g", calories: 90, protein: 12, carbs: 6, fats: 2 },
        { name: "Roasted Sattu Powder (Chickpea Flour)", unit: "30g", calories: 120, protein: 8, carbs: 18, fats: 2 },
        { name: "Steamed Brown Basmati Rice", unit: "150g", calories: 165, protein: 4, carbs: 35, fats: 1 },
        { name: "Aloo Gobhi Matar (Dry Sabzi)", unit: "150g", calories: 110, protein: 3, carbs: 18, fats: 4 },
        { name: "Roasted Makhana (Foxnuts)", unit: "25g", calories: 90, protein: 3, carbs: 19, fats: 0 },
        { name: "Double Toned Milk (Low Fat)", unit: "250ml", calories: 120, protein: 8, carbs: 12, fats: 3 }
    ];

    const defaultWorkouts = [
        { day: "Monday", name: "Chest & Tricep Day", duration: 55, intensity: "vigorous", calories: 450, completed: false },
        { day: "Tuesday", name: "Back & Bicep Day", duration: 55, intensity: "vigorous", calories: 430, completed: false },
        { day: "Wednesday", name: "Legs & Shoulder Day", duration: 60, intensity: "vigorous", calories: 500, completed: false },
        { day: "Thursday", name: "Chest & Tricep Day (Repeat)", duration: 50, intensity: "moderate", calories: 400, completed: false },
        { day: "Friday", name: "Back & Bicep Day (Repeat)", duration: 50, intensity: "moderate", calories: 380, completed: false },
        { day: "Saturday", name: "Arm Day (Bi, Tri & Forearms)", duration: 45, intensity: "moderate", calories: 320, completed: false },
        { day: "Sunday", name: "Core Workout Day", duration: 35, intensity: "moderate", calories: 250, completed: false }
    ];

    const workoutExercises = {
        "Monday": [
            { name: "Flat Barbell Bench Press", type: "compound", target: "Middle Chest", sets: "4 sets x 8-12 reps", description: "Lying on a flat bench, lift the barbell up and lower it to mid-chest. Primary chest builder." },
            { name: "Incline Dumbbell Press", type: "compound", target: "Upper Chest", sets: "3 sets x 10-12 reps", description: "Press dumbbells at a 30-45 degree incline. Focuses on upper pectorals." },
            { name: "Chest Dips", type: "bodyweight", target: "Lower Chest", sets: "3 sets x max reps", description: "Suspend your body on parallel bars, lean forward slightly, and lower yourself until a deep stretch." },
            { name: "Cable Crossovers", type: "isolation", target: "Chest Fly/Inner Chest", sets: "3 sets x 12-15 reps", description: "Bring cables together in a sweeping motion. Provides constant tension on chest." },
            { name: "Decline Push-Ups", type: "bodyweight", target: "Upper Chest", sets: "3 sets x 15 reps", description: "Elevate your feet on a bench to increase chest and front delt recruitment." },
            { name: "Overhead Dumbbell Tricep Extension", type: "isolation", target: "Long Head Triceps", sets: "3 sets x 10-12 reps", description: "Hold a dumbbell with both hands overhead, bending at the elbows to stretch the triceps." },
            { name: "Tricep Rope Pushdowns", type: "isolation", target: "Lateral Head Triceps", sets: "3 sets x 12-15 reps", description: "Push cable attachment down, flaring the rope outward at the bottom of the movement." },
            { name: "Lying Skull Crushers", type: "isolation", target: "Medial/Long Head Triceps", sets: "3 sets x 10-12 reps", description: "Lying on a flat bench, lower an EZ-bar to your forehead by bending only your elbows." },
            { name: "Close-Grip Bench Press", type: "compound", target: "Triceps & Inner Chest", sets: "3 sets x 8-10 reps", description: "Bench press with hands shoulder-width apart to emphasize the triceps." }
        ],
        "Tuesday": [
            { name: "Conventional Deadlifts", type: "compound", target: "Entire Posterior Chain", sets: "4 sets x 5 reps", description: "Lift barbell from the floor to hip height. Excellent for power, back density, and hamstrings." },
            { name: "Wide Grip Pull-Ups", type: "bodyweight", target: "Lats & Upper Back", sets: "4 sets x max reps", description: "Pull your chest up to the bar using a wide grip. Great for building width." },
            { name: "Barbell Bent-Over Rows", type: "compound", target: "Mid-Back & Lats", sets: "3 sets x 8-12 reps", description: "Hinge at the hips, pull the barbell to your lower abdomen. Builds thickness." },
            { name: "Lat Pulldowns", type: "compound", target: "Lats & Lower Traps", sets: "3 sets x 10-12 reps", description: "Pull the cable bar down to your upper chest. An excellent pull-up alternative." },
            { name: "Seated Cable Rows", type: "isolation", target: "Rhomboids & Mid-Back", sets: "3 sets x 12 reps", description: "Pull cable towards your navel, squeezing your shoulder blades together." },
            { name: "Single-Arm Dumbbell Rows", type: "compound", target: "Lats & Obliques", sets: "3 sets x 10-12 reps", description: "Rest one knee on a bench, pull a dumbbell to your hip with the opposite arm." },
            { name: "Standing Barbell Bicep Curls", type: "isolation", target: "Biceps Outer Head", sets: "3 sets x 8-12 reps", description: "Standard barbell curl keeping elbows tucked at your sides. Classic mass builder." },
            { name: "Dumbbell Hammer Curls", type: "isolation", target: "Brachialis & Forearms", sets: "3 sets x 10-12 reps", description: "Curl dumbbells with a neutral (palms facing) grip. Adds arm thickness." },
            { name: "Incline Dumbbell Curls", type: "isolation", target: "Biceps Long Head", sets: "3 sets x 12 reps", description: "Curl dumbbells while sitting on an incline bench. Places a deep stretch on biceps." },
            { name: "Preacher Curls", type: "isolation", target: "Biceps Short Head", sets: "3 sets x 10-12 reps", description: "Rest arms on a preacher bench to isolate the biceps and prevent momentum." }
        ],
        "Wednesday": [
            { name: "Barbell Back Squats", type: "compound", target: "Quads, Glutes & Core", sets: "4 sets x 8-12 reps", description: "Standard squat with a barbell on your traps. The king of all leg exercises." },
            { name: "Romanian Deadlifts (RDLs)", type: "compound", target: "Hamstrings & Glutes", sets: "4 sets x 8-10 reps", description: "Lower dumbbells or a barbell by hinging at the hips, keeping legs semi-straight." },
            { name: "Leg Press", type: "compound", target: "Quads & Glutes", sets: "3 sets x 10-12 reps", description: "Press a weighted sled upwards. Great for heavy loading without back strain." },
            { name: "Lying Leg Curls", type: "isolation", target: "Hamstrings", sets: "3 sets x 12-15 reps", description: "Curl the roller pad towards your glutes. Isolates the hamstrings directly." },
            { name: "Standing Calf Raises", type: "isolation", target: "Calves (Gastrocnemius)", sets: "4 sets x 15-20 reps", description: "Raise onto your toes on an elevated platform. High rep counts yield the best growth." },
            { name: "Overhead Barbell Military Press", type: "compound", target: "Front Delts & Triceps", sets: "4 sets x 8-10 reps", description: "Press a barbell overhead from a standing position. Builds massive shoulders." },
            { name: "Dumbbell Lateral Raises", type: "isolation", target: "Lateral Delts (Side)", sets: "4 sets x 12-15 reps", description: "Raise dumbbells to your sides. Key to building the 'V-taper' shoulder width." },
            { name: "Dumbbell Front Raises", type: "isolation", target: "Anterior Delts (Front)", sets: "3 sets x 12 reps", description: "Raise dumbbells forward to shoulder height. Isolates front shoulders." },
            { name: "Cable Face Pulls", type: "isolation", target: "Rear Delts & Rotator Cuff", sets: "3 sets x 15 reps", description: "Pull cables to your forehead, pulling your hands apart. Essential for shoulder health." },
            { name: "Dumbbell Shrugs", type: "isolation", target: "Upper Trapezius", sets: "3 sets x 12-15 reps", description: "Elevate your shoulders towards your ears while holding heavy dumbbells." }
        ],
        "Thursday": [
            { name: "Flat Barbell Bench Press", type: "compound", target: "Middle Chest", sets: "4 sets x 8-12 reps", description: "Lying on a flat bench, lift the barbell up and lower it to mid-chest. Primary chest builder." },
            { name: "Incline Dumbbell Press", type: "compound", target: "Upper Chest", sets: "3 sets x 10-12 reps", description: "Press dumbbells at a 30-45 degree incline. Focuses on upper pectorals." },
            { name: "Chest Dips", type: "bodyweight", target: "Lower Chest", sets: "3 sets x max reps", description: "Suspend your body on parallel bars, lean forward slightly, and lower yourself until a deep stretch." },
            { name: "Cable Crossovers", type: "isolation", target: "Chest Fly/Inner Chest", sets: "3 sets x 12-15 reps", description: "Bring cables together in a sweeping motion. Provides constant tension on chest." },
            { name: "Decline Push-Ups", type: "bodyweight", target: "Upper Chest", sets: "3 sets x 15 reps", description: "Elevate your feet on a bench to increase chest and front delt recruitment." },
            { name: "Overhead Dumbbell Tricep Extension", type: "isolation", target: "Long Head Triceps", sets: "3 sets x 10-12 reps", description: "Hold a dumbbell with both hands overhead, bending at the elbows to stretch the triceps." },
            { name: "Tricep Rope Pushdowns", type: "isolation", target: "Lateral Head Triceps", sets: "3 sets x 12-15 reps", description: "Push cable attachment down, flaring the rope outward at the bottom of the movement." },
            { name: "Lying Skull Crushers", type: "isolation", target: "Medial/Long Head Triceps", sets: "3 sets x 10-12 reps", description: "Lying on a flat bench, lower an EZ-bar to your forehead by bending only your elbows." },
            { name: "Close-Grip Bench Press", type: "compound", target: "Triceps & Inner Chest", sets: "3 sets x 8-10 reps", description: "Bench press with hands shoulder-width apart to emphasize the triceps." }
        ],
        "Friday": [
            { name: "Conventional Deadlifts", type: "compound", target: "Entire Posterior Chain", sets: "4 sets x 5 reps", description: "Lift barbell from the floor to hip height. Excellent for power, back density, and hamstrings." },
            { name: "Wide Grip Pull-Ups", type: "bodyweight", target: "Lats & Upper Back", sets: "4 sets x max reps", description: "Pull your chest up to the bar using a wide grip. Great for building width." },
            { name: "Barbell Bent-Over Rows", type: "compound", target: "Mid-Back & Lats", sets: "3 sets x 8-12 reps", description: "Hinge at the hips, pull the barbell to your lower abdomen. Builds thickness." },
            { name: "Lat Pulldowns", type: "compound", target: "Lats & Lower Traps", sets: "3 sets x 10-12 reps", description: "Pull the cable bar down to your upper chest. An excellent pull-up alternative." },
            { name: "Seated Cable Rows", type: "isolation", target: "Rhomboids & Mid-Back", sets: "3 sets x 12 reps", description: "Pull cable towards your navel, squeezing your shoulder blades together." },
            { name: "Single-Arm Dumbbell Rows", type: "compound", target: "Lats & Obliques", sets: "3 sets x 10-12 reps", description: "Rest one knee on a bench, pull a dumbbell to your hip with the opposite arm." },
            { name: "Standing Barbell Bicep Curls", type: "isolation", target: "Biceps Outer Head", sets: "3 sets x 8-12 reps", description: "Standard barbell curl keeping elbows tucked at your sides. Classic mass builder." },
            { name: "Dumbbell Hammer Curls", type: "isolation", target: "Brachialis & Forearms", sets: "3 sets x 10-12 reps", description: "Curl dumbbells with a neutral (palms facing) grip. Adds arm thickness." },
            { name: "Incline Dumbbell Curls", type: "isolation", target: "Biceps Long Head", sets: "3 sets x 12 reps", description: "Curl dumbbells while sitting on an incline bench. Places a deep stretch on biceps." },
            { name: "Preacher Curls", type: "isolation", target: "Biceps Short Head", sets: "3 sets x 10-12 reps", description: "Rest arms on a preacher bench to isolate the biceps and prevent momentum." }
        ],
        "Saturday": [
            { name: "EZ-Bar Bicep Curls", type: "isolation", target: "Biceps Outer/Inner Head", sets: "3 sets x 10-12 reps", description: "Curl using a wavy EZ-bar. Reduces stress on the wrists compared to straight bar." },
            { name: "Bodyweight Tricep Dips", type: "bodyweight", target: "Triceps & Chest", sets: "3 sets x 12-15 reps", description: "Lower and raise your body on parallel bars with torso upright to focus on triceps." },
            { name: "Alternating Dumbbell Hammer Curls", type: "isolation", target: "Brachialis & Forearms", sets: "3 sets x 12 reps", description: "Curl dumbbells alternatively using a neutral grip. Builds forearm-bicep tie-in." },
            { name: "Overhead Cable Rope Extension", type: "isolation", target: "Triceps Long Head", sets: "3 sets x 12-15 reps", description: "Pull a rope cable overhead, bending forward. Provides massive long-head activation." },
            { name: "Concentration Curls", type: "isolation", target: "Bicep Peak", sets: "3 sets x 12 reps", description: "Sit and rest your elbow on your inner thigh, curling the dumbbell up. Extreme isolation." },
            { name: "Bench Dips", type: "bodyweight", target: "Triceps", sets: "3 sets x 15-20 reps", description: "Support your hands on the edge of a bench and lower your hips. Easy to do anywhere." },
            { name: "Reverse Barbell Curls", type: "isolation", target: "Brachioradialis (Forearm)", sets: "3 sets x 12 reps", description: "Curl a barbell using an overhand grip. Develops thick, strong forearms." },
            { name: "Behind-the-Back Wrist Curls", type: "isolation", target: "Forearm Flexors", sets: "3 sets x 15 reps", description: "Hold a barbell behind your glutes and curl your wrists upward to build forearms." }
        ],
        "Sunday": [
            { name: "Hanging Leg Raises", type: "bodyweight", target: "Lower Abs & Hip Flexors", sets: "3 sets x 12-15 reps", description: "Hang from a pull-up bar and raise your legs to a 90-degree angle. Elite core exercise." },
            { name: "Cable Crunches", type: "weighted", target: "Upper Abs", sets: "3 sets x 15 reps", description: "Kneel beneath a cable pulley, hold a rope at your head, and crunch down, flexing the spine." },
            { name: "Planks (Standard & Side)", type: "isometric", target: "Transverse Abdominis & Obliques", sets: "3 sets x 60s hold", description: "Hold a push-up position on your elbows. Keep your spine neutral and squeeze core." },
            { name: "Weighted Russian Twists", type: "dynamic", target: "Obliques", sets: "3 sets x 20 turns", description: "Sit, lean back, elevate feet, and twist a plate or dumbbell side-to-side." },
            { name: "Bicycle Crunches", type: "bodyweight", target: "Rectus Abdominis & Obliques", sets: "3 sets x 20 reps", description: "Touch opposite elbow to opposite knee while simulating a cycling motion." },
            { name: "Ab Wheel Rollouts", type: "bodyweight", target: "Deep Core & Stability", sets: "3 sets x 8-12 reps", description: "Roll forward on a wheel from your knees, keeping core braced, then pull back." },
            { name: "Dead Bugs", type: "bodyweight", target: "Deep Core & Stabilization", sets: "3 sets x 12 reps", description: "Lying on back, lower opposite hand and foot in a slow, controlled manner." },
            { name: "Flutter Kicks", type: "bodyweight", target: "Lower Abs", sets: "3 sets x 40s hold", description: "Lying on back, raise feet slightly and flutter them up and down. Keeps lower abs under tension." }
        ]
    };

    let selectedWorkoutDay = "Monday";

    const dayNamesList = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const todayName = dayNamesList[new Date().getDay()];
    if (workoutExercises[todayName]) {
        selectedWorkoutDay = todayName;
    }

    const defaultState = {
        caloriesGoal: 2000,
        macroProteinGoal: 80,
        macroCarbsGoal: 220,
        macroFatsGoal: 65,
        streak: 3,
        waterIntake: 0.0,
        waterCups: Array(12).fill(false),
        meals: [],
        weightLog: [
            { date: "May 12", weight: 69.5, calories: 1850 },
            { date: "May 13", weight: 69.2, calories: 1920 },
            { date: "May 14", weight: 69.0, calories: 1750 },
            { date: "May 15", weight: 68.6, calories: 2010 },
            { date: "May 16", weight: 68.8, calories: 2150 },
            { date: "May 17", weight: 68.3, calories: 1900 },
            { date: "May 18", weight: 68.0, calories: 0 } 
        ],
        weeklyWorkouts: defaultWorkouts,
        recipeIndex: 0,
        userProfile: {
            name: "",
            sex: "male",
            height: 172,
            weight: 68
        },
        isLoggedIn: false
    };

    let appState = JSON.parse(localStorage.getItem("aurafit_state") || localStorage.getItem("fittrack_state"));
    if (!appState) {
        appState = defaultState;
        localStorage.setItem("aurafit_state", JSON.stringify(appState));
    } else {
        
        if (appState.isLoggedIn === undefined) {
            appState.isLoggedIn = false;
        }
        if (!appState.userProfile) {
            appState.userProfile = {
                name: "",
                sex: "male",
                height: 172,
                weight: 68
            };
        }
        localStorage.setItem("aurafit_state", JSON.stringify(appState));
    }

    if (!appState.weeklyWorkouts || appState.weeklyWorkouts.length !== 7) {
        appState.weeklyWorkouts = defaultState.weeklyWorkouts;
    }

    const monWorkout = appState.weeklyWorkouts.find(w => w.day === "Monday");
    if (!monWorkout || monWorkout.name === "Vinyasa Flow Yoga") {
        appState.weeklyWorkouts = defaultWorkouts.map(w => ({ ...w, completed: false }));
        localStorage.setItem("aurafit_state", JSON.stringify(appState));
    }
    if (!appState.weightLog || appState.weightLog.length === 0) {
        appState.weightLog = defaultState.weightLog;
    }

    let progressChartInstance = null;

    const navLinks = document.querySelectorAll(".nav-link");
    const tabPanels = document.querySelectorAll(".tab-content-panel");

    const currentDateText = document.getElementById("current-date-text");
    const headerStreakText = document.getElementById("header-streak-text");
    const streakDaysDisplay = document.getElementById("streak-days-display");
    const btnIncrementStreak = document.getElementById("btn-increment-streak");
    const leafStreakBadge = document.getElementById("veg-leaf-streak-badge");

    const caloriesCurrentText = document.getElementById("dashboard-calories-current");
    const caloriesGoalText = document.getElementById("dashboard-calories-goal");
    const calorieRing = document.getElementById("dashboard-calorie-ring");
    
    const macroProteinCurrent = document.getElementById("macro-protein-current");
    const macroProteinGoal = document.getElementById("macro-protein-goal");
    const macroProteinBar = document.getElementById("macro-protein-bar");
    
    const macroCarbsCurrent = document.getElementById("macro-carbs-current");
    const macroCarbsGoal = document.getElementById("macro-carbs-goal");
    const macroCarbsBar = document.getElementById("macro-carbs-bar");
    
    const macroFatsCurrent = document.getElementById("macro-fats-current");
    const macroFatsGoal = document.getElementById("macro-fats-goal");
    const macroFatsBar = document.getElementById("macro-fats-bar");

    const waterCurrentText = document.getElementById("water-current-text");
    const waterCupsGrid = document.getElementById("water-cups-grid");
    const btnAddWater = document.getElementById("btn-add-water");
    const btnResetWater = document.getElementById("btn-reset-water");

    const recipeNameText = document.getElementById("recipe-name");
    const recipeDescText = document.getElementById("recipe-description");
    const recipeCalText = document.getElementById("recipe-cal");
    const recipeProText = document.getElementById("recipe-pro");
    const recipeCarbText = document.getElementById("recipe-carb");
    const btnNextRecipe = document.getElementById("btn-next-recipe");
    const btnCookRecipe = document.getElementById("btn-cook-recipe");

    const mealForm = document.getElementById("meal-logging-form");
    const mealInputName = document.getElementById("meal-input-name");
    const mealInputCalories = document.getElementById("meal-input-calories");
    const mealInputCategory = document.getElementById("meal-input-category");
    const mealInputProtein = document.getElementById("meal-input-protein");
    const mealInputCarbs = document.getElementById("meal-input-carbs");
    const mealInputFats = document.getElementById("meal-input-fats");
    
    const mealErrorName = document.getElementById("meal-error-name");
    const mealErrorCalories = document.getElementById("meal-error-calories");
    const mealErrorProtein = document.getElementById("meal-error-protein");
    const mealErrorCarbs = document.getElementById("meal-error-carbs");
    const mealErrorFats = document.getElementById("meal-error-fats");

    const foodLibrarySearch = document.getElementById("food-library-search");
    const foodLibraryItemsBox = document.getElementById("food-library-items-box");
    const loggedMealsList = document.getElementById("today-meal-logs-list");
    const loggedCountText = document.getElementById("diet-logged-count");
    const loggedTotalCalsText = document.getElementById("diet-log-total-cals");
    const btnClearAllMeals = document.getElementById("btn-clear-all-meals");

    const dietSubtabLibraryBtn = document.getElementById("diet-subtab-library-btn");
    const dietSubtabLogsBtn = document.getElementById("diet-subtab-logs-btn");
    const dietSubtabLibrary = document.getElementById("diet-subtab-library");
    const dietSubtabLogs = document.getElementById("diet-subtab-logs");

    const weeklyWorkoutGrid = document.getElementById("weekly-workout-grid");
    const workoutStatCompleted = document.getElementById("workout-stat-completed");
    const workoutStatCalories = document.getElementById("workout-stat-calories");
    const workoutStatMinutes = document.getElementById("workout-stat-minutes");
    const btnResetWeeklyWorkouts = document.getElementById("btn-reset-weekly-workouts");
    const btnTriggerCustomWorkout = document.getElementById("btn-trigger-custom-workout");

    const exerciseGuideTitle = document.getElementById("exercise-guide-title");
    const exerciseGuideMuscleBadge = document.getElementById("exercise-guide-muscle-badge");
    const exerciseGuideList = document.getElementById("exercise-guide-list");

    const workoutAdditionModal = document.getElementById("workout-addition-modal");
    const btnCloseWorkoutModal = document.getElementById("btn-close-workout-modal");
    const workoutForm = document.getElementById("workout-addition-form");
    const workoutDaySelect = document.getElementById("workout-day-select");
    const workoutNameInput = document.getElementById("workout-name-input");
    const workoutDurationInput = document.getElementById("workout-duration-input");
    const workoutIntensitySelect = document.getElementById("workout-intensity-select");
    
    const workoutErrorName = document.getElementById("workout-error-name");
    const workoutErrorDuration = document.getElementById("workout-error-duration");

    const sliderHeight = document.getElementById("slider-height");
    const sliderWeight = document.getElementById("slider-weight");
    const sliderAge = document.getElementById("slider-age");
    const lblValHeight = document.getElementById("lbl-val-height");
    const lblValWeight = document.getElementById("lbl-val-weight");
    const lblValAge = document.getElementById("lbl-val-age");
    
    const radioSexGroup = document.getElementsByName("calc-sex");
    const radioActivityGroup = document.getElementsByName("calc-activity");

    const calcBmiOutput = document.getElementById("calc-bmi-output");
    const calcBmrOutput = document.getElementById("calc-bmr-output");
    const calcTdeeOutput = document.getElementById("calc-tdee-output");
    const calcBmiStatusBox = document.getElementById("calc-bmi-status-box");
    
    const calcBmiPointerMarker = document.getElementById("calc-bmi-pointer-marker");
    const calcBmiPointerValue = document.getElementById("calc-bmi-pointer-value");
    
    const calcGoalTargetCalories = document.getElementById("calc-goal-target-calories");
    const btnSyncCalorieGoal = document.getElementById("btn-sync-calorie-goal");

    lucide.createIcons();

    function renderCurrentDate() {
        const options = { weekday: 'long', month: 'short', day: 'numeric' };
        const today = new Date();
        currentDateText.innerText = today.toLocaleDateString('en-US', options);
    }
    renderCurrentDate();

    function updateStateAndUI() {
        localStorage.setItem("aurafit_state", JSON.stringify(appState));
        renderDashboardStats();
        renderDietStats();
        renderWorkoutStats();
        updateChartData();
    }

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            
            navLinks.forEach(n => n.classList.remove("active"));
            
            link.classList.add("active");

            const activeTabId = link.getAttribute("data-tab");
            tabPanels.forEach(panel => {
                if (panel.id === activeTabId) {
                    panel.classList.add("active");
                } else {
                    panel.classList.remove("active");
                }
            });

            if (activeTabId === "dashboard-tab") {
                setTimeout(initializeChart, 100);
            }
        });
    });

    dietSubtabLibraryBtn.addEventListener("click", () => {
        dietSubtabLibraryBtn.style.color = "var(--primary)";
        dietSubtabLibraryBtn.style.borderColor = "var(--primary)";
        dietSubtabLibraryBtn.style.background = "rgba(16, 185, 129, 0.1)";

        dietSubtabLogsBtn.style.color = "var(--text-secondary)";
        dietSubtabLogsBtn.style.borderColor = "var(--border)";
        dietSubtabLogsBtn.style.background = "rgba(255, 255, 255, 0.05)";

        dietSubtabLibrary.style.display = "block";
        dietSubtabLogs.style.display = "none";
    });

    dietSubtabLogsBtn.addEventListener("click", () => {
        dietSubtabLogsBtn.style.color = "var(--primary)";
        dietSubtabLogsBtn.style.borderColor = "var(--primary)";
        dietSubtabLogsBtn.style.background = "rgba(16, 185, 129, 0.1)";

        dietSubtabLibraryBtn.style.color = "var(--text-secondary)";
        dietSubtabLibraryBtn.style.borderColor = "var(--border)";
        dietSubtabLibraryBtn.style.background = "rgba(255, 255, 255, 0.05)";

        dietSubtabLogs.style.display = "flex";
        dietSubtabLibrary.style.display = "none";
    });

    function renderDashboardStats() {
        
        let totalCals = 0;
        let totalPro = 0;
        let totalCarbs = 0;
        let totalFats = 0;

        appState.meals.forEach(meal => {
            totalCals += parseInt(meal.calories || 0);
            totalPro += parseInt(meal.protein || 0);
            totalCarbs += parseInt(meal.carbs || 0);
            totalFats += parseInt(meal.fats || 0);
        });

        caloriesCurrentText.innerText = totalCals.toLocaleString();
        caloriesGoalText.innerText = appState.caloriesGoal.toLocaleString();
        
        macroProteinCurrent.innerText = totalPro;
        macroProteinGoal.innerText = appState.macroProteinGoal;
        macroCarbsCurrent.innerText = totalCarbs;
        macroCarbsGoal.innerText = appState.macroCarbsGoal;
        macroFatsCurrent.innerText = totalFats;
        macroFatsGoal.innerText = appState.macroFatsGoal;

        const pPercentage = Math.min((totalPro / appState.macroProteinGoal) * 100, 100);
        const cPercentage = Math.min((totalCarbs / appState.macroCarbsGoal) * 100, 100);
        const fPercentage = Math.min((totalFats / appState.macroFatsGoal) * 100, 100);

        macroProteinBar.style.width = `${pPercentage}%`;
        macroCarbsBar.style.width = `${cPercentage}%`;
        macroFatsBar.style.width = `${fPercentage}%`;

        const ringPercentage = Math.min(totalCals / appState.caloriesGoal, 1);
        const offset = 376.99 - (ringPercentage * 376.99);
        calorieRing.style.strokeDashoffset = offset;

        waterCurrentText.innerText = appState.waterIntake.toFixed(1);
        const glassCups = document.querySelectorAll(".glass-cup");
        glassCups.forEach((cup, idx) => {
            if (appState.waterCups[idx]) {
                cup.classList.add("filled");
            } else {
                cup.classList.remove("filled");
            }
        });

        headerStreakText.innerText = `${appState.streak} Days Streak`;
        streakDaysDisplay.innerText = `${appState.streak} Days`;
        if (appState.streak > 0) {
            leafStreakBadge.classList.add("active");
        } else {
            leafStreakBadge.classList.remove("active");
        }

        const todayLog = appState.weightLog[appState.weightLog.length - 1];
        if (todayLog) {
            todayLog.calories = totalCals;
        }
    }

    btnIncrementStreak.addEventListener("click", () => {
        appState.streak += 1;

        leafStreakBadge.style.transform = "scale(1.3)";
        setTimeout(() => {
            leafStreakBadge.style.transform = "scale(1)";
        }, 300);

        updateStateAndUI();
    });

    const cups = waterCupsGrid.querySelectorAll(".glass-cup");
    cups.forEach(cup => {
        cup.addEventListener("click", () => {
            const idx = parseInt(cup.getAttribute("data-index"));
            appState.waterCups[idx] = !appState.waterCups[idx];

            let filledCups = 0;
            appState.waterCups.forEach(state => {
                if (state) filledCups++;
            });
            appState.waterIntake = filledCups * 0.25;

            cup.style.transform = "scale(1.15)";
            setTimeout(() => {
                cup.style.transform = "scale(1)";
            }, 200);

            updateStateAndUI();
        });
    });

    btnAddWater.addEventListener("click", () => {
        
        const firstUnfilledIndex = appState.waterCups.findIndex(cup => cup === false);
        if (firstUnfilledIndex !== -1) {
            appState.waterCups[firstUnfilledIndex] = true;
            appState.waterIntake += 0.25;

            const cupElement = waterCupsGrid.querySelector(`[data-index="${firstUnfilledIndex}"]`);
            if (cupElement) {
                cupElement.style.transform = "scale(1.2)";
                setTimeout(() => {
                    cupElement.style.transform = "scale(1)";
                }, 200);
            }
        } else {
            
            appState.waterIntake += 0.25;
        }
        updateStateAndUI();
    });

    btnResetWater.addEventListener("click", () => {
        appState.waterCups = Array(12).fill(false);
        appState.waterIntake = 0.0;
        updateStateAndUI();
    });

    function renderRecipeOfTheDay() {
        const recipe = fitnessRecipes[appState.recipeIndex];
        recipeNameText.innerText = recipe.name;
        recipeDescText.innerText = recipe.description;
        recipeCalText.innerText = `${recipe.calories} kcal`;
        recipeProText.innerText = `${recipe.protein}g Protein`;
        recipeCarbText.innerText = `${recipe.carbs}g Carbs`;
    }
    renderRecipeOfTheDay();

    btnNextRecipe.addEventListener("click", () => {
        appState.recipeIndex = (appState.recipeIndex + 1) % fitnessRecipes.length;

        const parentCard = recipeNameText.parentElement;
        parentCard.style.opacity = "0.6";
        setTimeout(() => {
            renderRecipeOfTheDay();
            parentCard.style.opacity = "1";
        }, 150);
    });

    btnCookRecipe.addEventListener("click", () => {
        const recipe = fitnessRecipes[appState.recipeIndex];
        const newMeal = {
            id: Date.now().toString(),
            name: recipe.name,
            calories: recipe.calories,
            protein: recipe.protein,
            carbs: recipe.carbs,
            fats: recipe.fats,
            category: "Lunch",
            timestamp: new Date().toISOString()
        };
        appState.meals.push(newMeal);

        showSuccessNotification(`Added "${recipe.name}" to lunch logs!`);
        updateStateAndUI();
    });

    function renderFoodLibrary(searchQuery = "") {
        foodLibraryItemsBox.innerHTML = "";
        const query = searchQuery.trim().toLowerCase();
        
        const filteredFoods = foodLibrarySeed.filter(food => 
            food.name.toLowerCase().includes(query)
        );

        if (filteredFoods.length === 0) {
            foodLibraryItemsBox.innerHTML = `
                <div style="text-align: center; color: var(--text-muted); padding: 2rem 0;">
                    <p>No high-protein veg food matches found.</p>
                </div>
            `;
            return;
        }

        filteredFoods.forEach(food => {
            const itemRow = document.createElement("div");
            itemRow.className = "food-item-row";
            itemRow.innerHTML = `
                <div class="food-info">
                    <h5>${food.name}</h5>
                    <p>Serving Size: ${food.unit}</p>
                    <div class="food-macros">
                        <span>P: <strong style="color: var(--primary);">${food.protein}g</strong></span> | 
                        <span>C: <strong style="color: var(--accent);">${food.carbs}g</strong></span> | 
                        <span>F: <strong style="color: var(--warning);">${food.fats}g</strong></span>
                    </div>
                </div>
                <div class="food-actions">
                    <span class="food-cal-badge">${food.calories} kcal</span>
                    <button class="btn-add-quick" title="Quick Add to Meal logs">
                        <i data-lucide="plus" width="16" height="16"></i>
                    </button>
                </div>
            `;

            const btnAdd = itemRow.querySelector(".btn-add-quick");
            btnAdd.addEventListener("click", () => {
                const newMeal = {
                    id: Date.now().toString(),
                    name: `${food.name} (${food.unit})`,
                    calories: food.calories,
                    protein: food.protein,
                    carbs: food.carbs,
                    fats: food.fats,
                    category: "Snack",
                    timestamp: new Date().toISOString()
                };
                appState.meals.push(newMeal);
                showSuccessNotification(`Logged ${food.name} successfully!`);
                updateStateAndUI();
            });

            foodLibraryItemsBox.appendChild(itemRow);
        });
        lucide.createIcons();
    }
    renderFoodLibrary();

    foodLibrarySearch.addEventListener("input", (e) => {
        renderFoodLibrary(e.target.value);
    });

    function renderDietStats() {
        loggedMealsList.innerHTML = "";
        
        let totalLoggedCals = 0;
        appState.meals.forEach(meal => {
            totalLoggedCals += parseInt(meal.calories || 0);
        });
        
        loggedCountText.innerText = appState.meals.length;
        loggedTotalCalsText.innerText = totalLoggedCals.toLocaleString();

        if (appState.meals.length === 0) {
            loggedMealsList.innerHTML = `
                <div style="text-align: center; color: var(--text-muted); padding: 4rem 0;">
                    <i data-lucide="coffee" width="36" height="36" style="margin-bottom: 0.75rem; opacity: 0.5;"></i>
                    <p>No meals logged for today. Fuel up clean!</p>
                </div>
            `;
            lucide.createIcons();
            return;
        }

        appState.meals.forEach(meal => {
            const mealItem = document.createElement("div");
            mealItem.className = "meal-log-item";
            mealItem.innerHTML = `
                <div>
                    <span style="font-size: 0.75rem; text-transform: uppercase; font-weight: 700; color: var(--primary); letter-spacing: 0.5px;">${meal.category}</span>
                    <h4 style="font-weight: 600; font-size: 1rem; color: var(--text-primary); margin: 0.15rem 0;">${meal.name}</h4>
                    <div style="display: flex; gap: 0.75rem; font-size: 0.75rem; color: var(--text-secondary);">
                        <span>Protein: <strong>${meal.protein || 0}g</strong></span>
                        <span>Carbs: <strong>${meal.carbs || 0}g</strong></span>
                        <span>Fats: <strong>${meal.fats || 0}g</strong></span>
                    </div>
                </div>
                <div style="display: flex; align-items: center; gap: 1rem;">
                    <span style="font-family: var(--font-heading); font-weight: 700; color: var(--text-primary);">${meal.calories} kcal</span>
                    <button class="btn-delete" title="Delete Log">
                        <i data-lucide="trash-2" width="16" height="16"></i>
                    </button>
                </div>
            `;

            const btnDel = mealItem.querySelector(".btn-delete");
            btnDel.addEventListener("click", () => {
                appState.meals = appState.meals.filter(m => m.id !== meal.id);
                updateStateAndUI();
            });

            loggedMealsList.appendChild(mealItem);
        });
        lucide.createIcons();
    }

    mealForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        let isValid = true;

        const mName = mealInputName.value.trim();
        if (mName.length < 3) {
            mealInputName.classList.add("input-error");
            mealErrorName.style.display = "block";
            isValid = false;
        } else {
            mealInputName.classList.remove("input-error");
            mealErrorName.style.display = "none";
        }

        const mCal = parseInt(mealInputCalories.value);
        if (isNaN(mCal) || mCal < 1 || mCal > 3000) {
            mealInputCalories.classList.add("input-error");
            mealErrorCalories.style.display = "block";
            isValid = false;
        } else {
            mealInputCalories.classList.remove("input-error");
            mealErrorCalories.style.display = "none";
        }

        const mPro = parseInt(mealInputProtein.value) || 0;
        if (mPro < 0 || mPro > 200) {
            mealInputProtein.classList.add("input-error");
            mealErrorProtein.style.display = "block";
            isValid = false;
        } else {
            mealInputProtein.classList.remove("input-error");
            mealErrorProtein.style.display = "none";
        }

        const mCarb = parseInt(mealInputCarbs.value) || 0;
        if (mCarb < 0 || mCarb > 400) {
            mealInputCarbs.classList.add("input-error");
            mealErrorCarbs.style.display = "block";
            isValid = false;
        } else {
            mealInputCarbs.classList.remove("input-error");
            mealErrorCarbs.style.display = "none";
        }

        const mFat = parseInt(mealInputFats.value) || 0;
        if (mFat < 0 || mFat > 150) {
            mealInputFats.classList.add("input-error");
            mealErrorFats.style.display = "block";
            isValid = false;
        } else {
            mealInputFats.classList.remove("input-error");
            mealErrorFats.style.display = "none";
        }

        if (!isValid) return;

        const newMeal = {
            id: Date.now().toString(),
            name: mName,
            calories: mCal,
            protein: mPro,
            carbs: mCarb,
            fats: mFat,
            category: mealInputCategory.value,
            timestamp: new Date().toISOString()
        };

        appState.meals.push(newMeal);
        mealForm.reset();
        
        showSuccessNotification(`Successfully logged custom meal: "${mName}"!`);
        updateStateAndUI();
    });

    btnClearAllMeals.addEventListener("click", () => {
        appState.meals = [];
        updateStateAndUI();
    });

    function renderWorkoutStats() {
        weeklyWorkoutGrid.innerHTML = "";
        
        let completedCount = 0;
        let totalCalsBurned = 0;
        let totalDurationMinutes = 0;

        const dayNamesList = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
        const currentDayName = dayNamesList[new Date().getDay()];

        appState.weeklyWorkouts.forEach(workout => {
            const card = document.createElement("div");
            card.className = `glass-panel workout-day-card ${workout.completed ? 'completed' : ''} ${workout.day === currentDayName ? 'today' : ''} ${workout.day === selectedWorkoutDay ? 'selected' : ''}`;
            
            card.innerHTML = `
                <div class="day-name">${workout.day === currentDayName ? 'Today' : workout.day}</div>
                <div class="day-workout-details">
                    <div class="day-workout-title">${workout.name}</div>
                    <div class="day-workout-meta">${workout.duration} mins | ${workout.intensity}</div>
                    <div class="day-workout-meta" style="color: var(--primary); font-weight: 700; margin-top: 2px;">${workout.calories} kcal</div>
                </div>
                <div class="workout-complete-toggle">
                    <button class="btn-complete-workout">
                        <i data-lucide="${workout.completed ? 'check-circle' : 'circle'}" width="14" height="14"></i>
                        <span>${workout.completed ? 'Completed' : 'Complete'}</span>
                    </button>
                </div>
            `;

            card.addEventListener("click", (e) => {
                if (e.target.closest(".btn-complete-workout")) return;
                
                selectedWorkoutDay = workout.day;
                card.style.transform = "scale(0.97)";
                setTimeout(() => {
                    card.style.transform = "scale(1)";
                    renderWorkoutStats();
                }, 100);
            });

            const btnComplete = card.querySelector(".btn-complete-workout");
            btnComplete.addEventListener("click", (e) => {
                e.stopPropagation();
                workout.completed = !workout.completed;

                if (workout.completed) {
                    card.style.transform = "scale(1.05)";
                    setTimeout(() => {
                        card.style.transform = "scale(1)";
                    }, 250);
                }

                updateStateAndUI();
            });

            weeklyWorkoutGrid.appendChild(card);

            if (workout.completed) {
                completedCount++;
                totalCalsBurned += parseInt(workout.calories || 0);
                totalDurationMinutes += parseInt(workout.duration || 0);
            }
        });

        workoutStatCompleted.innerText = completedCount;
        workoutStatCalories.innerText = totalCalsBurned.toLocaleString();
        workoutStatMinutes.innerText = totalDurationMinutes;

        renderExerciseGuide();
        
        lucide.createIcons();
    }

    function renderExerciseGuide() {
        if (!exerciseGuideTitle || !exerciseGuideMuscleBadge || !exerciseGuideList) return;

        const exercises = workoutExercises[selectedWorkoutDay] || [];

        let targetText = "Core & Abs";
        if (selectedWorkoutDay === "Monday" || selectedWorkoutDay === "Thursday") {
            exerciseGuideTitle.innerText = `Chest & Triceps â€“ ${selectedWorkoutDay}'s Routine`;
            targetText = "Chest, Triceps";
            exerciseGuideMuscleBadge.style.background = "rgba(16, 185, 129, 0.15)";
            exerciseGuideMuscleBadge.style.color = "var(--primary)";
            exerciseGuideMuscleBadge.style.borderColor = "rgba(16, 185, 129, 0.3)";
        } else if (selectedWorkoutDay === "Tuesday" || selectedWorkoutDay === "Friday") {
            exerciseGuideTitle.innerText = `Back & Biceps â€“ ${selectedWorkoutDay}'s Routine`;
            targetText = "Back, Biceps";
            exerciseGuideMuscleBadge.style.background = "rgba(20, 184, 166, 0.15)";
            exerciseGuideMuscleBadge.style.color = "var(--accent)";
            exerciseGuideMuscleBadge.style.borderColor = "rgba(20, 184, 166, 0.3)";
        } else if (selectedWorkoutDay === "Wednesday") {
            exerciseGuideTitle.innerText = "Legs & Shoulders â€“ Wednesday's Routine";
            targetText = "Legs, Shoulders";
            exerciseGuideMuscleBadge.style.background = "rgba(245, 158, 11, 0.15)";
            exerciseGuideMuscleBadge.style.color = "var(--warning)";
            exerciseGuideMuscleBadge.style.borderColor = "rgba(245, 158, 11, 0.3)";
        } else if (selectedWorkoutDay === "Saturday") {
            exerciseGuideTitle.innerText = "Arms Day â€“ Saturday's Routine";
            targetText = "Biceps, Triceps, Forearms";
            exerciseGuideMuscleBadge.style.background = "rgba(59, 130, 246, 0.15)";
            exerciseGuideMuscleBadge.style.color = "var(--info)";
            exerciseGuideMuscleBadge.style.borderColor = "rgba(59, 130, 246, 0.3)";
        } else {
            exerciseGuideTitle.innerText = "Core Workout â€“ Sunday's Routine";
            targetText = "Abs, Obliques & Deep Core";
            exerciseGuideMuscleBadge.style.background = "rgba(239, 68, 68, 0.15)";
            exerciseGuideMuscleBadge.style.color = "var(--danger)";
            exerciseGuideMuscleBadge.style.borderColor = "rgba(239, 68, 68, 0.3)";
        }
        
        exerciseGuideMuscleBadge.innerText = `Target: ${targetText}`;

        exerciseGuideList.innerHTML = "";
        
        if (exercises.length === 0) {
            exerciseGuideList.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; color: var(--text-muted); padding: 3rem 0;">
                    <p>No predefined exercises found for this custom day.</p>
                </div>
            `;
            return;
        }

        exercises.forEach(ex => {
            const exCard = document.createElement("div");
            exCard.className = "exercise-card glass-panel";
            exCard.innerHTML = `
                <div class="exercise-header">
                    <span class="exercise-type ${ex.type}">${ex.type}</span>
                    <span class="exercise-target">${ex.target}</span>
                </div>
                <h4 class="exercise-name" style="margin: 0.25rem 0; font-size: 1rem; font-weight: 700; color: var(--text-primary);">${ex.name}</h4>
                <div class="exercise-sets" style="margin-bottom: 0.4rem;">
                    <i data-lucide="target" width="14" height="14"></i>
                    <span>${ex.sets}</span>
                </div>
                <p class="exercise-desc" style="margin: 0; font-size: 0.8rem; line-height: 1.4; color: var(--text-secondary);">${ex.description}</p>
            `;
            exerciseGuideList.appendChild(exCard);
        });
        
        lucide.createIcons();
    }

    btnResetWeeklyWorkouts.addEventListener("click", () => {
        appState.weeklyWorkouts = defaultWorkouts.map(w => ({ ...w, completed: false }));
        updateStateAndUI();
    });

    btnTriggerCustomWorkout.addEventListener("click", () => {
        workoutAdditionModal.classList.add("active");
    });

    btnCloseWorkoutModal.addEventListener("click", () => {
        workoutAdditionModal.classList.remove("active");
        workoutForm.reset();
    });

    workoutForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        let isValid = true;
        const wName = workoutNameInput.value.trim();
        const wDuration = parseInt(workoutDurationInput.value);

        if (wName.length < 3) {
            workoutNameInput.classList.add("input-error");
            workoutErrorName.style.display = "block";
            isValid = false;
        } else {
            workoutNameInput.classList.remove("input-error");
            workoutErrorName.style.display = "none";
        }

        if (isNaN(wDuration) || wDuration < 5 || wDuration > 300) {
            workoutDurationInput.classList.add("input-error");
            workoutErrorDuration.style.display = "block";
            isValid = false;
        } else {
            workoutDurationInput.classList.remove("input-error");
            workoutErrorDuration.style.display = "none";
        }

        if (!isValid) return;

        let multiplier = 7; 
        const intensity = workoutIntensitySelect.value;
        if (intensity === "light") multiplier = 4;
        else if (intensity === "vigorous") multiplier = 11;

        const wCalories = wDuration * multiplier;
        const targetDay = workoutDaySelect.value;

        const dayIdx = appState.weeklyWorkouts.findIndex(w => w.day === targetDay);
        if (dayIdx !== -1) {
            appState.weeklyWorkouts[dayIdx] = {
                day: targetDay,
                name: wName,
                duration: wDuration,
                intensity: intensity,
                calories: wCalories,
                completed: false
            };
        }

        workoutAdditionModal.classList.remove("active");
        workoutForm.reset();
        
        showSuccessNotification(`Custom training plan created for ${targetDay}!`);
        updateStateAndUI();
    });

    function handleCalculatorInput() {
        const height = parseInt(sliderHeight.value);
        const weight = parseInt(sliderWeight.value);
        const age = parseInt(sliderAge.value);

        lblValHeight.innerText = height;
        lblValWeight.innerText = weight;
        lblValAge.innerText = age;

        const heightMeters = height / 100;
        const bmi = weight / (heightMeters * heightMeters);
        calcBmiOutput.innerText = bmi.toFixed(1);
        calcBmiPointerValue.innerText = bmi.toFixed(1);

        const minScale = 15;
        const maxScale = 35;
        const pointerPercent = Math.max(Math.min(((bmi - minScale) / (maxScale - minScale)) * 100, 100), 0);
        calcBmiPointerMarker.style.left = `${pointerPercent}%`;

        let verdict = "";
        let themeColor = "#10b981"; 
        if (bmi < 18.5) {
            verdict = "Body Mass Index: Underweight";
            themeColor = "#3b82f6"; 
        } else if (bmi >= 18.5 && bmi < 25) {
            verdict = "Body Mass Index: Healthy Weight";
            themeColor = "#10b981"; 
        } else if (bmi >= 25 && bmi < 30) {
            verdict = "Body Mass Index: Overweight";
            themeColor = "#f59e0b"; 
        } else {
            verdict = "Body Mass Index: Obese Range";
            themeColor = "#ef4444"; 
        }
        calcBmiStatusBox.innerText = verdict;
        calcBmiStatusBox.style.color = themeColor;
        calcBmiStatusBox.style.borderColor = themeColor;
        calcBmiStatusBox.style.background = `rgba(${verdict.includes("Healthy") ? "16, 185, 129" : verdict.includes("Underweight") ? "59, 130, 246" : verdict.includes("Overweight") ? "245, 158, 11" : "239, 68, 68"}, 0.06)`;

        let sex = "male";
        for (let i = 0; i < radioSexGroup.length; i++) {
            if (radioSexGroup[i].checked) {
                sex = radioSexGroup[i].value;
                break;
            }
        }

        let bmr = 0;
        if (sex === "female") {
            bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
        } else {
            bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5; 
        }
        calcBmrOutput.innerText = Math.round(bmr).toLocaleString();

        let activity = "sedentary";
        for (let i = 0; i < radioActivityGroup.length; i++) {
            if (radioActivityGroup[i].checked) {
                activity = radioActivityGroup[i].value;
                break;
            }
        }

        let factor = 1.2;
        if (activity === "light") factor = 1.375;
        else if (activity === "moderate") factor = 1.55;
        else if (activity === "very") factor = 1.725;

        const tdee = bmr * factor;
        calcTdeeOutput.innerText = Math.round(tdee).toLocaleString();

        calcGoalTargetCalories.value = Math.round(tdee - 300); 
    }

    sliderHeight.addEventListener("input", handleCalculatorInput);
    sliderWeight.addEventListener("input", handleCalculatorInput);
    sliderAge.addEventListener("input", handleCalculatorInput);
    radioSexGroup.forEach(radio => radio.addEventListener("change", handleCalculatorInput));
    radioActivityGroup.forEach(radio => radio.addEventListener("change", handleCalculatorInput));

    handleCalculatorInput();

    btnSyncCalorieGoal.addEventListener("click", () => {
        const value = parseInt(calcGoalTargetCalories.value);
        if (!isNaN(value) && value > 500 && value < 6000) {
            appState.caloriesGoal = value;

            appState.macroProteinGoal = Math.round((value * 0.25) / 4); 
            appState.macroCarbsGoal = Math.round((value * 0.45) / 4);   
            appState.macroFatsGoal = Math.round((value * 0.30) / 9);    

            showSuccessNotification(`Daily targets updated to ${value} kcal!`);
            updateStateAndUI();

            const btnDash = document.getElementById("nav-dashboard");
            if (btnDash) btnDash.click();
        } else {
            calcGoalTargetCalories.classList.add("input-error");
            setTimeout(() => calcGoalTargetCalories.classList.remove("input-error"), 1500);
        }
    });

    function initializeChart() {
        const ctx = document.getElementById("weightCalorieChart");
        if (!ctx) return;

        if (progressChartInstance) {
            progressChartInstance.destroy();
        }

        const chartCtx = ctx.getContext('2d');
        const calGradient = chartCtx.createLinearGradient(0, 0, 0, 280);
        calGradient.addColorStop(0, 'rgba(16, 185, 129, 0.25)');
        calGradient.addColorStop(1, 'rgba(16, 185, 129, 0)');

        const weightGradient = chartCtx.createLinearGradient(0, 0, 0, 280);
        weightGradient.addColorStop(0, 'rgba(20, 184, 166, 0.2)');
        weightGradient.addColorStop(1, 'rgba(20, 184, 166, 0)');

        const labels = appState.weightLog.map(log => log.date);
        const caloriesData = appState.weightLog.map(log => log.calories);
        const weightData = appState.weightLog.map(log => log.weight);

        progressChartInstance = new Chart(chartCtx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Calories Consumed (kcal)',
                        data: caloriesData,
                        yAxisID: 'yCal',
                        borderColor: '#10b981',
                        borderWidth: 3,
                        pointBackgroundColor: '#10b981',
                        pointHoverRadius: 6,
                        backgroundColor: calGradient,
                        fill: true,
                        tension: 0.4
                    },
                    {
                        label: 'Weight Tracked (kg)',
                        data: weightData,
                        yAxisID: 'yWeight',
                        borderColor: '#14b8a6',
                        borderWidth: 2,
                        borderDash: [5, 5],
                        pointBackgroundColor: '#14b8a6',
                        pointHoverRadius: 6,
                        backgroundColor: weightGradient,
                        fill: true,
                        tension: 0.4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        labels: {
                            color: '#94a3b8',
                            font: { family: 'Plus Jakarta Sans', size: 11, weight: '500' }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(8, 12, 22, 0.95)',
                        borderColor: 'rgba(16, 185, 129, 0.3)',
                        borderWidth: 1,
                        titleColor: '#f8fafc',
                        bodyColor: '#e2e8f0',
                        padding: 10
                    }
                },
                scales: {
                    x: {
                        grid: { color: 'rgba(255, 255, 255, 0.04)' },
                        ticks: { color: '#94a3b8', font: { family: 'Plus Jakarta Sans' } }
                    },
                    yCal: {
                        type: 'linear',
                        position: 'left',
                        grid: { color: 'rgba(255, 255, 255, 0.04)' },
                        ticks: { color: '#10b981', font: { family: 'Plus Jakarta Sans' } },
                        title: { display: true, text: 'Calories (kcal)', color: '#10b981' }
                    },
                    yWeight: {
                        type: 'linear',
                        position: 'right',
                        grid: { display: false },
                        ticks: { color: '#14b8a6', font: { family: 'Plus Jakarta Sans' } },
                        title: { display: true, text: 'Weight (kg)', color: '#14b8a6' }
                    }
                }
            }
        });
    }

    function updateChartData() {
        if (!progressChartInstance) return;

        let totalCals = 0;
        appState.meals.forEach(meal => {
            totalCals += parseInt(meal.calories || 0);
        });

        appState.weightLog[appState.weightLog.length - 1].calories = totalCals;
        
        progressChartInstance.data.datasets[0].data = appState.weightLog.map(log => log.calories);
        progressChartInstance.data.datasets[1].data = appState.weightLog.map(log => log.weight);
        progressChartInstance.update();
    }

    initializeChart();

    function showSuccessNotification(message) {
        const toast = document.createElement("div");
        toast.style.position = "fixed";
        toast.style.bottom = "2rem";
        toast.style.right = "2rem";
        toast.style.background = "rgba(10, 16, 30, 0.95)";
        toast.style.color = "var(--text-primary)";
        toast.style.border = "1px solid var(--primary)";
        toast.style.borderRadius = "12px";
        toast.style.padding = "1rem 1.5rem";
        toast.style.boxShadow = "0 10px 25px rgba(0, 0, 0, 0.5), 0 0 15px rgba(16, 185, 129, 0.2)";
        toast.style.backdropFilter = "blur(10px)";
        toast.style.zIndex = "9999";
        toast.style.display = "flex";
        toast.style.alignItems = "center";
        toast.style.gap = "0.75rem";
        toast.style.animation = "fadeIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards";
        
        toast.innerHTML = `
            <div style="width: 24px; height: 24px; border-radius: 50%; background: rgba(16, 185, 129, 0.15); display:flex; align-items:center; justify-content:center; color: var(--primary);">
                <i data-lucide="check" width="14" height="14"></i>
            </div>
            <span style="font-size: 0.9rem; font-weight: 600;">${message}</span>
        `;
        
        document.body.appendChild(toast);
        lucide.createIcons();

        setTimeout(() => {
            toast.style.animation = "fadeIn 0.3s ease reverse forwards";
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, 3000);
    }

    const loginOverlay = document.getElementById("login-overlay");
    const loginForm = document.getElementById("login-onboarding-form");
    const inputLoginName = document.getElementById("login-name");
    const inputLoginHeight = document.getElementById("login-height");
    const inputLoginWeight = document.getElementById("login-weight");
    const inputLoginSex = document.getElementById("login-sex");
    const inputLoginCalories = document.getElementById("login-calories");
    const btnLogout = document.getElementById("btn-logout");

    const errLoginName = document.getElementById("login-error-name");
    const errLoginHeight = document.getElementById("login-error-height");
    const errLoginWeight = document.getElementById("login-error-weight");
    const errLoginCalories = document.getElementById("login-error-calories");

    function syncUserProfileToDashboard() {
        if (!appState.isLoggedIn) return;

        const userNameText = document.getElementById("sidebar-user-name");
        const userBadgeText = document.getElementById("sidebar-user-badge");
        if (userNameText) {
            userNameText.innerText = appState.userProfile.name;
        }
        if (userBadgeText && appState.userProfile.name) {
            userBadgeText.innerText = appState.userProfile.name.charAt(0).toUpperCase();
        }

        const greetingTitle = document.getElementById("greeting-title");
        const greetingSubtitle = document.getElementById("greeting-subtitle");
        if (greetingTitle) {
            greetingTitle.innerText = `Hello, ${appState.userProfile.name}!`;
        }
        if (greetingSubtitle) {
            greetingSubtitle.innerText = `Ready to push your limits and crush your goals today?`;
        }

        if (sliderHeight && sliderWeight && sliderAge) {
            sliderHeight.value = appState.userProfile.height;
            sliderWeight.value = appState.userProfile.weight;

            if (lblValHeight) lblValHeight.innerText = appState.userProfile.height;
            if (lblValWeight) lblValWeight.innerText = appState.userProfile.weight;

            handleCalculatorInput();
        }
    }

    function checkOnboardingState() {
        if (appState.isLoggedIn) {
            if (loginOverlay) loginOverlay.classList.remove("active");
            syncUserProfileToDashboard();
        } else {
            if (loginOverlay) loginOverlay.classList.add("active");
        }
    }

    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            let isValid = true;
            const nameVal = inputLoginName.value.trim();
            const heightVal = parseInt(inputLoginHeight.value);
            const weightVal = parseInt(inputLoginWeight.value);
            const caloriesVal = parseInt(inputLoginCalories.value);

            if (nameVal.length < 2) {
                inputLoginName.classList.add("input-error");
                if (errLoginName) errLoginName.style.display = "block";
                isValid = false;
            } else {
                inputLoginName.classList.remove("input-error");
                if (errLoginName) errLoginName.style.display = "none";
            }

            if (isNaN(heightVal) || heightVal < 100 || heightVal > 220) {
                inputLoginHeight.classList.add("input-error");
                if (errLoginHeight) errLoginHeight.style.display = "block";
                isValid = false;
            } else {
                inputLoginHeight.classList.remove("input-error");
                if (errLoginHeight) errLoginHeight.style.display = "none";
            }

            if (isNaN(weightVal) || weightVal < 30 || weightVal > 180) {
                inputLoginWeight.classList.add("input-error");
                if (errLoginWeight) errLoginWeight.style.display = "block";
                isValid = false;
            } else {
                inputLoginWeight.classList.remove("input-error");
                if (errLoginWeight) errLoginWeight.style.display = "none";
            }

            if (isNaN(caloriesVal) || caloriesVal < 1000 || caloriesVal > 5000) {
                inputLoginCalories.classList.add("input-error");
                if (errLoginCalories) errLoginCalories.style.display = "block";
                isValid = false;
            } else {
                inputLoginCalories.classList.remove("input-error");
                if (errLoginCalories) errLoginCalories.style.display = "none";
            }

            if (!isValid) return;

            appState.userProfile = {
                name: nameVal,
                sex: inputLoginSex.value,
                height: heightVal,
                weight: weightVal
            };
            appState.caloriesGoal = caloriesVal;

            appState.macroProteinGoal = Math.round((caloriesVal * 0.25) / 4); 
            appState.macroCarbsGoal = Math.round((caloriesVal * 0.45) / 4);   
            appState.macroFatsGoal = Math.round((caloriesVal * 0.30) / 9);

            if (appState.weightLog && appState.weightLog.length > 0) {
                appState.weightLog[appState.weightLog.length - 1].weight = weightVal;
            }

            appState.isLoggedIn = true;

            if (loginOverlay) loginOverlay.classList.add("fade-out-scale");
            
            showSuccessNotification(`Welcome, ${nameVal}! Active profile created successfully.`);
            
            setTimeout(() => {
                if (loginOverlay) {
                    loginOverlay.classList.remove("active");
                    loginOverlay.classList.remove("fade-out-scale");
                }
                updateStateAndUI();
                syncUserProfileToDashboard();
            }, 600);
        });
    }

    if (btnLogout) {
        btnLogout.addEventListener("click", () => {
            if (confirm("Are you sure you want to log out? This will reset your local profile data.")) {
                appState.isLoggedIn = false;
                appState.userProfile = {
                    name: "",
                    sex: "male",
                    height: 172,
                    weight: 68
                };

                if (inputLoginName) inputLoginName.value = "";
                if (inputLoginHeight) inputLoginHeight.value = "172";
                if (inputLoginWeight) inputLoginWeight.value = "68";
                if (inputLoginCalories) inputLoginCalories.value = "2000";

                updateStateAndUI();
                checkOnboardingState();
                
                showSuccessNotification("Logged out successfully! Please re-onboard.");
            }
        });
    }

    checkOnboardingState();

    updateStateAndUI();
});
