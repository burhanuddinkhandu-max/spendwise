(() => {
  const STORAGE_KEY = 'spendwise_pwa_v1';

  const CURRENCIES = {
    KWD: { symbol: 'KWD', name: 'Kuwaiti Dinar', decimals: 3, sampleSalary: 1200 },
    BHD: { symbol: 'BHD', name: 'Bahraini Dinar', decimals: 3, sampleSalary: 950 },
    OMR: { symbol: 'OMR', name: 'Omani Rial', decimals: 3, sampleSalary: 850 },
    USD: { symbol: 'USD', name: 'US Dollar', decimals: 2, sampleSalary: 4200 },
    EUR: { symbol: 'EUR', name: 'Euro', decimals: 2, sampleSalary: 3600 },
    GBP: { symbol: 'GBP', name: 'British Pound', decimals: 2, sampleSalary: 3200 },
    SAR: { symbol: 'SAR', name: 'Saudi Riyal', decimals: 2, sampleSalary: 14000 },
    AED: { symbol: 'AED', name: 'UAE Dirham', decimals: 2, sampleSalary: 15000 },
    QAR: { symbol: 'QAR', name: 'Qatari Riyal', decimals: 2, sampleSalary: 14500 },
    EGP: { symbol: 'EGP', name: 'Egyptian Pound', decimals: 2, sampleSalary: 35000 },
    INR: { symbol: 'INR', name: 'Indian Rupee', decimals: 2, sampleSalary: 85000 }
  };

  const CATEGORIES = [
    { id: 'food', label: 'Food & Dining', type: 'want', colorVar: '--chart-2', icon: 'utensils' },
    { id: 'groceries', label: 'Groceries', type: 'need', colorVar: '--chart-1', icon: 'cart' },
    { id: 'transport', label: 'Transport & Fuel', type: 'need', colorVar: '--chart-3', icon: 'car' },
    { id: 'bills', label: 'Bills & Utilities', type: 'need', colorVar: '--chart-4', icon: 'bolt' },
    { id: 'shopping', label: 'Shopping', type: 'want', colorVar: '--chart-5', icon: 'bag' },
    { id: 'health', label: 'Health & Wellness', type: 'need', colorVar: '--chart-1', icon: 'heart' },
    { id: 'entertainment', label: 'Entertainment', type: 'want', colorVar: '--chart-6', icon: 'ticket' },
    { id: 'subscriptions', label: 'Subscriptions', type: 'want', colorVar: '--chart-5', icon: 'repeat' },
    { id: 'family', label: 'Family & Gifts', type: 'want', colorVar: '--chart-2', icon: 'gift' },
    { id: 'other', label: 'Other', type: 'want', colorVar: '--chart-3', icon: 'tag' }
  ];

  const QUICK_PRESETS = [
    { label: 'Coffee', category: 'food', ratio: 0.0018, note: 'Specialty coffee', type: 'want' },
    { label: 'Lunch', category: 'food', ratio: 0.0045, note: 'Lunch delivery', type: 'want' },
    { label: 'Fuel', category: 'transport', ratio: 0.0075, note: 'Fuel refill', type: 'need' },
    { label: 'Groceries', category: 'groceries', ratio: 0.015, note: 'Co-op groceries', type: 'need' },
    { label: 'Ride', category: 'transport', ratio: 0.003, note: 'Taxi / ride app', type: 'need' }
  ];

  const ICONS = {
    plus: '<path d="M12 5v14M5 12h14"/>',
    home: '<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1v-9.5z"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    pie: '<path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/>',
    sparkle: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.01a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
    chevronLeft: '<path d="M15 18l-6-6 6-6"/>',
    chevronRight: '<path d="M9 18l6-6-6-6"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    wallet: '<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M16 12h4"/>',
    phone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
    utensils: '<path d="M4 3v7a3 3 0 0 0 3 3v8"/><path d="M7 3v5"/><path d="M10 3v7a3 3 0 0 1-3 3"/><path d="M17 3v18"/><path d="M17 3c2.5 0 3 2.5 3 6s-1 4-3 4"/>',
    cart: '<circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>',
    car: '<path d="M5 17h14M6 17l-1-5 2-5h10l2 5-1 5"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="16.5" cy="17.5" r="1.5"/>',
    bolt: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    bag: '<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
    ticket: '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"/><path d="M13 5v14"/>',
    repeat: '<polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>',
    gift: '<polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>',
    tag: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>'
  };

  function icon(name, size = '') {
    return `<svg class="svg-icon ${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.tag}</svg>`;
  }

  function todayISO() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function currentMonthKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  }

  function shiftMonth(mk, delta) {
    const [y, m] = mk.split('-').map(Number);
    const d = new Date(y, m - 1 + delta, 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
  }

  function formatMonthLabel(mk) {
    const [y, m] = mk.split('-').map(Number);
    return new Date(y, m - 1, 1).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  }

  function daysInMonth(mk) {
    const [y, m] = mk.split('-').map(Number);
    return new Date(y, m, 0).getDate();
  }

  function makeId() {
    return 'tx_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 7);
  }

  function esc(str) {
    return String(str ?? '').replace(/[&<>"']/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]));
  }

  function buildSampleExpenses(currency) {
    const cur = CURRENCIES[currency] || CURRENCIES.KWD;
    const sal = cur.sampleSalary;
    const mk = currentMonthKey();
    const prevMk = shiftMonth(mk, -1);
    const todayDay = Math.max(1, new Date().getDate());
    const r = (n) => Number(n.toFixed(cur.decimals));
    const d = (mKey, day) => `${mKey}-${String(Math.min(Math.max(1, day), daysInMonth(mKey))).padStart(2, '0')}`;

    const items = [
      { offset: 1, category: 'bills', note: 'Home rent & utilities', pct: 0.28, type: 'need' },
      { offset: 2, category: 'bills', note: 'Internet & mobile plan', pct: 0.028, type: 'need' },
      { offset: 3, category: 'groceries', note: 'Weekly supermarket stock-up', pct: 0.042, type: 'need' },
      { offset: 4, category: 'subscriptions', note: 'Streaming & cloud storage', pct: 0.012, type: 'want' },
      { offset: 5, category: 'food', note: 'Coffee shop', pct: 0.0022, type: 'want' },
      { offset: 6, category: 'transport', note: 'Fuel refill', pct: 0.009, type: 'need' },
      { offset: 7, category: 'food', note: 'Weekend dinner out', pct: 0.024, type: 'want' },
      { offset: 9, category: 'shopping', note: 'Clothing basics', pct: 0.056, type: 'want' },
      { offset: 10, category: 'food', note: 'Coffee shop', pct: 0.0025, type: 'want' },
      { offset: 11, category: 'groceries', note: 'Fresh produce & dairy', pct: 0.026, type: 'need' },
      { offset: 12, category: 'subscriptions', note: 'Music & gym app', pct: 0.009, type: 'want' },
      { offset: 13, category: 'food', note: 'Food delivery lunch', pct: 0.0085, type: 'want' },
      { offset: 14, category: 'entertainment', note: 'Cinema & snacks', pct: 0.016, type: 'want' },
      { offset: 15, category: 'health', note: 'Pharmacy & vitamins', pct: 0.014, type: 'need' },
      { offset: 17, category: 'food', note: 'Coffee shop', pct: 0.0022, type: 'want' },
      { offset: 18, category: 'food', note: 'Food delivery dinner', pct: 0.014, type: 'want' },
      { offset: 19, category: 'transport', note: 'Ride-hailing & parking', pct: 0.008, type: 'need' },
      { offset: 20, category: 'shopping', note: 'Online order', pct: 0.038, type: 'want' },
      { offset: 21, category: 'groceries', note: 'Co-op groceries', pct: 0.022, type: 'need' },
      { offset: 22, category: 'food', note: 'Coffee shop', pct: 0.0024, type: 'want' },
      { offset: 24, category: 'family', note: 'Gift & dinner', pct: 0.032, type: 'want' }
    ];

    const list = [];
    items.forEach(item => {
      if (item.offset <= todayDay || list.length < 10) {
        list.push({ id: makeId(), amount: r(sal * item.pct), category: item.category, date: d(mk, Math.min(item.offset, todayDay)), note: item.note, type: item.type });
      }
    });

    [
      { day: 1, category: 'bills', note: 'Home rent & utilities', pct: 0.28, type: 'need' },
      { day: 3, category: 'groceries', note: 'Monthly groceries', pct: 0.088, type: 'need' },
      { day: 6, category: 'transport', note: 'Fuel & rides', pct: 0.021, type: 'need' },
      { day: 9, category: 'food', note: 'Dining & coffee', pct: 0.044, type: 'want' },
      { day: 14, category: 'shopping', note: 'Home items', pct: 0.048, type: 'want' },
      { day: 18, category: 'subscriptions', note: 'Digital plans', pct: 0.018, type: 'want' },
      { day: 21, category: 'entertainment', note: 'Weekend outing', pct: 0.019, type: 'want' },
      { day: 25, category: 'health', note: 'Dental checkup', pct: 0.022, type: 'need' }
    ].forEach(item => {
      list.push({ id: makeId(), amount: r(sal * item.pct), category: item.category, date: d(prevMk, item.day), note: item.note, type: item.type });
    });

    return list;
  }

  function defaultState() {
    const currency = 'KWD';
    return {
      settings: {
        currency,
        salary: CURRENCIES[currency].sampleSalary,
        extraIncome: 0,
        savingsGoalPct: 20,
        theme: 'auto',
        usingSampleData: true,
        categoryTargets: {}
      },
      expenses: buildSampleExpenses(currency)
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return parsed && parsed.settings && Array.isArray(parsed.expenses) ? parsed : defaultState();
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  let deferredInstallPrompt = null;
  let ui = {
    tab: 'overview',
    monthKey: currentMonthKey(),
    search: '',
    categoryFilter: 'all',
    typeFilter: 'all',
    simCuts: {},
    toast: null,
    undoItem: null
  };

  function applyTheme() {
    const t = state.settings.theme || 'auto';
    if (t === 'auto') document.documentElement.removeAttribute('data-theme');
    else document.documentElement.setAttribute('data-theme', t);
  }
  applyTheme();

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
  }

  function getCurrency() { return CURRENCIES[state.settings.currency] || CURRENCIES.KWD; }
  function getCategory(id) { return CATEGORIES.find(c => c.id === id) || CATEGORIES[CATEGORIES.length - 1]; }

  function fmt(val) {
    const cur = getCurrency();
    const num = Number(val) || 0;
    const abs = Math.abs(num).toLocaleString('en-US', { minimumFractionDigits: cur.decimals, maximumFractionDigits: cur.decimals });
    return `${num < 0 ? '-' : ''}${abs} ${cur.symbol}`;
  }

  function fmtShort(val) {
    const cur = getCurrency();
    const num = Number(val) || 0;
    if (Math.abs(num) >= 1000) return `${(num / 1000).toFixed(1)}k`;
    return num.toFixed(cur.decimals === 3 && num < 10 ? 2 : 0);
  }

  function getMonthExpenses(mk) {
    return state.expenses.filter(e => e.date && e.date.startsWith(mk)).sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));
  }

  function computeSummary(mk) {
    const expenses = getMonthExpenses(mk);
    const prevExpenses = getMonthExpenses(shiftMonth(mk, -1));
    const income = (Number(state.settings.salary) || 0) + (Number(state.settings.extraIncome) || 0);
    const goalPct = Math.max(0, Math.min(80, Number(state.settings.savingsGoalPct) || 0));
    const savingsTarget = income * (goalPct / 100);
    const spendableBudget = Math.max(0, income - savingsTarget);
    const totalSpent = expenses.reduce((s, e) => s + Number(e.amount || 0), 0);
    const remaining = income - totalSpent;
    const budgetRemaining = spendableBudget - totalSpent;

    let needsSpent = 0, wantsSpent = 0;
    const byCat = {}, prevByCat = {}, byDay = {};
    CATEGORIES.forEach(c => { byCat[c.id] = 0; prevByCat[c.id] = 0; });

    expenses.forEach(e => {
      const amt = Number(e.amount || 0);
      byCat[e.category] = (byCat[e.category] || 0) + amt;
      const t = e.type || getCategory(e.category).type;
      if (t === 'need') needsSpent += amt; else wantsSpent += amt;
      const day = Number(e.date.slice(8, 10));
      byDay[day] = (byDay[day] || 0) + amt;
    });
    prevExpenses.forEach(e => { prevByCat[e.category] = (prevByCat[e.category] || 0) + Number(e.amount || 0); });

    const catRank = CATEGORIES.map(c => ({
      ...c,
      amount: byCat[c.id] || 0,
      prevAmount: prevByCat[c.id] || 0,
      pctOfIncome: income > 0 ? ((byCat[c.id] || 0) / income) * 100 : 0,
      pctOfSpent: totalSpent > 0 ? ((byCat[c.id] || 0) / totalSpent) * 100 : 0
    })).filter(c => c.amount > 0).sort((a, b) => b.amount - a.amount);

    const totalDays = daysInMonth(mk);
    const curMk = currentMonthKey();
    const isCurrentMonth = mk === curMk;
    const todayNum = new Date().getDate();
    const daysElapsed = isCurrentMonth ? Math.min(totalDays, Math.max(1, todayNum)) : (mk > curMk ? 0 : totalDays);
    const daysLeft = isCurrentMonth ? Math.max(1, totalDays - todayNum + 1) : (mk > curMk ? totalDays : 0);
    const avgDailySpend = daysElapsed > 0 ? totalSpent / daysElapsed : 0;
    const projectedSpend = isCurrentMonth ? avgDailySpend * totalDays : totalSpent;
    const projectedSavings = income - projectedSpend;
    const idealDailyPace = totalDays > 0 ? spendableBudget / totalDays : 0;
    const safeDailyLeft = daysLeft > 0 ? Math.max(0, budgetRemaining / daysLeft) : 0;

    return { expenses, prevExpenses, income, goalPct, savingsTarget, spendableBudget, totalSpent, remaining, budgetRemaining, needsSpent, wantsSpent, byCat, prevByCat, byDay, catRank, totalDays, isCurrentMonth, todayNum, daysElapsed, daysLeft, avgDailySpend, projectedSpend, projectedSavings, idealDailyPace, safeDailyLeft };
  }

  function generateSuggestions(sum) {
    const list = [];
    const { income, savingsTarget, catRank, needsSpent, wantsSpent, expenses, isCurrentMonth, projectedSavings, safeDailyLeft, daysLeft, prevExpenses } = sum;
    if (income <= 0) {
      return [{ tone: 'info', badge: 'Setup', title: 'Set your monthly salary first', body: 'Add your take-home salary and savings goal so SpendWise can calculate your daily safe limit and tailored saving ideas.', action: 'openSalary', actionLabel: 'Set salary' }];
    }
    if (expenses.length === 0) {
      return [{ tone: 'info', badge: 'Ready', title: 'Log your first daily expenses', body: `To hit your ${sum.goalPct}% savings goal (${fmt(savingsTarget)}), aim for around ${fmt(sum.idealDailyPace)}/day.`, action: 'openAdd', actionLabel: 'Add expense' }];
    }
    if (isCurrentMonth && projectedSavings < savingsTarget) {
      const gap = savingsTarget - projectedSavings;
      list.push({ tone: 'warn', badge: 'Pace alert', title: `Cap daily spend at ${fmt(safeDailyLeft)}`, body: `Your current pace (${fmt(sum.avgDailySpend)}/day) projects ${fmt(gap)} below your goal. With ${daysLeft} day${daysLeft === 1 ? '' : 's'} left, pacing below ${fmt(safeDailyLeft)}/day keeps you on target.`, impact: `Protect ${fmt(gap)}` });
    } else if (projectedSavings >= savingsTarget) {
      list.push({ tone: 'good', badge: 'On track', title: `Projected to save ${fmt(Math.max(0, projectedSavings))}`, body: `You are ahead of your ${sum.goalPct}% savings goal. Auto-transferring your surplus on payday helps lock it in.`, impact: `${fmt(Math.max(0, projectedSavings) * 12)}/yr pace` });
    }
    const topWant = catRank.find(c => c.type === 'want') || catRank[0];
    if (topWant) {
      const trim = topWant.amount * 0.2;
      list.push({ tone: 'save', badge: 'Biggest lever', title: `Trim ${topWant.label} by 20%`, body: `${topWant.label} is your biggest flexible spend at ${fmt(topWant.amount)} (${topWant.pctOfIncome.toFixed(1)}% of salary). Lowering it to ${fmt(topWant.amount - trim)} boosts your monthly savings quickly.`, impact: `+${fmt(trim)}/mo`, targetCat: topWant.id, targetVal: Number((topWant.amount - trim).toFixed(getCurrency().decimals)) });
    }
    const wantsPct = (wantsSpent / income) * 100;
    const needsPct = (needsSpent / income) * 100;
    if (wantsPct > 30) {
      const over = wantsSpent - income * 0.3;
      list.push({ tone: 'warn', badge: '50/30/20', title: `Wants are ${wantsPct.toFixed(0)}% of salary`, body: `Flexible spending is ${fmt(over)} above the 30% guideline. Redirecting half of that saves ${fmt((over / 2) * 12)}/year.`, impact: `Over by ${fmt(over)}` });
    } else if (needsPct > 55) {
      list.push({ tone: 'info', badge: '50/30/20', title: `Essentials use ${needsPct.toFixed(0)}% of salary`, body: `Fixed costs are above 50%. Reviewing mobile/internet plans, utility usage, or weekly grocery lists creates recurring savings.` });
    }
    const noteGroups = {};
    expenses.forEach(e => {
      const k = (e.note || '').trim().toLowerCase();
      if (!k) return;
      if (!noteGroups[k]) noteGroups[k] = { label: e.note.trim(), count: 0, total: 0 };
      noteGroups[k].count++;
      noteGroups[k].total += Number(e.amount || 0);
    });
    const leak = Object.values(noteGroups).filter(g => g.count >= 3 && g.total >= income * 0.005).sort((a, b) => b.total - a.total)[0];
    if (leak) {
      list.push({ tone: 'save', badge: 'Habit spotter', title: `"${leak.label}" × ${leak.count} times`, body: `Repeated small purchases added up to ${fmt(leak.total)} this month. Halving frequency keeps the treat while saving ${fmt((leak.total / 2) * 12)}/year.`, impact: `+${fmt(leak.total / 2)}/mo` });
    }
    const subs = sum.byCat.subscriptions || 0;
    const subsCount = expenses.filter(e => e.category === 'subscriptions').length;
    if (subs > 0 && (subs >= income * 0.015 || subsCount >= 2)) {
      list.push({ tone: 'save', badge: 'Quick win', title: `Review ${subsCount} subscription${subsCount === 1 ? '' : 's'}`, body: `Subscriptions cost ${fmt(subs)}/month (${fmt(subs * 12)}/year). Canceling one unused plan locks in effortless savings.`, impact: `${fmt(subs * 12)}/yr total` });
    }
    if (prevExpenses.length > 0) {
      const spike = catRank.filter(c => c.prevAmount > 0 && c.amount > c.prevAmount * 1.15 && (c.amount - c.prevAmount) > income * 0.01).sort((a, b) => (b.amount - b.prevAmount) - (a.amount - a.prevAmount))[0];
      if (spike) {
        const diff = spike.amount - spike.prevAmount;
        list.push({ tone: 'warn', badge: 'Jump vs last mo', title: `${spike.label} rose ${((diff / spike.prevAmount) * 100).toFixed(0)}%`, body: `You spent ${fmt(spike.amount)} vs ${fmt(spike.prevAmount)} last month. Returning to last month's level recovers ${fmt(diff)}.`, impact: `Recover ${fmt(diff)}` });
      }
    }
    return list.slice(0, 6);
  }

  function renderDonut(catRank, totalSpent) {
    if (totalSpent <= 0 || catRank.length === 0) return `<div class="muted small" style="padding:32px 0;text-align:center;">No expenses yet</div>`;
    const r = 60, cx = 80, cy = 80, circ = 2 * Math.PI * r;
    let offset = 0;
    const slices = catRank.slice(0, 6).map(c => {
      const frac = c.amount / totalSpent;
      const dash = Math.max(0, frac * circ - 2);
      const out = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(${c.colorVar})" stroke-width="19" stroke-dasharray="${dash} ${circ}" stroke-dashoffset="${-offset}" transform="rotate(-90 ${cx} ${cy})"><title>${esc(c.label)}: ${fmt(c.amount)}</title></circle>`;
      offset += frac * circ;
      return out;
    }).join('');
    return `<svg viewBox="0 0 160 160" class="donut-svg" role="img" aria-label="Category spending donut">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--surface-alt)" stroke-width="19"/>
      ${slices}
      <text x="${cx}" y="${cy - 4}" text-anchor="middle" fill="var(--ink-muted)" font-size="12">Spent</text>
      <text x="${cx}" y="${cy + 14}" text-anchor="middle" fill="var(--ink)" font-size="14" font-weight="700">${fmtShort(totalSpent)}</text>
    </svg>`;
  }

  function renderDailyChart(sum) {
    const { byDay, totalDays, idealDailyPace, isCurrentMonth, todayNum } = sum;
    const vals = Array.from({ length: totalDays }, (_, i) => byDay[i + 1] || 0);
    const maxVal = Math.max(idealDailyPace * 1.35, ...vals, 1);
    const W = 540, H = 158, padL = 38, padR = 8, padT = 12, padB = 24;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const step = plotW / totalDays, barW = Math.max(4, step * 0.66);
    const paceY = padT + plotH - (Math.min(idealDailyPace, maxVal) / maxVal) * plotH;

    const bars = vals.map((v, i) => {
      const day = i + 1;
      const bh = v > 0 ? Math.max(3, (v / maxVal) * plotH) : 2;
      const x = padL + i * step + (step - barW) / 2;
      const y = padT + plotH - bh;
      const fill = v === 0 ? 'var(--border)' : (idealDailyPace > 0 && v > idealDailyPace * 1.5 ? 'var(--warning)' : 'var(--primary)');
      return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" rx="2" fill="${fill}" opacity="${v === 0 ? 0.5 : (isCurrentMonth && day === todayNum ? 1 : 0.85)}"><title>Day ${day}: ${fmt(v)}</title></rect>`;
    }).join('');
    const labels = [1, 5, 10, 15, 20, 25, totalDays].filter((d, idx, arr) => d <= totalDays && arr.indexOf(d) === idx)
      .map(d => `<text x="${(padL + (d - 0.5) * step).toFixed(1)}" y="${H - 5}" text-anchor="middle" fill="var(--ink-muted)" font-size="12">${d}</text>`).join('');

    return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;" role="img" aria-label="Daily spending trend">
      <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="var(--border)"/>
      <text x="${padL - 6}" y="${padT + 4}" text-anchor="end" fill="var(--ink-muted)" font-size="12">${fmtShort(maxVal)}</text>
      <text x="${padL - 6}" y="${padT + plotH + 4}" text-anchor="end" fill="var(--ink-muted)" font-size="12">0</text>
      ${idealDailyPace > 0 ? `<line x1="${padL}" y1="${paceY.toFixed(1)}" x2="${W - padR}" y2="${paceY.toFixed(1)}" stroke="var(--success)" stroke-width="1.3" stroke-dasharray="4 4"/>` : ''}
      ${bars}${labels}
    </svg>`;
  }

  let toastTimer = null;
  function showToast(msg, undoItem = null) {
    ui.toast = msg;
    ui.undoItem = undoItem;
    const root = document.getElementById('toast-root');
    root.innerHTML = `<div class="toast"><span>${esc(msg)}</span>${undoItem ? `<button type="button" data-action="undoDelete">Undo</button>` : ''}</div>`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { ui.toast = null; ui.undoItem = null; root.innerHTML = ''; }, undoItem ? 4500 : 2500);
  }

  function closeModal() { document.getElementById('modal-root').innerHTML = ''; }

  function openExpenseModal(expenseId = null) {
    const existing = expenseId ? state.expenses.find(e => e.id === expenseId) : null;
    const cur = getCurrency();
    const defDate = existing ? existing.date : (ui.monthKey === currentMonthKey() ? todayISO() : `${ui.monthKey}-01`);
    const defCat = existing ? existing.category : 'food';
    const defType = existing ? (existing.type || getCategory(defCat).type) : getCategory(defCat).type;
    const sal = Math.max(100, Number(state.settings.salary) || cur.sampleSalary);

    document.getElementById('modal-root').innerHTML = `
      <div class="modal-backdrop" data-action="backdropClose">
        <div class="modal-sheet" role="dialog" aria-modal="true">
          <div class="section-head" style="margin-bottom:0;">
            <h2>${existing ? 'Edit expense' : 'Add entry'}</h2>
            <button type="button" class="icon-btn" data-action="closeModal" aria-label="Close">${icon('x')}</button>
          </div>
          ${!existing ? `
            <div class="radio-pair" style="padding:3px;border-radius:12px;background:var(--surface-alt);border:1px solid var(--border);gap:4px;">
              <button type="button" class="btn btn-primary" style="padding:7px 10px;border-radius:9px;">Expense</button>
              <button type="button" class="btn" style="padding:7px 10px;border-radius:9px;color:var(--ink-muted);" data-action="openSalary">Salary / Income</button>
            </div>
            <div class="preset-strip">${QUICK_PRESETS.map((p, i) => `<button type="button" class="preset-chip" data-preset="${i}">${esc(p.label)} · ${fmtShort(sal * p.ratio)}</button>`).join('')}</div>
          ` : ''}
          <form id="expense-form" class="stack" style="gap:12px;">
            <input type="hidden" name="id" value="${existing ? esc(existing.id) : ''}" />
            <div class="grid-2" style="gap:10px;">
              <div>
                <label class="field-label">Amount (${cur.symbol})</label>
                <input class="input tabular" style="font-weight:700;" name="amount" type="number" step="${cur.decimals === 3 ? '0.001' : '0.01'}" min="0.001" required inputmode="decimal" value="${existing ? existing.amount : ''}" placeholder="0.${'0'.repeat(cur.decimals)}" />
              </div>
              <div>
                <label class="field-label">Date</label>
                <input class="input" name="date" type="date" required value="${esc(defDate)}" />
              </div>
            </div>
            <div>
              <label class="field-label">Category</label>
              <select class="select" name="category" id="exp-cat-sel">
                ${CATEGORIES.map(c => `<option value="${c.id}" ${c.id === defCat ? 'selected' : ''}>${esc(c.label)}</option>`).join('')}
              </select>
            </div>
            <div>
              <span class="field-label">Spending type</span>
              <div class="radio-pair">
                <label class="radio-card"><input type="radio" name="type" value="need" ${defType === 'need' ? 'checked' : ''} /> Essential</label>
                <label class="radio-card"><input type="radio" name="type" value="want" ${defType === 'want' ? 'checked' : ''} /> Flexible</label>
              </div>
            </div>
            <div>
              <label class="field-label">Note / Merchant</label>
              <input class="input" name="note" type="text" maxlength="60" value="${existing ? esc(existing.note || '') : ''}" placeholder="e.g. Coffee, fuel, supermarket" />
            </div>
            <div style="display:flex;gap:8px;padding-top:4px;">
              ${existing ? `<button type="button" class="btn btn-danger" data-action="deleteExpense" data-id="${esc(existing.id)}">Delete</button>` : ''}
              <button type="submit" class="btn btn-primary" style="flex:1;">${existing ? 'Save changes' : 'Add expense'}</button>
            </div>
          </form>
        </div>
      </div>
    `;
    const form = document.getElementById('expense-form');
    setTimeout(() => form.elements.amount.focus(), 40);
    form.querySelector('#exp-cat-sel').addEventListener('change', (ev) => {
      const radio = form.querySelector(`input[name="type"][value="${getCategory(ev.target.value).type}"]`);
      if (radio) radio.checked = true;
    });
    document.querySelectorAll('[data-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = QUICK_PRESETS[Number(btn.dataset.preset)];
        form.elements.amount.value = Number((sal * p.ratio).toFixed(cur.decimals));
        form.elements.category.value = p.category;
        form.elements.note.value = p.note;
        const radio = form.querySelector(`input[name="type"][value="${p.type}"]`);
        if (radio) radio.checked = true;
      });
    });
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const amount = Number(form.elements.amount.value);
      if (!amount || amount <= 0) return;
      const id = form.elements.id.value;
      const entry = { id: id || makeId(), amount: Number(amount.toFixed(cur.decimals)), date: form.elements.date.value || todayISO(), category: form.elements.category.value, type: form.elements.type.value, note: form.elements.note.value.trim() };
      if (id) {
        state.expenses = state.expenses.map(e => e.id === id ? entry : e);
        showToast('Expense updated');
      } else {
        state.expenses.push(entry);
        ui.monthKey = entry.date.slice(0, 7);
        showToast(`Added ${fmt(entry.amount)}`);
      }
      saveState(); closeModal(); render();
    });
  }

  function openSalaryModal() {
    const s = state.settings;
    document.getElementById('modal-root').innerHTML = `
      <div class="modal-backdrop" data-action="backdropClose">
        <div class="modal-sheet" role="dialog" aria-modal="true">
          <div class="section-head" style="margin-bottom:0;">
            <h2>Salary & savings goal</h2>
            <button type="button" class="icon-btn" data-action="closeModal" aria-label="Close">${icon('x')}</button>
          </div>
          <div class="radio-pair" style="padding:3px;border-radius:12px;background:var(--surface-alt);border:1px solid var(--border);gap:4px;">
            <button type="button" class="btn" style="padding:7px 10px;border-radius:9px;color:var(--ink-muted);" data-action="openAdd">Expense</button>
            <button type="button" class="btn btn-primary" style="padding:7px 10px;border-radius:9px;">Salary / Income</button>
          </div>
          <form id="salary-form" class="stack" style="gap:12px;">
            <div>
              <label class="field-label">Currency</label>
              <select class="select" name="currency">
                ${Object.entries(CURRENCIES).map(([code, info]) => `<option value="${code}" ${code === s.currency ? 'selected' : ''}>${code} — ${esc(info.name)}</option>`).join('')}
              </select>
            </div>
            <div class="grid-2" style="gap:10px;">
              <div>
                <label class="field-label">Monthly salary</label>
                <input class="input tabular" style="font-weight:700;" name="salary" type="number" step="any" min="0" required value="${s.salary}" />
              </div>
              <div>
                <label class="field-label">Extra income</label>
                <input class="input tabular" name="extraIncome" type="number" step="any" min="0" value="${s.extraIncome || 0}" />
              </div>
            </div>
            <div>
              <div style="display:flex;justify-content:space-between;font-size:0.8rem;margin-bottom:6px;">
                <span class="muted" style="font-weight:600;">Savings goal</span>
                <strong id="goal-pct-lbl" class="tabular">${s.savingsGoalPct}%</strong>
              </div>
              <input name="savingsGoalPct" type="range" min="0" max="60" step="5" value="${s.savingsGoalPct}" />
            </div>
            <button type="submit" class="btn btn-primary">Save income plan</button>
          </form>
        </div>
      </div>
    `;
    const form = document.getElementById('salary-form');
    form.elements.savingsGoalPct.addEventListener('input', (e) => { document.getElementById('goal-pct-lbl').textContent = `${e.target.value}%`; });
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      state.settings.currency = form.elements.currency.value;
      state.settings.salary = Math.max(0, Number(form.elements.salary.value) || 0);
      state.settings.extraIncome = Math.max(0, Number(form.elements.extraIncome.value) || 0);
      state.settings.savingsGoalPct = Number(form.elements.savingsGoalPct.value) || 0;
      state.settings.usingSampleData = false;
      saveState(); closeModal(); render(); showToast('Salary updated');
    });
  }

  function renderTxRow(e) {
    const cat = getCategory(e.category);
    const tLabel = (e.type || cat.type) === 'need' ? 'Need' : 'Want';
    return `<div class="tx-row">
      <button type="button" class="tx-main" data-action="editExpense" data-id="${esc(e.id)}">
        <div class="tx-icon" style="color:var(${cat.colorVar})">${icon(cat.icon)}</div>
        <div style="min-width:0;">
          <div class="tx-title">${esc(e.note || cat.label)}</div>
          <div class="tx-sub">${esc(cat.label)} · ${e.date.slice(5)} · ${tLabel}</div>
        </div>
      </button>
      <div style="display:flex;align-items:center;gap:6px;">
        <span class="tx-amt tabular">-${fmt(e.amount)}</span>
        <button type="button" class="icon-btn" data-action="editExpense" data-id="${esc(e.id)}" aria-label="Edit">${icon('edit', 'sm')}</button>
      </div>
    </div>`;
  }

  function renderOverview(sum) {
    const spentPct = sum.income > 0 ? Math.min(100, (sum.totalSpent / sum.income) * 100) : 0;
    const goalPos = sum.income > 0 ? Math.min(100, ((sum.income - sum.savingsTarget) / sum.income) * 100) : 80;
    const over = sum.totalSpent > sum.spendableBudget && sum.income > 0;
    const topTip = generateSuggestions(sum)[0];

    return `<div class="stack">
      ${state.settings.usingSampleData ? `<div class="notice-bar">
        <span class="muted">Showing sample data so you can explore right away.</span>
        <div style="display:flex;gap:12px;">
          <button type="button" class="btn-link" data-action="openSalary">Set my salary</button>
          <button type="button" class="btn-link" style="color:var(--ink);" data-action="startFresh">Clear sample</button>
        </div>
      </div>` : ''}

      <section class="card stack" style="gap:14px;">
        <div class="hero-top">
          <div>
            <div class="small muted">Remaining of ${fmt(sum.income)} salary</div>
            <div class="hero-balance tabular ${sum.remaining < 0 ? 'text-danger' : ''}">${fmt(sum.remaining)}</div>
          </div>
          <button type="button" class="btn btn-secondary" data-action="openSalary">${icon('wallet', 'sm')} Edit salary</button>
        </div>
        <div>
          <div class="progress-track">
            <div class="progress-fill ${over ? 'warn' : ''}" style="width:${spentPct.toFixed(1)}%;"></div>
            ${sum.income > 0 && sum.goalPct > 0 ? `<div class="progress-marker" style="left:${goalPos.toFixed(1)}%;"></div>` : ''}
          </div>
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-top:6px;" class="small muted tabular">
            <span>Spent ${fmt(sum.totalSpent)} (${spentPct.toFixed(0)}%)</span>
            <span>Goal: save ${fmt(sum.savingsTarget)} (${sum.goalPct}%)</span>
          </div>
        </div>
        <div class="grid-3">
          <div class="kpi-box"><div class="label">Safe daily spend</div><div class="value tabular">${fmt(sum.isCurrentMonth ? sum.safeDailyLeft : sum.idealDailyPace)}</div></div>
          <div class="kpi-box"><div class="label">Top category</div><div class="value">${sum.catRank[0] ? esc(sum.catRank[0].label) : 'None yet'}</div></div>
          <div class="kpi-box span-mobile"><div class="label">Projected savings</div><div class="value tabular ${sum.projectedSavings < sum.savingsTarget ? 'text-warn' : 'text-success'}">${fmt(sum.projectedSavings)}</div></div>
        </div>
      </section>

      ${topTip ? `<button type="button" class="card peek-card" data-tab="save">
        <div class="tx-icon" style="background:var(${topTip.tone === 'warn' ? '--warning-soft' : topTip.tone === 'good' ? '--success-soft' : '--primary-soft'});color:var(${topTip.tone === 'warn' ? '--warning' : topTip.tone === 'good' ? '--success' : '--primary'});border:none;">${icon('sparkle')}</div>
        <div style="flex:1;min-width:0;">
          <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;">
            <strong style="font-size:0.88rem;">${esc(topTip.title)}</strong>
            <span class="small text-primary" style="font-weight:600;white-space:nowrap;">All tips →</span>
          </div>
          <p class="small muted" style="margin:3px 0 0;">${esc(topTip.body)}</p>
        </div>
      </button>` : ''}

      <div class="grid-2">
        <section class="card">
          <div class="section-head"><h2>Where you spend more</h2><button type="button" class="btn-link" data-tab="insights">Breakdown</button></div>
          <div class="donut-wrap">
            ${renderDonut(sum.catRank, sum.totalSpent)}
            <div class="legend">
              ${sum.catRank.slice(0, 4).map(c => `<div class="legend-row">
                <span style="display:flex;align-items:center;gap:8px;min-width:0;"><span class="dot" style="background:var(${c.colorVar})"></span><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(c.label)}</span></span>
                <strong class="tabular">${c.pctOfSpent.toFixed(0)}%</strong>
              </div>`).join('') || `<span class="small muted">Add expenses to see share.</span>`}
            </div>
          </div>
        </section>
        <section class="card">
          <div class="section-head"><h2>Daily pace</h2><span class="small muted tabular">Target ${fmt(sum.idealDailyPace)}/d</span></div>
          ${renderDailyChart(sum)}
          <p class="small muted" style="margin:8px 0 0;">Dashed line = daily limit to reach your ${sum.goalPct}% savings goal.</p>
        </section>
      </div>

      <section class="card">
        <div class="section-head"><h2>Recent expenses</h2><button type="button" class="btn-link" data-tab="expenses">View all (${sum.expenses.length})</button></div>
        <div class="tx-list">${sum.expenses.slice(0, 5).map(renderTxRow).join('') || `<div class="small muted" style="text-align:center;padding:18px 0;">No expenses logged this month yet.</div>`}</div>
      </section>
    </div>`;
  }

  function renderExpenses(sum) {
    const q = ui.search.trim().toLowerCase();
    const filtered = sum.expenses.filter(e => {
      if (ui.categoryFilter !== 'all' && e.category !== ui.categoryFilter) return false;
      if (ui.typeFilter !== 'all' && (e.type || getCategory(e.category).type) !== ui.typeFilter) return false;
      if (q && !(e.note || '').toLowerCase().includes(q) && !getCategory(e.category).label.toLowerCase().includes(q)) return false;
      return true;
    });
    const groups = {};
    filtered.forEach(e => { (groups[e.date] = groups[e.date] || []).push(e); });
    const dates = Object.keys(groups).sort((a, b) => b.localeCompare(a));
    const total = filtered.reduce((s, e) => s + Number(e.amount || 0), 0);

    return `<div class="stack">
      <section class="card stack" style="gap:10px;">
        <div class="section-head" style="margin-bottom:0;">
          <div><h2>Daily expense log</h2><div class="small muted tabular">${filtered.length} entries · ${fmt(total)}</div></div>
          <button type="button" class="btn btn-secondary" data-action="exportCsv">${icon('download', 'sm')} CSV</button>
        </div>
        <div class="filters">
          <input id="exp-search" class="input" type="search" value="${esc(ui.search)}" placeholder="Search note or category" />
          <select id="exp-filter-cat" class="select"><option value="all">All categories</option>${CATEGORIES.map(c => `<option value="${c.id}" ${ui.categoryFilter === c.id ? 'selected' : ''}>${esc(c.label)}</option>`).join('')}</select>
          <select id="exp-filter-type" class="select"><option value="all" ${ui.typeFilter === 'all' ? 'selected' : ''}>All types</option><option value="need" ${ui.typeFilter === 'need' ? 'selected' : ''}>Essentials</option><option value="want" ${ui.typeFilter === 'want' ? 'selected' : ''}>Flexible</option></select>
        </div>
      </section>
      ${dates.map(date => {
        const items = groups[date];
        const ds = items.reduce((s, e) => s + Number(e.amount || 0), 0);
        const lbl = new Date(date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
        return `<section class="card">
          <div style="display:flex;justify-content:space-between;padding-bottom:8px;border-bottom:1px solid var(--border);font-size:0.82rem;"><strong>${esc(lbl)}</strong><span class="muted tabular">${fmt(ds)}</span></div>
          <div class="tx-list">${items.map(renderTxRow).join('')}</div>
        </section>`;
      }).join('') || `<section class="card small muted" style="text-align:center;padding:28px;">No matching expenses.</section>`}
    </div>`;
  }

  function renderInsights(sum) {
    const needsPct = sum.income > 0 ? (sum.needsSpent / sum.income) * 100 : 0;
    const wantsPct = sum.income > 0 ? (sum.wantsSpent / sum.income) * 100 : 0;
    const savedPct = sum.income > 0 ? Math.max(0, (sum.remaining / sum.income) * 100) : 0;
    const maxAmt = sum.catRank[0] ? sum.catRank[0].amount : 1;

    return `<div class="stack">
      <section class="card stack" style="gap:12px;">
        <div><h2 style="margin:0;font-size:0.96rem;">50 / 30 / 20 salary split</h2><p class="small muted" style="margin:3px 0 0;">50% essentials · 30% wants · 20% savings benchmark</p></div>
        <div class="stacked-bar">
          <div style="width:${Math.min(100, needsPct)}%;background:var(--chart-1);"></div>
          <div style="width:${Math.min(100, wantsPct)}%;background:var(--chart-2);"></div>
          <div style="width:${Math.min(100, savedPct)}%;background:var(--success);"></div>
        </div>
        <div class="grid-3">
          <div class="kpi-box"><div class="label">Needs (50%)</div><div class="value tabular">${needsPct.toFixed(1)}% · ${fmt(sum.needsSpent)}</div></div>
          <div class="kpi-box"><div class="label">Wants (30%)</div><div class="value tabular ${wantsPct > 30 ? 'text-warn' : ''}">${wantsPct.toFixed(1)}% · ${fmt(sum.wantsSpent)}</div></div>
          <div class="kpi-box span-mobile"><div class="label">Unspent (${sum.goalPct}%)</div><div class="value tabular text-success">${savedPct.toFixed(1)}% · ${fmt(Math.max(0, sum.remaining))}</div></div>
        </div>
      </section>
      <section class="card stack" style="gap:12px;">
        <div class="section-head" style="margin-bottom:0;"><h2>Category ranking</h2><span class="small muted">${sum.prevExpenses.length > 0 ? 'vs last month' : 'this month'}</span></div>
        ${sum.catRank.map(c => {
          const diff = c.prevAmount > 0 ? c.amount - c.prevAmount : null;
          const target = state.settings.categoryTargets?.[c.id];
          return `<div class="rank-item">
            <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;font-size:0.84rem;">
              <span style="display:flex;align-items:center;gap:8px;font-weight:600;"><span class="dot" style="background:var(${c.colorVar})"></span>${esc(c.label)} ${target ? `<span class="badge badge-info">Goal ${fmtShort(target)}</span>` : ''}</span>
              <span class="tabular">${diff !== null && Math.abs(diff) > 0.01 ? `<span class="${diff > 0 ? 'text-warn' : 'text-success'}">${diff > 0 ? '↑' : '↓'}${fmtShort(Math.abs(diff))}</span> ` : ''}<strong>${fmt(c.amount)}</strong> <span class="muted">(${c.pctOfSpent.toFixed(0)}%)</span></span>
            </div>
            <div class="rank-bar"><div class="rank-fill" style="width:${((c.amount / maxAmt) * 100).toFixed(1)}%;background:var(${c.colorVar});"></div></div>
          </div>`;
        }).join('') || `<span class="small muted">Add expenses to view rankings.</span>`}
      </section>
    </div>`;
  }

  function renderSave(sum) {
    const tips = generateSuggestions(sum);
    const simList = (sum.catRank.filter(c => c.type === 'want').slice(0, 3).length > 0 ? sum.catRank.filter(c => c.type === 'want').slice(0, 3) : sum.catRank.slice(0, 3));
    const extra = simList.reduce((acc, c) => acc + (c.amount * (ui.simCuts[c.id] ?? 15)) / 100, 0);
    const newMo = Math.max(0, sum.projectedSavings) + extra;
    const rate = sum.income > 0 ? (newMo / sum.income) * 100 : 0;
    const efMonths = newMo > 0 ? Math.ceil((Math.max(sum.needsSpent, sum.income * 0.5) * 3) / newMo) : null;

    return `<div class="stack">
      <div class="grid-2">
        ${tips.map(t => `<article class="card tip-card">
          <div class="stack" style="gap:8px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
              <span class="badge badge-${t.tone}">${esc(t.badge)}</span>
              ${t.impact ? `<strong class="small tabular">${esc(t.impact)}</strong>` : ''}
            </div>
            <h3>${esc(t.title)}</h3>
            <p>${esc(t.body)}</p>
          </div>
          ${t.action ? `<button type="button" class="btn-link" style="align-self:flex-start;" data-action="${t.action}">${esc(t.actionLabel)} →</button>` : ''}
          ${t.targetCat ? `<button type="button" class="btn-link" style="align-self:flex-start;" data-action="applyTarget" data-cat="${t.targetCat}" data-val="${t.targetVal}">Set category goal (${fmt(t.targetVal)}) →</button>` : ''}
        </article>`).join('')}
      </div>
      ${simList.length > 0 ? `<section class="card stack" style="gap:14px;">
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;">
          <div><h2 style="margin:0;font-size:0.96rem;">What-if savings simulator</h2><p class="small muted" style="margin:2px 0 0;">Test trimming top categories to project extra yearly savings.</p></div>
          <div style="text-align:right;"><div class="small muted">Extra / year</div><strong id="sim-year" class="tabular text-success" style="font-size:1.15rem;">+${fmt(extra * 12)}</strong></div>
        </div>
        <div class="stack" style="gap:12px;">
          ${simList.map(c => {
            const p = ui.simCuts[c.id] ?? 15;
            return `<div>
              <div style="display:flex;justify-content:space-between;font-size:0.82rem;margin-bottom:4px;">
                <strong>${esc(c.label)} <span class="muted" style="font-weight:500;">(${fmt(c.amount)})</span></strong>
                <span class="tabular" data-sim-lbl="${c.id}">-${p}% · save ${fmt((c.amount * p) / 100)}/mo</span>
              </div>
              <input type="range" min="0" max="50" step="5" value="${p}" data-sim-cat="${c.id}" />
            </div>`;
          }).join('')}
        </div>
        <div class="grid-3">
          <div class="kpi-box"><div class="label">Extra / month</div><div id="sim-mo" class="value tabular">+${fmt(extra)}</div></div>
          <div class="kpi-box"><div class="label">New savings rate</div><div id="sim-rate" class="value tabular">${rate.toFixed(1)}%</div></div>
          <div class="kpi-box span-mobile"><div class="label">3-mo emergency fund</div><div id="sim-ef" class="value tabular">${efMonths ? `~${efMonths} mo` : 'Adjust trims'}</div></div>
        </div>
      </section>` : ''}
    </div>`;
  }

  function renderSettings() {
    const s = state.settings;
    return `<div class="stack">
      <section class="card stack" style="gap:12px;">
        <div>
          <h2 style="margin:0;font-size:0.96rem;">Salary & savings goal</h2>
          <div class="small muted">Enter your monthly salary directly below. Saved privately on this device.</div>
        </div>
        <form id="settings-salary-form" class="stack" style="gap:12px;">
          <div class="grid-3">
            <div>
              <label class="field-label">Monthly salary</label>
              <input class="input tabular" style="font-weight:700;" name="salary" type="number" step="any" min="0" required value="${s.salary}" />
            </div>
            <div>
              <label class="field-label">Extra income</label>
              <input class="input tabular" name="extraIncome" type="number" step="any" min="0" value="${s.extraIncome || 0}" />
            </div>
            <div class="span-mobile">
              <label class="field-label">Currency</label>
              <select class="select" name="currency">
                ${Object.entries(CURRENCIES).map(([code, info]) => `<option value="${code}" ${code === s.currency ? 'selected' : ''}>${code} — ${esc(info.name)}</option>`).join('')}
              </select>
            </div>
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;font-size:0.8rem;margin-bottom:6px;">
              <span class="muted" style="font-weight:600;">Savings goal</span>
              <strong id="settings-goal-lbl" class="tabular">${s.savingsGoalPct}%</strong>
            </div>
            <input name="savingsGoalPct" type="range" min="0" max="60" step="5" value="${s.savingsGoalPct}" />
          </div>
          <div style="display:flex;justify-content:flex-end;">
            <button type="submit" class="btn btn-primary">Save salary</button>
          </div>
        </form>
        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;padding-top:8px;border-top:1px solid var(--border);">
          <span class="small muted" style="font-weight:600;">Appearance</span>
          <div style="display:flex;gap:6px;">
            ${['auto', 'light', 'dark'].map(t => `<button type="button" class="btn ${s.theme === t ? 'btn-primary' : 'btn-secondary'}" style="padding:6px 12px;" data-action="setTheme" data-theme="${t}">${t[0].toUpperCase() + t.slice(1)}</button>`).join('')}
          </div>
        </div>
      </section>

      <section class="card stack" style="gap:12px;">
        <div class="section-head" style="margin-bottom:0;flex-wrap:wrap;">
          <h2 style="display:flex;align-items:center;gap:7px;">${icon('phone', 'sm')} Add to home screen & share</h2>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-secondary" data-action="shareApp">${icon('upload', 'sm')} Share app</button>
            ${deferredInstallPrompt ? `<button type="button" class="btn btn-primary" data-action="installPwa">Install app</button>` : ''}
          </div>
        </div>
        <div class="install-steps">
          <div class="install-box"><strong>iPhone (Safari)</strong>Tap <b>Share</b> → <b>Add to Home Screen</b> → <b>Add</b>.</div>
          <div class="install-box"><strong>Android (Chrome)</strong>Tap <b>Install app</b> above, or menu (⋮) → <b>Add to Home screen</b>.</div>
        </div>
        <p class="small muted" style="margin:0;">Anyone you share this link with gets their own completely private copy stored on their device—no account needed.</p>
      </section>

      <section class="card stack" style="gap:10px;">
        <h2 style="margin:0;font-size:0.96rem;">Backup & data</h2>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" class="btn btn-secondary" data-action="exportJson">${icon('download', 'sm')} Backup JSON</button>
          <label class="btn btn-secondary" style="cursor:pointer;">${icon('upload', 'sm')} Restore JSON <input id="import-json" type="file" accept=".json,application/json" class="sr-only" /></label>
          <button type="button" class="btn btn-secondary" data-action="loadSample">Load sample</button>
          <button type="button" class="btn btn-danger" data-action="startFresh">Clear expenses</button>
        </div>
      </section>
    </div>`;
  }

  function render() {
    const sum = computeSummary(ui.monthKey);
    const tabs = [
      { id: 'overview', label: 'Overview', icon: 'home' },
      { id: 'expenses', label: 'Expenses', icon: 'list' },
      { id: 'insights', label: 'Insights', icon: 'pie' },
      { id: 'save', label: 'Save', icon: 'sparkle' },
      { id: 'settings', label: 'Settings', icon: 'settings' }
    ];
    const body = ui.tab === 'overview' ? renderOverview(sum)
      : ui.tab === 'expenses' ? renderExpenses(sum)
      : ui.tab === 'insights' ? renderInsights(sum)
      : ui.tab === 'save' ? renderSave(sum)
      : renderSettings();

    document.getElementById('app').innerHTML = `
      <header class="app-header">
        <div class="brand">
          <img src="./icons/icon-192.png" alt="SpendWise icon" class="brand-icon" />
          <div><h1>SpendWise</h1><p>Salary & daily expenses</p></div>
        </div>
        <div class="header-actions">
          <div class="month-pill">
            <button type="button" class="icon-btn" data-action="prevMonth" aria-label="Previous month">${icon('chevronLeft', 'sm')}</button>
            <span>${formatMonthLabel(ui.monthKey)}</span>
            <button type="button" class="icon-btn" data-action="nextMonth" aria-label="Next month">${icon('chevronRight', 'sm')}</button>
          </div>
          <button type="button" class="btn btn-secondary" data-action="openSalary">${icon('wallet', 'sm')} Salary</button>
          <button type="button" class="btn btn-primary" data-action="openAdd">${icon('plus', 'sm')} Add</button>
        </div>
      </header>
      <nav class="top-nav" aria-label="Navigation">
        ${tabs.map(t => `<button type="button" class="${ui.tab === t.id ? 'active' : ''}" data-tab="${t.id}">${icon(t.icon, 'sm')} ${t.label}</button>`).join('')}
      </nav>
      <main>${body}</main>
      <nav class="bottom-nav" aria-label="Mobile navigation">
        ${tabs.map(t => `<button type="button" class="${ui.tab === t.id ? 'active' : ''}" data-tab="${t.id}">${icon(t.icon)}<span>${t.label}</span></button>`).join('')}
      </nav>
    `;

    const setSalForm = document.getElementById('settings-salary-form');
    if (setSalForm) {
      setSalForm.elements.savingsGoalPct.addEventListener('input', (e) => { document.getElementById('settings-goal-lbl').textContent = `${e.target.value}%`; });
      setSalForm.addEventListener('submit', (ev) => {
        ev.preventDefault();
        state.settings.currency = setSalForm.elements.currency.value;
        state.settings.salary = Math.max(0, Number(setSalForm.elements.salary.value) || 0);
        state.settings.extraIncome = Math.max(0, Number(setSalForm.elements.extraIncome.value) || 0);
        state.settings.savingsGoalPct = Number(setSalForm.elements.savingsGoalPct.value) || 0;
        state.settings.usingSampleData = false;
        saveState(); render(); showToast('Salary & goal saved');
      });
    }

    const sEl = document.getElementById('exp-search');
    if (sEl) sEl.addEventListener('input', (e) => {
      ui.search = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const again = document.getElementById('exp-search');
      if (again) { again.focus(); again.setSelectionRange(pos, pos); }
    });
    const cEl = document.getElementById('exp-filter-cat');
    if (cEl) cEl.addEventListener('change', (e) => { ui.categoryFilter = e.target.value; render(); });
    const tEl = document.getElementById('exp-filter-type');
    if (tEl) tEl.addEventListener('change', (e) => { ui.typeFilter = e.target.value; render(); });
    const imp = document.getElementById('import-json');
    if (imp) imp.addEventListener('change', (ev) => {
      const f = ev.target.files?.[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (parsed.settings && Array.isArray(parsed.expenses)) { state = parsed; applyTheme(); saveState(); render(); showToast('Backup restored'); }
        } catch { showToast('Invalid JSON file'); }
      };
      reader.readAsText(f);
    });

    const simSliders = document.querySelectorAll('[data-sim-cat]');
    if (simSliders.length > 0) {
      const simList = (sum.catRank.filter(c => c.type === 'want').slice(0, 3).length > 0 ? sum.catRank.filter(c => c.type === 'want').slice(0, 3) : sum.catRank.slice(0, 3));
      simSliders.forEach(sl => sl.addEventListener('input', () => {
        const id = sl.dataset.simCat, p = Number(sl.value);
        ui.simCuts[id] = p;
        const c = simList.find(x => x.id === id);
        const lbl = document.querySelector(`[data-sim-lbl="${id}"]`);
        if (lbl && c) lbl.textContent = `-${p}% · save ${fmt((c.amount * p) / 100)}/mo`;
        const extra = simList.reduce((acc, item) => acc + (item.amount * (ui.simCuts[item.id] ?? 15)) / 100, 0);
        const newMo = Math.max(0, sum.projectedSavings) + extra;
        document.getElementById('sim-mo').textContent = `+${fmt(extra)}`;
        document.getElementById('sim-year').textContent = `+${fmt(extra * 12)}`;
        document.getElementById('sim-rate').textContent = `${(sum.income > 0 ? (newMo / sum.income) * 100 : 0).toFixed(1)}%`;
        const efM = newMo > 0 ? Math.ceil((Math.max(sum.needsSpent, sum.income * 0.5) * 3) / newMo) : null;
        document.getElementById('sim-ef').textContent = efM ? `~${efM} mo` : 'Adjust trims';
      }));
    }
  }

  function downloadFile(name, content, type) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([content], { type }));
    a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
  }

  document.addEventListener('click', async (ev) => {
    const tab = ev.target.closest('[data-tab]');
    if (tab) { ui.tab = tab.dataset.tab; render(); return; }
    const el = ev.target.closest('[data-action]');
    if (!el) return;
    const act = el.dataset.action;
    if (act === 'backdropClose' && ev.target === el) return closeModal();
    if (act === 'closeModal') return closeModal();
    if (act === 'prevMonth') { ui.monthKey = shiftMonth(ui.monthKey, -1); return render(); }
    if (act === 'nextMonth') { ui.monthKey = shiftMonth(ui.monthKey, 1); return render(); }
    if (act === 'openAdd') return openExpenseModal();
    if (act === 'editExpense') return openExpenseModal(el.dataset.id);
    if (act === 'openSalary') return openSalaryModal();
    if (act === 'setTheme') { state.settings.theme = el.dataset.theme; applyTheme(); saveState(); return render(); }
    if (act === 'deleteExpense') {
      const victim = state.expenses.find(e => e.id === el.dataset.id);
      if (victim) { state.expenses = state.expenses.filter(e => e.id !== el.dataset.id); saveState(); closeModal(); render(); showToast('Expense deleted', victim); }
    }
    if (act === 'undoDelete' && ui.undoItem) {
      state.expenses.push(ui.undoItem); saveState(); ui.undoItem = null; render(); showToast('Restored');
    }
    if (act === 'applyTarget') {
      state.settings.categoryTargets = state.settings.categoryTargets || {};
      state.settings.categoryTargets[el.dataset.cat] = Number(el.dataset.val);
      saveState(); render(); showToast(`Goal set for ${getCategory(el.dataset.cat).label}`);
    }
    if (act === 'startFresh') { state.expenses = []; state.settings.usingSampleData = false; state.settings.categoryTargets = {}; saveState(); render(); showToast('Ready to track'); }
    if (act === 'loadSample') { state.expenses = buildSampleExpenses(state.settings.currency); state.settings.salary = getCurrency().sampleSalary; state.settings.usingSampleData = true; saveState(); render(); showToast('Sample loaded'); }
    if (act === 'exportJson') { downloadFile(`spendwise-backup-${todayISO()}.json`, JSON.stringify(state, null, 2), 'application/json'); showToast('Backup downloaded'); }
    if (act === 'exportCsv') {
      const rows = [['Date', 'Category', 'Type', 'Note', 'Amount', 'Currency']];
      getMonthExpenses(ui.monthKey).forEach(e => rows.push([e.date, getCategory(e.category).label, e.type || getCategory(e.category).type, `"${(e.note || '').replace(/"/g, '""')}"`, e.amount, state.settings.currency]));
      downloadFile(`spendwise-${ui.monthKey}.csv`, rows.map(r => r.join(',')).join('\n'), 'text/csv');
      showToast('CSV exported');
    }
    if (act === 'shareApp') {
      const shareUrl = window.location.href.split('#')[0];
      const shareData = { title: 'SpendWise', text: 'Track daily expenses against your salary and get smart saving tips:', url: shareUrl };
      if (navigator.share) {
        try { await navigator.share(shareData); return; } catch (e) { if (e && e.name === 'AbortError') return; }
      }
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast('App link copied to clipboard');
      } catch {
        window.prompt('Copy this link to share SpendWise:', shareUrl);
      }
      return;
    }
    if (act === 'installPwa' && deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      render();
    }
  });

  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    render();
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  render();
})();
