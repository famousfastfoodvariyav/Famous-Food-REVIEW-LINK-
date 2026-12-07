const form = document.getElementById('reviewForm');
const draftBox = document.getElementById('draftBox');
const draftText = document.getElementById('draftText');
const ratingLabel = document.getElementById('ratingLabel');
let currentDraft = '';

document.getElementById('year').textContent = new Date().getFullYear();

const phrases = {
  en: {
    start: ["My visit to Famous Fast Food Variyav was", "I visited Famous Fast Food Variyav and my experience was", "At Famous Fast Food Variyav, I would describe my experience as"],
    ratings: {
      5: ["excellent", "very enjoyable", "wonderful"],
      4: ["good", "very nice", "positive"],
      3: ["average", "okay overall", "mixed"],
      2: ["below my expectations", "not very satisfying", "disappointing"],
      1: ["unsatisfactory", "disappointing", "not a good experience"]
    },
    detail: ["One thing I noticed was", "I would like to mention", "During my visit,"],
    end: ["This is my honest feedback based on my visit.", "I am sharing this feedback from my own experience.", "These are my personal thoughts about my visit."]
  },
  gu: {
    start: ["Famous Fast Food Variyav માં મારી મુલાકાતનો અનુભવ", "મેં Famous Fast Food Variyav ની મુલાકાત લીધી અને મારો અનુભવ", "Famous Fast Food Variyav વિશે મારો અનુભવ"],
    ratings: {5:["ખૂબ સરસ રહ્યો","ઉત્તમ રહ્યો","ખૂબ આનંદદાયક રહ્યો"],4:["સારો રહ્યો","ખૂબ સારો રહ્યો","સંતોષકારક રહ્યો"],3:["સરેરાશ રહ્યો","ઠીકઠાક રહ્યો","મિશ્ર રહ્યો"],2:["મારી અપેક્ષા કરતાં ઓછો રહ્યો","ખાસ સંતોષકારક નહોતો","નિરાશાજનક રહ્યો"],1:["સારો નહોતો","અસંતોષકારક રહ્યો","નિરાશાજનક રહ્યો"]},
    detail: ["મારી મુલાકાત દરમિયાન","હું ખાસ જણાવવા માંગુ છું કે","મને એક વાત નોંધવા જેવી લાગી કે"],
    end: ["આ મારી પોતાની મુલાકાત પર આધારિત સાચો અભિપ્રાય છે.","આ પ્રતિસાદ મારો વ્યક્તિગત અનુભવ દર્શાવે છે.","મારી મુલાકાત અંગેનો આ મારો સાચો પ્રતિસાદ છે."]
  },
  hi: {
    start: ["Famous Fast Food Variyav में मेरा अनुभव", "मैंने Famous Fast Food Variyav का दौरा किया और मेरा अनुभव", "Famous Fast Food Variyav में मेरी मुलाकात का अनुभव"],
    ratings: {5:["बहुत शानदार रहा","बेहतरीन रहा","बहुत अच्छा रहा"],4:["अच्छा रहा","काफी अच्छा रहा","संतोषजनक रहा"],3:["औसत रहा","ठीक-ठाक रहा","मिला-जुला रहा"],2:["उम्मीद से कम रहा","ज्यादा संतोषजनक नहीं रहा","निराशाजनक रहा"],1:["अच्छा नहीं रहा","असंतोषजनक रहा","निराशाजनक रहा"]},
    detail: ["मेरी मुलाकात के दौरान","मैं यह बताना चाहूंगा कि","मैं एक बात साझा करना चाहूंगा:"],
    end: ["यह मेरी अपनी मुलाकात पर आधारित ईमानदार राय है।","यह प्रतिक्रिया मेरा व्यक्तिगत अनुभव बताती है।","यह मेरी मुलाकात के बारे में सच्ची प्रतिक्रिया है।"]
  }
};

function pick(list) { return list[Math.floor(Math.random() * list.length)]; }

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('customerName').value.trim();
  const rating = Number(new FormData(form).get('rating'));
  const language = document.getElementById('language').value;
  const selected = [...document.querySelectorAll('input[name="experience"]:checked')].map(x => x.value);
  const details = document.getElementById('details').value.trim();
  const p = phrases[language];

  // Drafts use only the customer's chosen rating and supplied experience details.
  // No product, service, or quality claims are invented.
  let sentence = `${pick(p.start)} ${pick(p.ratings[rating])}.`;
  if (selected.length) {
    const joined = selected.length === 1 ? selected[0] : selected.slice(0, -1).join(', ') + ' and ' + selected[selected.length - 1];
    sentence += ` ${pick(p.detail)} ${joined}.`;
  }
  if (details) sentence += ` ${details}`;
  sentence += ` ${pick(p.end)}`;
  currentDraft = sentence;

  draftText.textContent = sentence;
  ratingLabel.textContent = `${rating} / 5 stars`;
  draftBox.hidden = false;
  draftBox.scrollIntoView({behavior:'smooth', block:'nearest'});
});

document.getElementById('copyBtn').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(currentDraft);
    document.getElementById('copyBtn').textContent = 'Copied!';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(draftText);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    document.getElementById('copyBtn').textContent = 'Select and copy';
  }
});
