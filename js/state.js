/* =========================================================
   PSiUM · Test 2 Mastery — Global Namespace, State & Math Utils
   ========================================================= */

(function () {
  const STORAGE_KEY = 'psium_test2_progress_v1';

  const defaultState = {
    currentView: 'module', // 'module' | 'flashcards' | 'exam' | 'cheatsheet'
    currentModuleId: 'm1-viz',
    masteredModules: [],
    answeredQuestions: {}, // { questionId: { selectedIndex, isCorrect } }
    knownFlashcards: [],
    examHistory: [] // [{ date, scorePct, grade, total, correct }]
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultState));
      const parsed = JSON.parse(raw);
      return Object.assign({}, JSON.parse(JSON.stringify(defaultState)), parsed);
    } catch (e) {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(window.PSIUM.state));
    } catch (e) {
      // ignore storage quota errors
    }
  }

  function resetState() {
    window.PSIUM.state = JSON.parse(JSON.stringify(defaultState));
    saveState();
  }

  // Math & Stats Helpers
  const math = {
    sum(arr) {
      return arr.reduce((a, b) => a + b, 0);
    },
    mean(arr) {
      if (!arr.length) return 0;
      return math.sum(arr) / arr.length;
    },
    sorted(arr) {
      return arr.slice().sort((a, b) => a - b);
    },
    quantile(sortedArr, q) {
      if (!sortedArr.length) return 0;
      const pos = (sortedArr.length - 1) * q;
      const base = Math.floor(pos);
      const rest = pos - base;
      if (sortedArr[base + 1] !== undefined) {
        return sortedArr[base] + rest * (sortedArr[base + 1] - sortedArr[base]);
      }
      return sortedArr[base];
    },
    median(arr) {
      return math.quantile(math.sorted(arr), 0.5);
    },
    variance(arr, sample = true) {
      if (arr.length < (sample ? 2 : 1)) return 0;
      const m = math.mean(arr);
      const ss = arr.reduce((acc, v) => acc + (v - m) * (v - m), 0);
      return ss / (sample ? arr.length - 1 : arr.length);
    },
    std(arr, sample = true) {
      return Math.sqrt(math.variance(arr, sample));
    },
    pearson(xs, ys) {
      const n = Math.min(xs.length, ys.length);
      if (n < 2) return 0;
      const mx = math.mean(xs.slice(0, n));
      const my = math.mean(ys.slice(0, n));
      let num = 0, dx2 = 0, dy2 = 0;
      for (let i = 0; i < n; i++) {
        const dx = xs[i] - mx;
        const dy = ys[i] - my;
        num += dx * dy;
        dx2 += dx * dx;
        dy2 += dy * dy;
      }
      const den = Math.sqrt(dx2 * dy2);
      return den === 0 ? 0 : num / den;
    },
    euclid(a, b) {
      let s = 0;
      for (let i = 0; i < a.length; i++) {
        const d = a[i] - b[i];
        s += d * d;
      }
      return Math.sqrt(s);
    },
    round(val, digits = 2) {
      const f = Math.pow(10, digits);
      return Math.round(val * f) / f;
    },
    clamp(v, min, max) {
      return Math.max(min, Math.min(max, v));
    }
  };

  // HiDPI Canvas helper
  function setupCanvas(canvas, cssWidth, cssHeight) {
    const dpr = window.devicePixelRatio || 1;
    const width = cssWidth || canvas.parentElement.clientWidth - 20 || 640;
    const height = cssHeight || 340;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, width, height };
  }

  // Grade calculation helper
  function computeEstimateGrade() {
    const state = window.PSIUM.state;
    const totalMods = (window.PSIUM.modules || []).length || 10;
    const masteredRatio = state.masteredModules.length / totalMods;

    const totalQ = (window.PSIUM.questions || []).length || 50;
    const answeredVals = Object.values(state.answeredQuestions);
    const correctCount = answeredVals.filter(a => a.isCorrect).length;
    const quizScore = answeredVals.length > 0 ? correctCount / Math.max(answeredVals.length, 10) : 0;

    const lastExam = state.examHistory.length > 0 ? state.examHistory[state.examHistory.length - 1].scorePct / 100 : null;

    const composite = lastExam !== null
      ? 0.4 * masteredRatio + 0.3 * quizScore + 0.3 * lastExam
      : 0.55 * masteredRatio + 0.45 * quizScore;

    if (composite >= 0.88) return '5.0';
    if (composite >= 0.76) return '4.5';
    if (composite >= 0.64) return '4.0';
    if (composite >= 0.52) return '3.5';
    if (composite >= 0.40) return '3.0';
    return '2.0';
  }

  window.PSIUM = {
    modules: [],
    labs: {},
    questions: [],
    flashcards: [],
    cheatsheet: null,
    state: loadState(),
    saveState,
    resetState,
    math,
    setupCanvas,
    computeEstimateGrade
  };
})();
