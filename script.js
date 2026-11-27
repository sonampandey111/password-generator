const WORDS = [
  'cyber', 'shield', 'aurora', 'matrix', 'falcon', 'velvet',
  'quartz', 'nebula', 'cipher', 'summit', 'beacon', 'timber',
  'spark', 'horizon', 'cobalt', 'prism', 'anchor', 'glacier',
];

const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()-_=+[]{};:,.?/';

const outputEl = document.getElementById('passwordOutput');
const lengthRange = document.getElementById('lengthRange');
const lengthValue = document.getElementById('lengthValue');
const optLower = document.getElementById('optLower');
const optUpper = document.getElementById('optUpper');
const optNumbers = document.getElementById('optNumbers');
const optSymbols = document.getElementById('optSymbols');
const charOptions = document.getElementById('charOptions');
const strengthFill = document.getElementById('strengthFill');
const strengthText = document.getElementById('strengthText');
const statusMsg = document.getElementById('statusMsg');

let mode = 'random';

function secureRandomInt(max) {
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  return arr[0] % max;
}

function updateStrength(pwd, poolSize) {
  const entropy = Math.round(pwd.length * Math.log2(Math.max(2, poolSize)));
  let label = 'Weak';
  let color = '#ef4444';
  let width = 30;

  if (entropy >= 80) {
    label = 'Very Strong';
    color = '#22c55e';
    width = 100;
  } else if (entropy >= 55) {
    label = 'Strong';
    color = '#84cc16';
    width = 76;
  } else if (entropy >= 36) {
    label = 'Moderate';
    color = '#f59e0b';
    width = 52;
  }

  strengthFill.style.width = `${width}%`;
  strengthFill.style.background = color;
  strengthText.textContent = `${label} · ~${entropy} bits`;
}

function generate() {
  statusMsg.textContent = '';
  const length = Number(lengthRange.value);

  if (mode === 'passphrase') {
    const wordCount = Math.max(3, Math.min(6, Math.round(length / 4)));
    const picked = Array.from({ length: wordCount }, () => WORDS[secureRandomInt(WORDS.length)]);
    const phrase = picked.join('-');
    outputEl.value = phrase;
    updateStrength(phrase, 26);
    return;
  }

  if (mode === 'hybrid') {
    const w1 = WORDS[secureRandomInt(WORDS.length)];
    const w2 = WORDS[secureRandomInt(WORDS.length)];
    const cap1 = w1.charAt(0).toUpperCase() + w1.slice(1);
    const cap2 = w2.charAt(0).toUpperCase() + w2.slice(1);
    const num = secureRandomInt(90) + 10;
    const sym = SYMBOLS[secureRandomInt(SYMBOLS.length)];
    const hybrid = `${cap1}${num}${cap2}${sym}`;
    outputEl.value = hybrid;
    updateStrength(hybrid, 62);
    return;
  }

  let pool = '';
  if (optLower.checked) pool += LOWER;
  if (optUpper.checked) pool += UPPER;
  if (optNumbers.checked) pool += NUMBERS;
  if (optSymbols.checked) pool += SYMBOLS;

  if (!pool) {
    statusMsg.textContent = 'Please select at least one character type.';
    return;
  }

  let result = '';
  for (let i = 0; i < length; i += 1) {
    result += pool[secureRandomInt(pool.length)];
  }
  outputEl.value = result;
  updateStrength(result, pool.length);
}

document.querySelectorAll('.tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((t) => t.classList.remove('active'));
    btn.classList.add('active');
    mode = btn.dataset.mode;
    charOptions.style.display = mode === 'random' ? 'grid' : 'none';
    generate();
  });
});

lengthRange.addEventListener('input', () => {
  lengthValue.textContent = lengthRange.value;
  generate();
});

[optLower, optUpper, optNumbers, optSymbols].forEach((el) => {
  el.addEventListener('change', generate);
});

document.getElementById('regenBtn').addEventListener('click', generate);

document.getElementById('copyBtn').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(outputEl.value);
    statusMsg.textContent = 'Copied password to clipboard!';
  } catch {
    outputEl.select();
    document.execCommand('copy');
    statusMsg.textContent = 'Copied password!';
  }
});

generate();
