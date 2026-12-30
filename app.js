(() => {
  const KEY = 'pantry_demo_v1';
  const recipes = [
    { id: 'r1', name: 'Berry Chia Overnight Oats', meal: 'Breakfast', time: 10, kcal: 380, protein: 16, tags: ['Vegetarian', 'Under 25m'], bg: '#FDE8E8', accent: '#E11D48', ingredients: [{ n: 'Rolled oats', a: 'Pantry' }, { n: 'Chia seeds', a: 'Pantry' }, { n: 'Greek yogurt', a: 'Dairy' }, { n: 'Mixed berries', a: 'Produce' }] },
    { id: 'r2', name: 'Avocado & Poached Egg Toast', meal: 'Breakfast', time: 12, kcal: 420, protein: 19, tags: ['Vegetarian', 'Under 25m'], bg: '#ECFDF5', accent: '#059669', ingredients: [{ n: 'Sourdough loaf', a: 'Pantry' }, { n: 'Ripe avocados', a: 'Produce' }, { n: 'Free-range eggs', a: 'Dairy' }, { n: 'Chili flakes', a: 'Pantry' }] },
    { id: 'r3', name: 'Lemon Herb Grilled Chicken Bowl', meal: 'Lunch', time: 25, kcal: 540, protein: 42, tags: ['High Protein', 'Under 25m'], bg: '#FEF9C3', accent: '#CA8A04', ingredients: [{ n: 'Chicken breast', a: 'Protein' }, { n: 'Quinoa', a: 'Pantry' }, { n: 'Baby spinach', a: 'Produce' }, { n: 'Lemons', a: 'Produce' }] },
    { id: 'r4', name: 'Mediterranean Chickpea Salad', meal: 'Lunch', time: 15, kcal: 460, protein: 18, tags: ['Vegetarian', 'Under 25m'], bg: '#E0F2FE', accent: '#0284C7', ingredients: [{ n: 'Chickpeas', a: 'Pantry' }, { n: 'Cucumber', a: 'Produce' }, { n: 'Cherry tomatoes', a: 'Produce' }, { n: 'Feta cheese', a: 'Dairy' }] },
    { id: 'r5', name: 'Miso Glazed Salmon & Greens', meal: 'Dinner', time: 25, kcal: 610, protein: 44, tags: ['High Protein', 'Under 25m'], bg: '#FFEDD5', accent: '#EA580C', ingredients: [{ n: 'Salmon fillets', a: 'Protein' }, { n: 'Broccolini', a: 'Produce' }, { n: 'White miso paste', a: 'Pantry' }, { n: 'Jasmine rice', a: 'Pantry' }] },
    { id: 'r6', name: 'Roasted Tomato & Basil Gnocchi', meal: 'Dinner', time: 30, kcal: 580, protein: 19, tags: ['Vegetarian'], bg: '#FEE2E2', accent: '#DC2626', ingredients: [{ n: 'Potato gnocchi', a: 'Pantry' }, { n: 'Cherry tomatoes', a: 'Produce' }, { n: 'Fresh basil', a: 'Produce' }, { n: 'Parmesan', a: 'Dairy' }] },
    { id: 'r7', name: 'Turkey & Sweet Potato Skillet', meal: 'Dinner', time: 28, kcal: 560, protein: 40, tags: ['High Protein'], bg: '#F3E8FF', accent: '#7C3AED', ingredients: [{ n: 'Lean ground turkey', a: 'Protein' }, { n: 'Sweet potatoes', a: 'Produce' }, { n: 'Bell peppers', a: 'Produce' }, { n: 'Black beans', a: 'Pantry' }] },
    { id: 'r8', name: 'Smoked Tofu Sesame Noodles', meal: 'Lunch', time: 20, kcal: 510, protein: 26, tags: ['Vegetarian', 'High Protein', 'Under 25m'], bg: '#DCFCE7', accent: '#15803D', ingredients: [{ n: 'Smoked tofu', a: 'Protein' }, { n: 'Soba noodles', a: 'Pantry' }, { n: 'Edamame', a: 'Produce' }, { n: 'Sesame oil', a: 'Pantry' }] }
  ];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const defaultState = {
    plan: {
      Mon: { Breakfast: 'r1', Lunch: 'r3', Dinner: 'r5' },
      Tue: { Breakfast: 'r2', Lunch: 'r4', Dinner: 'r6' },
      Wed: { Breakfast: 'r1', Lunch: 'r8', Dinner: 'r7' },
      Thu: { Breakfast: 'r2', Lunch: 'r3', Dinner: 'r5' },
      Fri: { Breakfast: 'r1', Lunch: 'r4', Dinner: 'r6' },
      Sat: { Breakfast: 'r2', Lunch: 'r8', Dinner: 'r5' },
      Sun: { Breakfast: 'r1', Lunch: 'r3', Dinner: 'r7' }
    },
    checked: {},
    extras: [{ n: 'Sparkling water', a: 'Pantry' }, { n: 'Espresso beans', a: 'Pantry' }]
  };

  let state = load();
  let dietFilter = 'All';
  let pickingSlot = null;

  function load() {
    try { const r = localStorage.getItem(KEY); if (r) return JSON.parse(r); } catch {}
    return structuredClone(defaultState);
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} }
  const byId = (id) => recipes.find(r => r.id === id) || recipes[0];

  function dishSvg(r) {
    return `<svg width="72" height="72" viewBox="0 0 72 72" aria-hidden="true">
      <circle cx="36" cy="36" r="30" fill="#fff" stroke="${r.accent}" stroke-width="2.5"/>
      <circle cx="36" cy="36" r="21" fill="${r.accent}" opacity="0.18"/>
      <circle cx="29" cy="32" r="7" fill="${r.accent}" opacity="0.75"/>
      <circle cx="43" cy="39" r="6" fill="#2d6a4f" opacity="0.8"/>
      <circle cx="40" cy="27" r="4" fill="#e9a825"/>
    </svg>`;
  }

  function computeGrocery() {
    const counts = {};
    days.forEach(d => ['Breakfast', 'Lunch', 'Dinner'].forEach(m => {
      const r = byId(state.plan[d][m]);
      r.ingredients.forEach(ing => {
        const k = ing.n + '|' + ing.a;
        counts[k] = (counts[k] || 0) + 1;
      });
    }));
    state.extras.forEach(ing => {
      const k = ing.n + '|' + ing.a;
      counts[k] = (counts[k] || 0) + 1;
    });
    const aisles = { Produce: [], Protein: [], Dairy: [], Pantry: [] };
    Object.entries(counts).forEach(([k, qty]) => {
      const [name, aisle] = k.split('|');
      (aisles[aisle] || aisles.Pantry).push({ name, qty });
    });
    return aisles;
  }

  function render() {
    // Planner
    let totalKcal = 0, totalProt = 0;
    document.getElementById('week-grid').innerHTML = days.map(d => {
      const slotsHtml = ['Breakfast', 'Lunch', 'Dinner'].map(m => {
        const r = byId(state.plan[d][m]);
        totalKcal += r.kcal; totalProt += r.protein;
        return `<button class="meal-slot" data-slot="${d}|${m}">
          <span class="slot-type">${m}</span>
          <span class="slot-name">${r.name}</span>
          <span class="slot-kcal">${r.kcal} kcal · ${r.protein}g P</span>
        </button>`;
      }).join('');
      return `<div class="day-col"><div class="day-head">${d}</div>${slotsHtml}</div>`;
    }).join('');

    document.getElementById('macro-summary').innerHTML = `
      <div class="m-pill"><span>Avg Daily</span><strong>${Math.round(totalKcal / 7)} kcal</strong></div>
      <div class="m-pill"><span>Avg Protein</span><strong>${Math.round(totalProt / 7)}g</strong></div>
    `;

    // Recipes
    const rList = recipes.filter(r => dietFilter === 'All' || r.tags.includes(dietFilter));
    document.getElementById('recipe-grid').innerHTML = rList.map(r => `<article class="recipe-card">
      <div class="recipe-art" style="background:${r.bg}">${dishSvg(r)}</div>
      <div class="recipe-body">
        <div class="recipe-tags">${r.tags.map(t => `<span class="r-tag">${t}</span>`).join('')}</div>
        <h3>${r.name}</h3>
        <div class="recipe-foot">
          <span>${r.time} min · ${r.kcal} kcal</span>
          <button class="btn btn-herb btn-sm" data-view-recipe="${r.id}">View</button>
        </div>
      </div>
    </article>`).join('');

    // Grocery
    const aisles = computeGrocery();
    let totalItems = 0, checkedItems = 0;
    document.getElementById('aisle-grid').innerHTML = Object.entries(aisles).map(([aisle, items]) => {
      totalItems += items.length;
      const rows = items.sort((a, b) => a.name.localeCompare(b.name)).map(it => {
        const chk = !!state.checked[it.name];
        if (chk) checkedItems++;
        return `<label class="groc-item ${chk ? 'checked' : ''}">
          <input type="checkbox" data-groc="${it.name}" ${chk ? 'checked' : ''}/>
          <span>${it.name}</span>
          <em class="groc-qty">×${it.qty}</em>
        </label>`;
      }).join('');
      return `<article class="card aisle-card"><h3>${aisle}</h3>${rows || '<p class="muted">No items</p>'}</article>`;
    }).join('');
    document.getElementById('groc-badge').textContent = totalItems - checkedItems;
    document.getElementById('groc-sub').textContent = `${checkedItems} of ${totalItems} items checked off · Auto-synced with your 21 weekly meals`;
  }

  document.querySelectorAll('.tab').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(x => x.classList.toggle('active', x === b));
    document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + b.dataset.view));
  }));

  document.getElementById('diet-filters').addEventListener('click', (e) => {
    const c = e.target.closest('.chip'); if (!c) return;
    dietFilter = c.dataset.diet;
    document.querySelectorAll('#diet-filters .chip').forEach(x => x.classList.toggle('active', x === c));
    render();
  });

  document.addEventListener('click', (e) => {
    const slot = e.target.closest('[data-slot]');
    if (slot) {
      const [day, meal] = slot.dataset.slot.split('|');
      pickingSlot = { day, meal };
      document.getElementById('sm-title').textContent = `Swap ${day} ${meal}`;
      document.getElementById('picker-list').innerHTML = recipes.map(r => `<button class="pick-btn" data-pick="${r.id}">
        <div><strong>${r.name}</strong><div class="muted">${r.time} min · ${r.kcal} kcal · ${r.protein}g protein</div></div>
        <span class="r-tag">Select</span>
      </button>`).join('');
      document.getElementById('slot-modal').showModal();
    }
    const pick = e.target.closest('[data-pick]');
    if (pick && pickingSlot) {
      state.plan[pickingSlot.day][pickingSlot.meal] = pick.dataset.pick;
      save(); render();
      document.getElementById('slot-modal').close();
    }
    const vr = e.target.closest('[data-view-recipe]');
    if (vr) {
      const r = byId(vr.dataset.viewRecipe);
      document.getElementById('rm-title').textContent = r.name;
      document.getElementById('recipe-detail-body').innerHTML = `
        <p class="muted">${r.meal} · ${r.time} minutes · ${r.kcal} kcal · ${r.protein}g protein</p>
        <h3 style="margin:12px 0 6px;font-size:0.95rem">Ingredients</h3>
        <ul style="margin:0;padding-left:18px">${r.ingredients.map(i => `<li>${i.n} <span class="muted">(${i.a})</span></li>`).join('')}</ul>
      `;
      document.getElementById('recipe-modal').showModal();
    }
    if (e.target.closest('[data-close]')) e.target.closest('dialog')?.close();
  });

  document.addEventListener('change', (e) => {
    const g = e.target.closest('[data-groc]');
    if (g) { state.checked[g.dataset.groc] = g.checked; save(); render(); }
  });

  document.getElementById('custom-item-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = document.getElementById('custom-item-input');
    const val = inp.value.trim();
    if (!val) return;
    state.extras.push({ n: val, a: 'Pantry' });
    inp.value = '';
    save(); render();
  });

  render();
})();
