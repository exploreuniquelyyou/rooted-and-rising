/*
 * Copyright ©2026 Lisa Tang Group, LLC dba Explore Uniquely You. All Rights Reserved.
 *
 * This source code and associated materials are protected by copyright law.
 * No permission is granted to copy, modify, distribute, or use this code,
 * in whole or in part, without prior written permission from the copyright holder.
 */

// ---------- CARD DATA ----------
const cards = [
  // Resilience & Self-Worth (11 cards)
  { title: "Unshaken Core", subtitle: "Strong Worth Remains", message: "My value is not tied to a role or title. I carry my worth within me.", category: "Resilience & Self-Worth" },
  { title: "Rooted Strength", subtitle: "I Am Enough", message: "Even in uncertainty, I know I am capable, worthy, and resilient.", category: "Resilience & Self-Worth" },
  { title: "Inner Anchor", subtitle: "Worth Never Wavers", message: "No circumstance can diminish the truth of my value.", category: "Resilience & Self-Worth" },
  { title: "Solid Ground", subtitle: "Confidence Runs Deep", message: "I remain steady in who I am, no matter what changes around me.", category: "Resilience & Self-Worth" },
  { title: "Light Within", subtitle: "My Value Shines", message: "My brilliance and gifts shine brighter than any job title.", category: "Resilience & Self-Worth" },
  { title: "True Identity", subtitle: "Beyond Job Labels", message: "I am more than my role\u2014I am a whole and worthy being.", category: "Resilience & Self-Worth" },
  { title: "Strength Rising", subtitle: "Unbreakable Inner Core", message: "Challenges do not define me; they reveal my strength.", category: "Resilience & Self-Worth" },
  { title: "Inherent Worth", subtitle: "Whole and Worthy", message: "My effort has meaning, my journey has value, and I am enough.", category: "Resilience & Self-Worth" },
  { title: "Brave Spirit", subtitle: "Courage Within Grows", message: "I face this transition with courage, dignity, and hope.", category: "Resilience & Self-Worth" },
  { title: "Centered Power", subtitle: "Steady Heart Strong", message: "I stay centered in my truth, confident in my future.", category: "Resilience & Self-Worth" },
  { title: "Worthy Always", subtitle: "My True Essence", message: "My worth is permanent, untouchable, and always within me.", category: "Resilience & Self-Worth" },

  // Letting Go & Healing (10 cards)
  { title: "Gentle Release", subtitle: "Let Go Now", message: "I release what no longer serves me and open space for peace.", category: "Letting Go & Healing" },
  { title: "Healing Pause", subtitle: "Tender Inner Reset", message: "It's safe to pause. I allow time for my heart to mend and renew.", category: "Letting Go & Healing" },
  { title: "Release Weight", subtitle: "Breathe It Out", message: "I exhale the heaviness of the past and make space for newness.", category: "Letting Go & Healing" },
  { title: "Soft Closure", subtitle: "Peaceful Goodbyes Heal", message: "I honor what has been, and I lovingly let it go.", category: "Letting Go & Healing" },
  { title: "Forgive Myself", subtitle: "Compassion Always Wins", message: "I release blame, regret, and shame. I meet myself with compassion.", category: "Letting Go & Healing" },
  { title: "Flowing Onward", subtitle: "Past Dissolves Now", message: "I allow the river of life to carry me forward with grace.", category: "Letting Go & Healing" },
  { title: "Healing Light", subtitle: "Warmth Restores Me", message: "Gentle healing light surrounds me, restoring hope within.", category: "Letting Go & Healing" },
  { title: "Clear Space", subtitle: "Open Heart Ahead", message: "As I let go, I create space for fresh blessings to arrive.", category: "Letting Go & Healing" },
  { title: "Kind Embrace", subtitle: "Kindness For Me", message: "I speak to myself with softness, patience, and care.", category: "Letting Go & Healing" },
  { title: "Open Heart", subtitle: "Releasing Brings Freedom", message: "Letting go is not loss; it is liberation.", category: "Letting Go & Healing" },

  // New Opportunities (10 cards)
  { title: "Fresh Horizon", subtitle: "Doors Now Open", message: "Every ending creates space for beginnings I hadn't yet imagined.", category: "New Opportunities" },
  { title: "Path Awakens", subtitle: "Next Chapter Emerging", message: "I trust the unknown path before me. It leads to aligned opportunities.", category: "New Opportunities" },
  { title: "Bright Gateway", subtitle: "Step Forward Now", message: "I walk through new doors with courage and anticipation.", category: "New Opportunities" },
  { title: "Next Chapter", subtitle: "Possibility Awaits Me", message: "This moment is a threshold to exciting, undiscovered opportunities.", category: "New Opportunities" },
  { title: "New Dawn", subtitle: "Promise Of Change", message: "Every sunrise reminds me of the endless opportunities ahead.", category: "New Opportunities" },
  { title: "Clear Direction", subtitle: "Guided Forward Steps", message: "I am led toward paths that align with my soul's purpose.", category: "New Opportunities" },
  { title: "Fresh Start", subtitle: "Beginning Again Strong", message: "Starting anew is a gift, and I embrace it fully.", category: "New Opportunities" },
  { title: "Aligned Path", subtitle: "Trust The Journey", message: "The right career path is opening before me, step by step.", category: "New Opportunities" },
  { title: "Golden Doors", subtitle: "Welcome Newness In", message: "Opportunities arrive at the perfect time. I am ready to receive them.", category: "New Opportunities" },
  { title: "Infinite Choices", subtitle: "Future Wide Open", message: "There are countless ways my skills can shine in the world.", category: "New Opportunities" },

  // Abundance Mindset (11 cards)
  { title: "Overflow Ahead", subtitle: "Trust In Flow", message: "Abundance is already on its way to me. I welcome it fully.", category: "Abundance Mindset" },
  { title: "Career Bloom", subtitle: "Prosperity Within Reach", message: "The right opportunities unfold naturally. I am guided toward prosperity.", category: "Abundance Mindset" },
  { title: "Magnetic Growth", subtitle: "Attract With Ease", message: "I naturally attract the people and opportunities aligned with my highest good.", category: "Abundance Mindset" },
  { title: "Wealth Within", subtitle: "Overflowing Potential Here", message: "Abundance begins inside me and flows outward.", category: "Abundance Mindset" },
  { title: "Open Hands", subtitle: "Ready To Receive", message: "I open my hands, my heart, and my life to new abundance.", category: "Abundance Mindset" },
  { title: "Unlimited Flow", subtitle: "Prosperity All Around", message: "I see abundance everywhere, and it continues to expand.", category: "Abundance Mindset" },
  { title: "Blessings Near", subtitle: "Trust Abundance Now", message: "I am surrounded by blessings, seen and unseen.", category: "Abundance Mindset" },
  { title: "Generous Spirit", subtitle: "Give and Grow", message: "The more I share, the more abundance flows back to me.", category: "Abundance Mindset" },
  { title: "Aligned Wealth", subtitle: "Purpose Creates Prosperity", message: "Work aligned with my purpose naturally brings prosperity.", category: "Abundance Mindset" },
  { title: "Fruitful Path", subtitle: "Success Blossoms Here", message: "The seeds I plant now grow into abundant opportunities.", category: "Abundance Mindset" },
  { title: "Endless Supply", subtitle: "Overflow Comes Easily", message: "The universe is abundant, and I am part of its flow.", category: "Abundance Mindset" },

  // Self-Care & Balance (10 cards)
  { title: "Sacred Rest", subtitle: "Time To Restore", message: "This is my time to rest, recharge, and rise stronger.", category: "Self-Care & Balance" },
  { title: "Gentle Balance", subtitle: "Nurture My Energy", message: "I honor my body and spirit by choosing balance in all things.", category: "Self-Care & Balance" },
  { title: "Quiet Space", subtitle: "Stillness Heals Me", message: "I allow myself moments of silence to restore inner clarity.", category: "Self-Care & Balance" },
  { title: "Daily Renewal", subtitle: "Care For Self", message: "I choose small, nourishing acts of care each day.", category: "Self-Care & Balance" },
  { title: "Healthy Boundaries", subtitle: "Protect My Peace", message: "Saying no with love keeps my energy aligned and whole.", category: "Self-Care & Balance" },
  { title: "Soul Rest", subtitle: "Breathe, Pause, Heal", message: "Rest is productive. My spirit restores in stillness.", category: "Self-Care & Balance" },
  { title: "Harmony Within", subtitle: "Body, Mind, Spirit", message: "I care for my body, mind, and spirit equally and lovingly.", category: "Self-Care & Balance" },
  { title: "Calm Center", subtitle: "Peaceful Grounding", message: "I breathe deeply, finding balance in this present moment.", category: "Self-Care & Balance" },
  { title: "Self-Priority", subtitle: "I Choose Me", message: "Caring for myself first strengthens all areas of my life.", category: "Self-Care & Balance" },
  { title: "Steady Rhythm", subtitle: "Balance Brings Strength", message: "Life unfolds more beautifully when I honor my natural rhythm.", category: "Self-Care & Balance" }
];

const categories = [
  "Resilience & Self-Worth",
  "Letting Go & Healing",
  "New Opportunities",
  "Abundance Mindset",
  "Self-Care & Balance"
];

const categoryColors = {
  "Resilience & Self-Worth": { bg: "#4D334D", text: "#FFF5E6" },
  "Letting Go & Healing":    { bg: "#99CCCC", text: "#333333" },
  "New Opportunities":       { bg: "#FFCC66", text: "#282828" },
  "Abundance Mindset":       { bg: "#517b51", text: "#FAFAF0" },
  "Self-Care & Balance":     { bg: "#B2AACC", text: "#2D1E3C" }
};

// ---------- ELEMENTS ----------
const $ = (id) => document.getElementById(id);
const selectScreen = $('select-screen');
const drawScreen = $('draw-screen');
const categoryList = $('category-list');
const selectAllBtn = $('select-all-btn');
const continueBtn = $('continue-btn');
const drawingFrom = $('drawing-from');
const deckView = $('deck-view');
const deck = $('deck');
const shuffling = $('shuffling');
const changeBtn = $('change-btn');
const drawBtn = $('draw-btn');
const cardView = $('card-view');
const cardBox = $('card');
const newReadingBtn = $('new-reading-btn');
const drawAnotherBtn = $('draw-another-btn');

const CHECK_SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';

// ---------- STATE ----------
let selected = [];
let shuffleTimer = null;
const catButtons = {};

// ---------- CATEGORY SELECTION ----------
categories.forEach((cat) => {
  const c = categoryColors[cat];
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'cat-btn';
  btn.style.backgroundColor = c.bg;
  btn.style.borderColor = c.bg;
  btn.style.color = c.text;
  btn.setAttribute('aria-pressed', 'false');

  const label = document.createElement('span');
  label.textContent = cat;

  const check = document.createElement('span');
  check.className = 'check';
  check.setAttribute('aria-hidden', 'true');
  check.innerHTML = CHECK_SVG;
  check.hidden = true;

  btn.append(label, check);
  btn.addEventListener('click', () => toggleCategory(cat));
  categoryList.appendChild(btn);
  catButtons[cat] = { btn, check };
});

function updateSelection() {
  categories.forEach((cat) => {
    const isSelected = selected.includes(cat);
    catButtons[cat].check.hidden = !isSelected;
    catButtons[cat].btn.setAttribute('aria-pressed', String(isSelected));
  });
  continueBtn.disabled = selected.length === 0;
}

function toggleCategory(cat) {
  selected = selected.includes(cat)
    ? selected.filter((c) => c !== cat)
    : [...selected, cat];
  updateSelection();
}

selectAllBtn.addEventListener('click', () => {
  selected = [...categories];
  updateSelection();
});

// ---------- SCREEN FLOW ----------
function showSelect() {
  clearTimeout(shuffleTimer);
  drawScreen.hidden = true;
  selectScreen.hidden = false;
}

function showDeck() {
  cardView.hidden = true;
  cardView.classList.remove('visible');
  deckView.hidden = false;
  deck.hidden = false;
  shuffling.hidden = true;
  drawBtn.disabled = false;
  drawBtn.textContent = 'Draw Card';
}

continueBtn.addEventListener('click', () => {
  if (selected.length === 0) return;
  selectScreen.hidden = true;
  drawScreen.hidden = false;
  drawingFrom.textContent = 'Drawing from: ' + selected.join(', ');
  showDeck();
});

changeBtn.addEventListener('click', showSelect);

function shuffleAndDraw() {
  drawBtn.disabled = true;
  drawBtn.textContent = 'Shuffling...';
  deck.hidden = true;
  shuffling.hidden = false;

  const available = cards.filter((c) => selected.includes(c.category));

  shuffleTimer = setTimeout(() => {
    const card = available[Math.floor(Math.random() * available.length)];
    showCard(card);
  }, 1500);
}

function showCard(card) {
  const colors = categoryColors[card.category];
  cardBox.style.backgroundColor = colors.bg;
  cardBox.style.color = colors.text;
  $('card-category').textContent = card.category;
  $('card-title').textContent = card.title;
  $('card-subtitle').textContent = card.subtitle;
  $('card-message').textContent = card.message;

  deckView.hidden = true;
  cardView.hidden = false;
  cardView.classList.remove('visible');
  void cardView.offsetWidth; // force a reflow so the fade-in plays

  requestAnimationFrame(() => {
    setTimeout(() => {
      cardView.classList.add('visible');
      cardView.focus({ preventScroll: true });
    }, 50);
  });
}

drawBtn.addEventListener('click', shuffleAndDraw);
drawAnotherBtn.addEventListener('click', showDeck);

newReadingBtn.addEventListener('click', () => {
  selected = [];
  updateSelection();
  showDeck();
  showSelect();
});

updateSelection();