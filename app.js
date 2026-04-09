const STORAGE_KEY = "macro-muse-state";

const scannedFoods = {
  "049000028911": {
    name: "Fairlife Core Power Elite",
    calories: 230,
    protein: 42,
    carbs: 9,
    fat: 3.5,
  },
  "022000286638": {
    name: "Quest Protein Bar Chocolate Chip Cookie Dough",
    calories: 190,
    protein: 21,
    carbs: 22,
    fat: 8,
  },
  "030000569554": {
    name: "Gatorade Zero Berry",
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
  },
  "073762806450": {
    name: "Chobani Complete Vanilla Shake",
    calories: 170,
    protein: 20,
    carbs: 3,
    fat: 3,
  },
  "fage yogurt": {
    name: "Fage Total 0% Greek Yogurt",
    calories: 90,
    protein: 18,
    carbs: 5,
    fat: 0,
  },
  "fairlife protein shake": {
    name: "Fairlife Nutrition Plan Shake",
    calories: 150,
    protein: 30,
    carbs: 4,
    fat: 2.5,
  },
  "oikos triple zero": {
    name: "Oikos Triple Zero Vanilla Yogurt",
    calories: 90,
    protein: 15,
    carbs: 7,
    fat: 0,
  },
};

const mealLibrary = {
  balanced: {
    "fat-loss": [
      {
        title: "Berry Protein Oats",
        description: "Rolled oats, vanilla protein, chia, berries, and almond butter.",
        macros: "420 kcal • 32g protein • 46g carbs • 12g fat",
      },
      {
        title: "Chicken Grain Bowl",
        description: "Chicken breast, quinoa, cucumber, feta, greens, and lemon tahini.",
        macros: "540 kcal • 45g protein • 43g carbs • 18g fat",
      },
      {
        title: "Salmon Sweet Potato Plate",
        description: "Roasted salmon with sweet potato wedges and broccolini.",
        macros: "610 kcal • 42g protein • 38g carbs • 28g fat",
      },
    ],
    default: [
      {
        title: "Egg and Avocado Toast",
        description: "Two eggs, sourdough, avocado, chili flakes, and fruit.",
        macros: "510 kcal • 24g protein • 42g carbs • 26g fat",
      },
      {
        title: "Turkey Rice Skillet",
        description: "Lean turkey, jasmine rice, peppers, onions, and avocado.",
        macros: "640 kcal • 44g protein • 58g carbs • 22g fat",
      },
      {
        title: "Yogurt Crunch Cup",
        description: "Greek yogurt with granola, honey, and walnuts.",
        macros: "390 kcal • 26g protein • 34g carbs • 15g fat",
      },
    ],
  },
  "high-protein": {
    default: [
      {
        title: "Cottage Cheese Power Bowl",
        description: "Cottage cheese, berries, hemp hearts, and almonds.",
        macros: "360 kcal • 34g protein • 18g carbs • 16g fat",
      },
      {
        title: "Steak Burrito Bowl",
        description: "Lean steak, rice, black beans, salsa, and crunchy romaine.",
        macros: "680 kcal • 52g protein • 55g carbs • 24g fat",
      },
      {
        title: "Chicken Pesto Pasta",
        description: "Protein pasta with grilled chicken, spinach, and pesto.",
        macros: "590 kcal • 49g protein • 47g carbs • 21g fat",
      },
    ],
  },
  keto: {
    default: [
      {
        title: "Loaded Egg Scramble",
        description: "Eggs, turkey sausage, spinach, cheddar, and avocado.",
        macros: "530 kcal • 34g protein • 9g carbs • 39g fat",
      },
      {
        title: "Garlic Butter Chicken",
        description: "Chicken thighs with cauliflower mash and green beans.",
        macros: "620 kcal • 41g protein • 12g carbs • 42g fat",
      },
      {
        title: "Salmon Caesar Lettuce Cups",
        description: "Salmon tossed with Parmesan Caesar dressing in romaine leaves.",
        macros: "480 kcal • 35g protein • 8g carbs • 33g fat",
      },
    ],
  },
  vegan: {
    default: [
      {
        title: "Tofu Sunrise Wrap",
        description: "Scrambled tofu, black beans, salsa, spinach, and tortilla.",
        macros: "440 kcal • 27g protein • 42g carbs • 16g fat",
      },
      {
        title: "Lentil Tahini Bowl",
        description: "Lentils, roasted carrots, farro, kale, and tahini drizzle.",
        macros: "560 kcal • 25g protein • 62g carbs • 18g fat",
      },
      {
        title: "Peanut Tempeh Noodles",
        description: "Rice noodles, tempeh, edamame, cabbage, and peanut sauce.",
        macros: "640 kcal • 33g protein • 58g carbs • 26g fat",
      },
    ],
  },
  mediterranean: {
    default: [
      {
        title: "Greek Yogurt Fruit Plate",
        description: "Greek yogurt with figs, pistachios, and orange blossom honey.",
        macros: "400 kcal • 28g protein • 29g carbs • 18g fat",
      },
      {
        title: "Mediterranean Tuna Pita",
        description: "Tuna, olive oil yogurt dressing, tomato, olives, and pita.",
        macros: "520 kcal • 39g protein • 36g carbs • 21g fat",
      },
      {
        title: "Herb Chicken Couscous",
        description: "Lemon herb chicken with couscous and chopped cucumber salad.",
        macros: "610 kcal • 46g protein • 52g carbs • 19g fat",
      },
    ],
  },
};

const defaultState = {
  goals: {
    goal: "fat-loss",
    diet: "balanced",
    heightCm: "",
    weightLb: "",
    ...calculateTargets({ goal: "fat-loss", weightLb: 170, heightCm: 175 }),
    generated: false,
  },
  entries: [
    { id: 1, name: "Greek yogurt bowl", calories: 320, protein: 28, carbs: 24, fat: 10 },
    { id: 2, name: "Chicken rice lunch", calories: 610, protein: 46, carbs: 58, fat: 16 },
  ],
  premium: false,
};

const goalForm = document.querySelector("#goalForm");
const entryForm = document.querySelector("#entryForm");
const goalSelect = document.querySelector("#goalSelect");
const dietSelect = document.querySelector("#dietSelect");
const heightInput = document.querySelector("#heightInput");
const weightInput = document.querySelector("#weightInput");
const goalPreview = document.querySelector("#goalPreview");
const entryList = document.querySelector("#entryList");
const summaryMetrics = document.querySelector("#summaryMetrics");
const premiumToggle = document.querySelector("#premiumToggle");
const subscribeButton = document.querySelector("#subscribeButton");
const heroSubscribeButton = document.querySelector("#heroSubscribeButton");
const premiumCallout = document.querySelector("#premiumCallout");
const mealPlan = document.querySelector("#mealPlan");
const entryTemplate = document.querySelector("#entryTemplate");
const scanForm = document.querySelector("#scanForm");
const scanInput = document.querySelector("#scanInput");
const scanResult = document.querySelector("#scanResult");
const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");
const dashboardFocus = document.querySelector("#dashboardFocus");
const dashboardCopy = document.querySelector("#dashboardCopy");

let state = loadState();

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    return structuredClone(defaultState);
  }

  try {
    const parsed = JSON.parse(saved);
    return {
      ...structuredClone(defaultState),
      ...parsed,
      goals: {
        ...structuredClone(defaultState).goals,
        ...parsed.goals,
      },
    };
  } catch (error) {
    console.warn("Unable to load saved data, using defaults.", error);
    return structuredClone(defaultState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function roundToNearest(value, step = 5) {
  return Math.round(value / step) * step;
}

function calculateTargets({ goal, weightLb, heightCm }) {
  const weightKg = weightLb * 0.453592;
  const baseCalories = weightKg * 22 + heightCm * 4;
  const goalAdjustments = {
    "fat-loss": -320,
    maintain: 0,
    "muscle-gain": 260,
    performance: 180,
  };
  const proteinMultiplier = {
    "fat-loss": 1.05,
    maintain: 0.9,
    "muscle-gain": 1,
    performance: 0.95,
  };
  const fatMultiplier = {
    "fat-loss": 0.3,
    maintain: 0.35,
    "muscle-gain": 0.34,
    performance: 0.32,
  };

  const calories = Math.max(1200, roundToNearest(baseCalories + goalAdjustments[goal], 10));
  const protein = Math.max(90, Math.round(weightLb * proteinMultiplier[goal]));
  const fat = Math.max(35, Math.round(weightLb * fatMultiplier[goal]));
  const carbCalories = calories - protein * 4 - fat * 9;
  const carbs = Math.max(70, Math.round(carbCalories / 4));

  return { calories, protein, carbs, fat };
}

function getGoalExplanation(goal) {
  const explanations = {
    "fat-loss": "Higher protein and a calorie deficit to support fat loss while holding onto muscle.",
    maintain: "Balanced macros to keep your bodyweight steady and energy stable.",
    "muscle-gain": "A calorie surplus with strong protein support to help build size and recover.",
    performance: "Extra carbs for training output, recovery, and overall athletic energy.",
  };
  return explanations[goal];
}

function animateNumber(target, endValue, suffix = "") {
  const startValue = Number(target.dataset.value || 0);
  const duration = 600;
  const startTime = performance.now();

  function frame(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - (1 - progress) ** 3;
    const value = Math.round(startValue + (endValue - startValue) * eased);
    target.textContent = `${value}${suffix}`;
    if (progress < 1) {
      requestAnimationFrame(frame);
    } else {
      target.dataset.value = String(endValue);
    }
  }

  requestAnimationFrame(frame);
}

function applyPreset(goalKey) {
  const targets = calculateTargets({
    goal: goalKey,
    heightCm: Number(heightInput.value || state.goals.heightCm || 175),
    weightLb: Number(weightInput.value || state.goals.weightLb || 170),
  });
  renderGoalPreview({
    goal: goalKey,
    diet: dietSelect.value,
    heightCm: Number(heightInput.value || state.goals.heightCm || 0),
    weightLb: Number(weightInput.value || state.goals.weightLb || 0),
    generated: false,
    ...targets,
  });
}

function getTotals() {
  return state.entries.reduce(
    (totals, entry) => {
      totals.calories += entry.calories;
      totals.protein += entry.protein;
      totals.carbs += entry.carbs;
      totals.fat += entry.fat;
      return totals;
    },
    { calories: 0, protein: 0, carbs: 0, fat: 0 },
  );
}

function getRemainingLabel(current, goal, suffix) {
  const remaining = goal - current;
  if (remaining > 0) return `${remaining}${suffix} remaining`;
  if (remaining === 0) return "Target reached";
  return `${Math.abs(remaining)}${suffix} over`;
}

function renderSummary() {
  const totals = getTotals();
  const metrics = [
    { key: "calories", label: "Calories", suffix: " kcal" },
    { key: "protein", label: "Protein", suffix: "g" },
    { key: "carbs", label: "Carbs", suffix: "g" },
    { key: "fat", label: "Fat", suffix: "g" },
  ];

  summaryMetrics.innerHTML = "";

  metrics.forEach((metric, index) => {
    const goalValue = state.goals[metric.key];
    const currentValue = totals[metric.key];
    const progressValue = goalValue ? Math.min((currentValue / goalValue) * 100, 100) : 0;

    const wrapper = document.createElement("article");
    wrapper.className = "metric";
    wrapper.style.animationDelay = `${index * 80}ms`;

    wrapper.innerHTML = `
      <div class="metric-head">
        <span class="eyebrow">${metric.label}</span>
        <strong data-value="0">0${metric.suffix}</strong>
      </div>
      <p class="metric-subtext">${getRemainingLabel(currentValue, goalValue, metric.suffix)}</p>
      <div class="progress-track">
        <span class="progress-fill" style="--progress:${progressValue}"></span>
      </div>
    `;

    summaryMetrics.appendChild(wrapper);
    animateNumber(wrapper.querySelector("strong"), currentValue, metric.suffix);
  });
}

function renderEntries() {
  entryList.innerHTML = "";

  if (!state.entries.length) {
    const empty = document.createElement("div");
    empty.className = "locked-state";
    empty.innerHTML = `
      <strong>No meals logged yet.</strong>
      <p>Add your first meal to start building your daily macro story.</p>
    `;
    entryList.appendChild(empty);
    return;
  }

  state.entries.forEach((entry) => {
    const fragment = entryTemplate.content.cloneNode(true);
    fragment.querySelector(".entry-title").textContent = entry.name;
    fragment.querySelector(".entry-macros").textContent =
      `${entry.calories} kcal • ${entry.protein}g protein • ${entry.carbs}g carbs • ${entry.fat}g fat`;

    fragment.querySelector(".icon-button").addEventListener("click", () => {
      state.entries = state.entries.filter((item) => item.id !== entry.id);
      saveState();
      render();
    });

    entryList.appendChild(fragment);
  });
}

function renderGoalPreview(goalState = state.goals) {
  if (!state.premium) {
    goalPreview.innerHTML = `
      <strong>AI goals are part of Premium.</strong>
      <p>Upgrade for $2.99/month to generate calories and macro targets from your height, weight, and goal. Meals and recipes stay free, and scanning is included with Premium too.</p>
    `;
    return;
  }

  if (!goalState.generated) {
    goalPreview.innerHTML = `
      <strong>Generate your macro plan</strong>
      <p>Select your goal, then enter your height and weight. MacroMuse will calculate your daily calories, protein, carbs, and fat as the output.</p>
    `;
    return;
  }

  goalPreview.innerHTML = `
    <strong>AI macro estimate for ${goalState.goal.replace("-", " ")}</strong>
    <p>${getGoalExplanation(goalState.goal)}</p>
    <p>Using ${goalState.heightCm} cm and ${goalState.weightLb} lb, here is your suggested daily plan for a ${goalState.diet} approach.</p>
    <div class="goal-output-grid">
      <div class="goal-output">
        <span>Calories</span>
        <strong>${goalState.calories}</strong>
      </div>
      <div class="goal-output">
        <span>Protein</span>
        <strong>${goalState.protein}g</strong>
      </div>
      <div class="goal-output">
        <span>Carbs</span>
        <strong>${goalState.carbs}g</strong>
      </div>
      <div class="goal-output">
        <span>Fat</span>
        <strong>${goalState.fat}g</strong>
      </div>
    </div>
  `;
}

function findScannedFood(query) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return null;
  if (scannedFoods[normalized]) return scannedFoods[normalized];

  return Object.entries(scannedFoods).find(([key]) => key.includes(normalized))?.[1] || null;
}

function renderScanResult(item) {
  if (!state.premium) {
    scanResult.innerHTML = `
      <div class="locked-state">
        <strong>Scanner is part of Premium.</strong>
        <p>Upgrade for $2.99/month to scan packaged foods and auto-fill macros into your log. Meals and recipes stay free for everyone.</p>
      </div>
    `;
    return;
  }

  if (!item) {
    scanResult.innerHTML = `
      <div class="locked-state">
        <strong>Ready to scan</strong>
        <p>Search by barcode or product name to pull macros instantly and add the item to your log.</p>
      </div>
    `;
    return;
  }

  scanResult.innerHTML = `
    <article class="scan-card">
      <strong>${item.name}</strong>
      <p class="scan-copy">${item.calories} kcal • ${item.protein}g protein • ${item.carbs}g carbs • ${item.fat}g fat</p>
      <div class="scan-actions">
        <button class="primary-button" type="button" id="useScannedItem">Add To Log</button>
        <button class="ghost-button" type="button" id="fillScannedItem">Fill Entry Form</button>
      </div>
    </article>
  `;

  document.querySelector("#useScannedItem").addEventListener("click", () => {
    state.entries.unshift({
      id: Date.now(),
      name: item.name,
      calories: item.calories,
      protein: item.protein,
      carbs: item.carbs,
      fat: item.fat,
    });
    saveState();
    render();
  });

  document.querySelector("#fillScannedItem").addEventListener("click", () => {
    document.querySelector("#mealName").value = item.name;
    document.querySelector("#mealCalories").value = item.calories;
    document.querySelector("#mealProtein").value = item.protein;
    document.querySelector("#mealCarbs").value = item.carbs;
    document.querySelector("#mealFat").value = item.fat;
  });
}

function getPlanRecipes() {
  const dietPlans = mealLibrary[state.goals.diet] || mealLibrary.balanced;
  return dietPlans[state.goals.goal] || dietPlans.default || mealLibrary.balanced.default;
}

function renderMealPlan() {
  document.body.classList.toggle("is-premium", state.premium);
  premiumToggle.textContent = state.premium ? "Premium Active" : "Unlock Premium";
  subscribeButton.textContent = state.premium ? "Manage Premium" : "Unlock Premium";
  heroSubscribeButton.textContent = state.premium ? "Premium Active" : "Unlock Premium";
  premiumCallout.textContent =
    `Meals and recipes are free. Premium unlocks AI macro goals plus packaged food scanning for $2.99/month.`;

  const recipes = getPlanRecipes();
  mealPlan.innerHTML = recipes
    .map(
      (recipe, index) => `
        <article class="recipe-card">
          <p class="eyebrow">Meal ${index + 1}</p>
          <h4>${recipe.title}</h4>
          <p class="recipe-notes">${recipe.description}</p>
          <p class="recipe-meta">${recipe.macros}</p>
        </article>
      `,
    )
    .join("");
}

function syncGoalForm() {
  goalSelect.value = state.goals.goal;
  dietSelect.value = state.goals.diet;
  heightInput.value = state.goals.heightCm;
  weightInput.value = state.goals.weightLb;
}

function render() {
  syncGoalForm();
  renderSummary();
  renderEntries();
  renderGoalPreview();
  renderMealPlan();
  goalForm.classList.toggle("is-locked", !state.premium);
  scanForm.classList.toggle("is-locked", !state.premium);
  renderScanResult(null);
  dashboardFocus.textContent = state.premium
    ? "Premium is active across goals and scanning."
    : "Meals are free. Premium unlocks goals and scanner.";
  dashboardCopy.textContent = state.premium
    ? "Generate macro goals from body stats and scan packaged foods instantly while keeping recipes available."
    : "Use free meal plans and food logging today, or upgrade to unlock AI goal generation and packaged food scanning.";
}

function switchTab(nextTab) {
  tabButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.tab === nextTab);
  });
  tabPanels.forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.panel === nextTab);
  });
}

function setupRevealAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 },
  );

  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
}

goalSelect.addEventListener("change", (event) => {
  applyPreset(event.target.value);
});

dietSelect.addEventListener("change", () => {
  applyPreset(goalSelect.value);
});

heightInput.addEventListener("input", () => applyPreset(goalSelect.value));
weightInput.addEventListener("input", () => applyPreset(goalSelect.value));

goalForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!state.premium) {
    renderGoalPreview(state.goals);
    return;
  }

  const targets = calculateTargets({
    goal: goalSelect.value,
    heightCm: Number(heightInput.value),
    weightLb: Number(weightInput.value),
  });

  state.goals = {
    goal: goalSelect.value,
    diet: dietSelect.value,
    heightCm: Number(heightInput.value),
    weightLb: Number(weightInput.value),
    generated: true,
    ...targets,
  };
  saveState();
  render();
});

entryForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const entry = {
    id: Date.now(),
    name: document.querySelector("#mealName").value.trim(),
    calories: Number(document.querySelector("#mealCalories").value),
    protein: Number(document.querySelector("#mealProtein").value),
    carbs: Number(document.querySelector("#mealCarbs").value),
    fat: Number(document.querySelector("#mealFat").value),
  };

  if (!entry.name) return;

  state.entries.unshift(entry);
  saveState();
  entryForm.reset();
  render();
});

scanForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!state.premium) {
    renderScanResult(null);
    return;
  }
  const item = findScannedFood(scanInput.value);
  if (!item) {
    scanResult.innerHTML = `
      <div class="locked-state">
        <strong>No match found.</strong>
        <p>Try a common barcode or a product name like “Fairlife Protein Shake” or “Fage Yogurt”.</p>
      </div>
    `;
    return;
  }
  renderScanResult(item);
});

function togglePremium() {
  state.premium = !state.premium;
  saveState();
  render();
}

premiumToggle.addEventListener("click", togglePremium);
subscribeButton.addEventListener("click", togglePremium);
heroSubscribeButton.addEventListener("click", togglePremium);
tabButtons.forEach((button) => {
  button.addEventListener("click", () => switchTab(button.dataset.tab));
});

setupRevealAnimations();
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.warn("Service worker registration failed.", error);
    });
  });
}
render();
