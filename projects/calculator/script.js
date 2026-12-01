// ── State ────────────────────────────────────────────────
let current     = '0';
let previous    = '';
let operator    = '';
let shouldReset = false;

const resEl = document.getElementById('result');
const expEl = document.getElementById('expression');

// ── Update display ───────────────────────────────────────
function update() {
  resEl.textContent = current;
}

// ── Number input ─────────────────────────────────────────
function num(d) {
  if (shouldReset) {
    current     = d;
    shouldReset = false;
  } else {
    current = (current === '0' && d !== '.') ? d : current + d;
  }
  if (current.length > 12) current = current.slice(0, 12);
  update();
}

// ── Decimal point ────────────────────────────────────────
function dot() {
  if (shouldReset) {
    current     = '0.';
    shouldReset = false;
    update();
    return;
  }
  if (!current.includes('.')) {
    current += '.';
    update();
  }
}

// ── Operator ─────────────────────────────────────────────
function op(o) {
  if (operator && !shouldReset) equals(true);
  previous    = current;
  operator    = o;
  shouldReset = true;

  const sym = { '+': '+', '-': '−', '*': '×', '/': '÷' }[o];
  expEl.textContent = `${previous} ${sym}`;
}

// ── Equals ───────────────────────────────────────────────
function equals(chain = false) {
  if (!operator) return;

  const a = parseFloat(previous);
  const b = parseFloat(current);
  let res;

  switch (operator) {
    case '+': res = a + b; break;
    case '-': res = a - b; break;
    case '*': res = a * b; break;
    case '/': res = b === 0 ? 'Error' : a / b; break;
  }

  if (!chain) {
    const sym = { '+': '+', '-': '−', '*': '×', '/': '÷' }[operator];
    expEl.textContent = `${previous} ${sym} ${current} =`;
    operator = '';
  }

  current     = res === 'Error' ? 'Error' : String(parseFloat(res.toFixed(10)));
  shouldReset = true;
  update();
}

// ── Clear ────────────────────────────────────────────────
function clear_() {
  current     = '0';
  previous    = '';
  operator    = '';
  shouldReset = false;
  expEl.textContent = '';
  update();
}

// ── Toggle sign ──────────────────────────────────────────
function toggleSign() {
  if (current !== '0' && current !== 'Error') {
    current = current.startsWith('-') ? current.slice(1) : '-' + current;
  }
  update();
}

// ── Percentage ───────────────────────────────────────────
function percent() {
  current = String(parseFloat(current) / 100);
  update();
}

// ── Keyboard support ─────────────────────────────────────
document.addEventListener('keydown', e => {
  if ('0123456789'.includes(e.key))         num(e.key);
  else if (e.key === '.')                   dot();
  else if (['+','-','*','/'].includes(e.key)) op(e.key);
  else if (e.key === 'Enter' || e.key === '=') equals();
  else if (e.key === 'Backspace') {
    current = current.length > 1 ? current.slice(0, -1) : '0';
    update();
  }
  else if (e.key === 'Escape') clear_();
});
