/* ══════════════════════════════════════════════════════════════════════════
   SamaPaalu — app.js  v3 (Crextio & Neobank Inspired Clean Architecture)
   - Continuous Web Speech with Silence Guard
   - Deterministic Fair-Pricing & Integer Split Fairness Algorithm
   - Natural Human-Paced Audio Synthesis
   - Multi-Lingual: Kannada (kn-IN), Hindi (hi-IN), Indian English (en-IN)
══════════════════════════════════════════════════════════════════════════ */
'use strict';

/* ─────────────────────────────────────────────
   1. CONFIGURATION
───────────────────────────────────────────── */
const CONFIG = {
  laborHoursPerItem:     1.2,
  laborRatePerHour:      30,      // ₹30/hour
  laborAllowancePerItem: 36,      // 1.2 × 30 = ₹36/item
  groupReservePerItem:    4,      // ₹4/item
  amberThreshold:        0.15,    // 15% shortfall boundary
  silenceMs:            2600,     // 2.6s silence stops recognition naturally
};

/* ─────────────────────────────────────────────
   2. MULTILINGUAL STRINGS
───────────────────────────────────────────── */
const L = {
  kn: {
    langName: 'ಕನ್ನಡ',
    entryTitle: 'ಆದೇಶವನ್ನು ಧ್ವನಿಯಲ್ಲಿ ಹೇಳಿ',
    entrySub: 'ಸಂಖ್ಯೆ, ಸಾಮಗ್ರಿ ಖರ್ಚು, ಸದಸ್ಯರ ಸಂಖ್ಯೆ ಮತ್ತು ಕೊಟ್ಟ ಬೆಲೆಯನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಹೇಳಿ.',
    voiceReady: 'ಧ್ವನಿ ಸಿದ್ಧವಾಗಿದೆ',
    micLabel: 'ಮಾತನಾಡಲು ಒತ್ತಿರಿ',
    micListening: 'ಆಲಿಸುತ್ತಿದ್ದೇವೆ…',
    micStop: 'ನಿಲ್ಲಿಸಿ',
    transcriptLabel: 'ಹೇಳಿದ ಅಥವಾ ಟೈಪ್ ಮಾಡಿದ ಆದೇಶ',
    transcriptPlaceholder: 'ಉದಾ: 500 ಹತ್ತಿ ಚೀಲ, ₹17500 ಸಾಮಗ್ರಿ ಖರ್ಚು, 12 ಸದಸ್ಯರು, 10 ದಿನ, ₹50 ಕೊಟ್ಟ ಬೆಲೆ',
    btnParse: 'ವಿವರಗಳನ್ನು ತೆಗೆಯಿರಿ →',
    exampleTitle: 'ಮಾದರಿ ಆದೇಶ ವಾಕ್ಯ',
    exampleText: '"500 ಹತ್ತಿ ಚೀಲ ಆದೇಶ ಬಂದಿದೆ. ಒಟ್ಟು ಸಾಮಗ್ರಿ ಖರ್ಚು 17500 ರೂಪಾಯಿ. ನಮ್ಮ ಗುಂಪಿನಲ್ಲಿ 12 ಸದಸ್ಯರು ಇದ್ದಾರೆ. 10 ದಿನದಲ್ಲಿ ಮುಗಿಸಬೇಕು. ಗ್ರಾಹಕರು ₹50 ಕೊಟ್ಟಿದ್ದಾರೆ."',
    reviewHeader: 'ವಿವರ ಪರಿಶೀಲನೆ',
    reviewHint: 'ಗುರುತಿಸಿದ ವಿವರಗಳನ್ನು ತಿದ್ದಿ ದೃಢಪಡಿಸಿ. ನಾವು ಊಹೆ ಮಾಡುವುದಿಲ್ಲ.',
    fProduct: 'ಉತ್ಪನ್ನದ ಹೆಸರು',
    fQty: 'ಒಟ್ಟು ಸಂಖ್ಯೆ (ಐಟಂ)',
    fMatcost: 'ಒಟ್ಟು ಸಾಮಗ್ರಿ ಖರ್ಚು (₹)',
    fMembers: 'ಗುಂಪಿನ ಸದಸ್ಯರ ಸಂಖ್ಯೆ',
    fDays: 'ಡೆಡ್‌ಲೈನ್ (ದಿನಗಳು)',
    fQuote: 'ಗ್ರಾಹಕರು ಕೊಟ್ಟ ಬೆಲೆ ₹/ಐಟಂ (ಐಚ್ಛಿಕ)',
    memberNamesLbl: 'ಸದಸ್ಯರ ಹೆಸರುಗಳು (ಐಚ್ಛಿಕ):',
    btnConfirm: 'ಲೆಕ್ಕಾಚಾರ ಮತ್ತು ಕೆಲಸ ಹಂಚಿಕೆ ✓',
    missingPrefix: 'ದಯವಿಟ್ಟು ಈ ವಿವರಗಳನ್ನು ತುಂಬಿರಿ: ',
    fairPriceTag: 'ನ್ಯಾಯಯುತ ಬೆಲೆ (ಪ್ರತಿ ಐಟಂ)',
    pMatPerItem: 'ಸಾಮಗ್ರಿ ವೆಚ್ಚ',
    pLabor: 'ಶ್ರಮ ಭತ್ಯೆ (1.2 ಗಂ × ₹30)',
    pReserve: 'ಗುಂಪು ಮೀಸಲು ನಿಧಿ',
    pFairItem: 'ಒಟ್ಟು ನ್ಯಾಯ ಬೆಲೆ / ಐಟಂ',
    pFairTotal: 'ಆದೇಶದ ಒಟ್ಟು ಮೌಲ್ಯ',
    pQuotedItem: 'ಗ್ರಾಹಕರ ಆಫರ್ ಬೆಲೆ',
    splitTitle: 'ಸದಸ್ಯರ ಕೆಲಸದ ಪಾಲು',
    shareTitle: 'ನನ್ನ ಪಾಲು ಎಷ್ಟು?',
    shareInputPH: 'ಹೆಸರು ಅಥವಾ ಸದಸ್ಯ ಸಂಖ್ಯೆ (ಉದಾ: 3)',
    shareNotFound: 'ಈ ಸದಸ್ಯರ ಮಾಹಿತಿ ಕಂಡುಬಂದಿಲ್ಲ. ದಯವಿಟ್ಟು ಪರಿಶೀಲಿಸಿ.',
    btnNewOrder: '+ ಹೊಸ ಆದೇಶ ದಾಖಲಿಸಿ',
    helpTitle: 'SamaPaalu ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ?',
    helpClose: 'ಅರ್ಥವಾಯಿತು',
    helpSteps: [
      'ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ (ಕನ್ನಡ / ಹಿಂದಿ / ಇಂಗ್ಲಿಷ್).',
      'ಮೈಕ್ ಬಟನ್ ಒತ್ತಿ ಆದೇಶದ ವಿವರಗಳನ್ನು ಮಾತನಾಡಿ ಅಥವಾ ಬಾಕ್ಸ್‌ನಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ.',
      'ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ಯಾವುದೇ ತಪ್ಪುಗಳಿದ್ದರೆ ಸರಿಪಡಿಸಿ ದೃಢಪಡಿಸಿ.',
      'ಪಾರದರ್ಶಕ ನ್ಯಾಯ ಬೆಲೆ ಮತ್ತು ಪ್ರತಿ ಸದಸ್ಯರಿಗೆ ಸಮಾನ ಕೆಲಸ ಹಂಚಿಕೆ ಪರಿಶೀಲಿಸಿ.',
      'ಪ್ರತಿಯೊಬ್ಬ ಸದಸ್ಯರು ತಮ್ಮ ಹೆಸರು ಅಥವಾ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ ತಮ್ಮ ಪಾಲಿನ ಹಣವನ್ನು ಧ್ವನಿಯಲ್ಲಿ ಕೇಳಬಹುದು.'
    ],
    items: 'ಐಟಂಗಳು',
    members: 'ಸದಸ್ಯರು',
    fairnessTitle: 'ಕೆಲಸವನ್ನು ಹೇಗೆ ಸಮಾನವಾಗಿ ಹಂಚಲಾಗುತ್ತದೆ?',
    fairnessExplain: (base, extras, total, members) => `
      <div style="display:flex; flex-direction:column; gap:0.4rem;">
        <div>• ಒಟ್ಟು <strong>${total}</strong> ಐಟಂಗಳನ್ನು <strong>${members}</strong> ಜನರಿಗೆ ಹಂಚಿದಾಗ ತಲಾ <strong>${base}</strong> ಪೂರ್ಣ ಐಟಂಗಳು ಸಿಗುತ್ತವೆ.</div>
        <div>• ಉಳಿದ <strong>${extras}</strong> ಹೆಚ್ಚುವರಿ ಐಟಂಗಳನ್ನು ಒಬ್ಬೊಬ್ಬರಿಗೆ ಒಂದೊಂದರಂತೆ ಹಂಚಲಾಗುತ್ತದೆ.</div>
        <div>• ಹಿಂದಿನ ಆರ್ಡರ್‌ಗಳಲ್ಲಿ ಕಡಿಮೆ ಹೆಚ್ಚುವರಿ ಪಡೆದ ಸದಸ್ಯರಿಗೆ ಆದ್ಯತೆ ನೀಡಲಾಗುತ್ತದೆ — ಇದರಿಂದ ದೀರ್ಘಾವಧಿಯಲ್ಲಿ ಸಂಪೂರ್ಣ ಸಮಾನತೆ ಉಳಿಯುತ್ತದೆ.</div>
      </div>
    `,
    quoteGreen: (pct) => `ಕೊಟ್ಟ ಬೆಲೆಯು ನ್ಯಾಯ ಬೆಲೆಗಿಂತ ${pct}% ಉತ್ತಮವಾಗಿದೆ! ಲಾಭದಾಯಕ ಒಪ್ಪಂದ.`,
    quoteAmber: (pct) => `ಕೊಟ್ಟ ಬೆಲೆಯು ನ್ಯಾಯ ಬೆಲೆಗಿಂತ ${Math.abs(pct)}% ಕಡಿಮೆಯಿದೆ. ಮಾತುಕತೆ ನಡೆಸಿ.`,
    quoteRed: (pct) => `ಎಚ್ಚರಿಕೆ! ಕೊಟ್ಟ ಬೆಲೆಯು ನ್ಯಾಯ ಬೆಲೆಗಿಂತ ${Math.abs(pct)}% ತೀರಾ ಕಡಿಮೆಯಿದೆ. ಒಪ್ಪಿಕೊಳ್ಳಬೇಡಿ.`,
    shareResultTpl: (name, qty, pay) => `${name}: ${qty} ಐಟಂಗಳು · ಶ್ರಮ ಪಾವತಿ ₹${fmt(pay)}`,
    shareSpeech: (name, qty, pay) => `${name} ಅವರಿಗೆ ${qty} ಐಟಂಗಳು ಮತ್ತು ${pay} ರೂಪಾಯಿ ಶ್ರಮ ಭತ್ಯೆ ಸಿಗಲಿದೆ.`,
    speechLang: 'kn-IN',
    noSpeechSupport: 'ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಟೈಪ್ ಮಾಡಿ.'
  },

  hi: {
    langName: 'हिंदी',
    entryTitle: 'ऑर्डर बोलकर दर्ज करें',
    entrySub: 'मात्रा, सामग्री लागत, सदस्यों की संख्या और भाव स्पष्ट बोलें।',
    voiceReady: 'आवाज़ तैयार है',
    micLabel: 'बोलने के लिए दबाएं',
    micListening: 'सुन रहे हैं…',
    micStop: 'रोकें',
    transcriptLabel: 'बोला गया या टाइप किया गया ऑर्डर',
    transcriptPlaceholder: 'उदा: 500 कपड़े की थैली, 17500 सामग्री लागत, 12 सदस्य, 10 दिन, ₹50 भाव',
    btnParse: 'विवरण निकालें →',
    exampleTitle: 'उदाहरण वाक्य',
    exampleText: '"500 कपड़े की थैली का ऑर्डर आया है। कुल सामग्री लागत 17500 रुपये। 12 सदस्य हैं। 10 दिन में डिलीवरी है। खरीदार ने ₹50 प्रति थैली का भाव दिया है।"',
    reviewHeader: 'विवरण की पुष्टि करें',
    reviewHint: 'जाँचें कि सभी विवरण सही हैं। हम छूटे हुए नंबरों का अनुमान नहीं लगाते।',
    fProduct: 'उत्पाद का नाम',
    fQty: 'कुल मात्रा (संख्या)',
    fMatcost: 'कुल सामग्री लागत (₹)',
    fMembers: 'समूह के सदस्यों की संख्या',
    fDays: 'समय सीमा (दिन)',
    fQuote: 'खरीदार का भाव ₹/आइटम (वैकल्पिक)',
    memberNamesLbl: 'सदस्यों के नाम (वैकल्पिक):',
    btnConfirm: 'गणना और काम का बंटवारा ✓',
    missingPrefix: 'कृपया यह जानकारी भरें: ',
    fairPriceTag: 'उचित मूल्य (प्रति आइटम)',
    pMatPerItem: 'सामग्री लागत',
    pLabor: 'श्रम भत्ता (1.2 घंटे × ₹30)',
    pReserve: 'समूह आरक्षित निधि',
    pFairItem: 'उचित मूल्य / आइटम',
    pFairTotal: 'ऑर्डर का कुल मूल्य',
    pQuotedItem: 'खरीदार का भाव',
    splitTitle: 'कारीगरों में काम का बंटवारा',
    shareTitle: 'मेरा हिस्सा कितना है?',
    shareInputPH: 'नाम या सदस्य संख्या (उदा: 2)',
    shareNotFound: 'इस सदस्य का रिकॉर्ड नहीं मिला। कृपया दोबारा जाँचें।',
    btnNewOrder: '+ नया ऑर्डर शुरू करें',
    helpTitle: 'SamaPaalu कैसे काम करता है?',
    helpClose: 'समझ गया',
    helpSteps: [
      'अपनी पसंदीदा भाषा चुनें (कन्नड़, हिंदी, या अंग्रेजी)।',
      'माइक बटन दबाकर ऑर्डर बोलें या सीधे बॉक्स में टाइप करें।',
      'निकाले गए विवरण को जाँचें और आवश्यकतानुसार सुधारें।',
      'पारदर्शी उचित मूल्य और प्रत्येक सदस्य के लिए निष्पक्ष काम का विभाजन देखें।',
      'कोई भी सदस्य अपना नाम या नंबर डालकर अपना काम और मजदूरी आवाज़ में सुन सकता है।'
    ],
    items: 'आइटम',
    members: 'सदस्य',
    fairnessTitle: 'काम का निष्पक्ष बंटवारा कैसे होता है?',
    fairnessExplain: (base, extras, total, members) => `
      <div style="display:flex; flex-direction:column; gap:0.4rem;">
        <div>• कुल <strong>${total}</strong> आइटम ÷ <strong>${members}</strong> सदस्य = प्रत्येक को <strong>${base}</strong> पूरे आइटम।</div>
        <div>• बचे हुए <strong>${extras}</strong> अतिरिक्त आइटम एक-एक करके दिए जाते हैं।</div>
        <div>• जिन सदस्यों को पिछले ऑर्डर में कम अतिरिक्त मिला था, उन्हें प्राथमिकता मिलती है।</div>
      </div>
    `,
    quoteGreen: (pct) => `दिया गया भाव उचित मूल्य से ${pct}% बेहतर है! लाभदायक सौदा।`,
    quoteAmber: (pct) => `दिया गया भाव उचित मूल्य से ${Math.abs(pct)}% कम है। मोलभाव करें।`,
    quoteRed: (pct) => `चेतावनी! दिया गया भाव उचित मूल्य से ${Math.abs(pct)}% बहुत कम है। स्वीकार न करें।`,
    shareResultTpl: (name, qty, pay) => `${name}: ${qty} आइटम · श्रम भुगतान ₹${fmt(pay)}`,
    shareSpeech: (name, qty, pay) => `${name} को ${qty} आइटम और ${pay} रुपये मजदूरी मिलेगी।`,
    speechLang: 'hi-IN',
    noSpeechSupport: 'आपके ब्राउज़र में आवाज़ पहचान उपलब्ध नहीं है। कृपया टाइप करें।'
  },

  en: {
    langName: 'English',
    entryTitle: 'Speak Your Order',
    entrySub: 'State quantity, product, material cost, group size, and quote.',
    voiceReady: 'Voice Ready',
    micLabel: 'Tap to Speak',
    micListening: 'Listening…',
    micStop: 'Stop',
    transcriptLabel: 'Spoken or Typed Sentence',
    transcriptPlaceholder: 'e.g. 500 cotton bags, material cost 17500, 12 members, 10 days, quote 50 per bag',
    btnParse: 'Extract Order Details →',
    exampleTitle: 'Example Scenario',
    exampleText: '"500 cotton bags, material cost 17500 rupees, 12 members in group, 10 days deadline, buyer offered 50 rupees."',
    reviewHeader: 'Confirm Details',
    reviewHint: 'Verify all extracted fields. We never invent missing numbers.',
    fProduct: 'Product Name',
    fQty: 'Total Quantity (Items)',
    fMatcost: 'Total Material Cost (₹)',
    fMembers: 'Artisans in Group',
    fDays: 'Deadline (Days)',
    fQuote: "Buyer's Quoted Price ₹/item (Optional)",
    memberNamesLbl: 'Artisan Names (Optional):',
    btnConfirm: 'Confirm & Calculate Split ✓',
    missingPrefix: 'Please fill in: ',
    fairPriceTag: 'Calculated Fair Price',
    pMatPerItem: 'Material Cost / item',
    pLabor: 'Labour Allowance (1.2 hr × ₹30)',
    pReserve: 'Group Reserve / item',
    pFairItem: 'Fair Price / item',
    pFairTotal: 'Total Order Value',
    pQuotedItem: "Buyer's Quote / item",
    splitTitle: 'Artisan Allocation',
    shareTitle: 'Check My Share',
    shareInputPH: 'Enter name or member number (e.g. 3)',
    shareNotFound: 'Artisan not found. Please try again.',
    btnNewOrder: '+ Record New Order',
    helpTitle: 'How SamaPaalu Works',
    helpClose: 'Got it',
    helpSteps: [
      'Select your preferred native language.',
      'Tap the microphone to speak your order or type it into the box.',
      'Review extracted order parameters and edit any corrections.',
      'See transparent mathematical fair price breakdown and whole-unit split.',
      'Artisans can query their individual share and hear it spoken naturally.'
    ],
    items: 'items',
    members: 'members',
    fairnessTitle: 'How is work split fairly?',
    fairnessExplain: (base, extras, total, members) => `
      <div style="display:flex; flex-direction:column; gap:0.4rem;">
        <div>• <strong>${total}</strong> total items ÷ <strong>${members}</strong> artisans = <strong>${base}</strong> whole items base.</div>
        <div>• The remaining <strong>${extras}</strong> extra items are distributed one-by-one.</div>
        <div>• Members with fewer historical extra allocations receive priority, guaranteeing mathematical fairness over time.</div>
      </div>
    `,
    quoteGreen: (pct) => `Quote is ${pct}% above fair price! Healthy surplus for the group.`,
    quoteAmber: (pct) => `Quote is ${Math.abs(pct)}% below fair price. Recommend negotiating.`,
    quoteRed: (pct) => `Unfair quote! Off by ${Math.abs(pct)}% below fair price. Group will be underpaid.`,
    shareResultTpl: (name, qty, pay) => `${name}: ${qty} items · Labour pay ₹${fmt(pay)}`,
    shareSpeech: (name, qty, pay) => `${name} receives ${qty} items and a labour payout of ${pay} rupees.`,
    speechLang: 'en-IN',
    noSpeechSupport: 'Speech recognition is not supported in this browser. Please type manually.'
  }
};

/* ─────────────────────────────────────────────
   3. APPLICATION STATE
───────────────────────────────────────────── */
let currentLang       = 'kn';
let recognition       = null;
let isListening       = false;
let silenceTimer      = null;
let accumulatedText   = '';
let shareRecognition  = null;
let isShareListening  = false;
let currentOrder      = null;
let currentAllocation = null;
let fairnessMemory    = [];
let voiceList         = [];

/* ─────────────────────────────────────────────
   4. UTILITY HELPERS
───────────────────────────────────────────── */
const fmt = (n) => (n == null || isNaN(n)) ? '—' : Number(n).toLocaleString('en-IN');
const t   = () => L[currentLang];
const qs  = (id) => document.getElementById(id);

/* ─────────────────────────────────────────────
   5. SCREEN & LANGUAGE ROUTING
───────────────────────────────────────────── */
function setLanguage(lang) {
  currentLang = lang;
  applyStrings();
  goToScreen('screen-entry');
}

function applyStrings() {
  const s = t();

  // Screen 1: Entry
  qs('lang-badge').textContent          = s.langName;
  qs('voice-label').textContent         = s.voiceReady;
  qs('hdr-entry-title').textContent     = s.entryTitle;
  qs('hdr-entry-sub').textContent       = s.entrySub;
  qs('mic-label').textContent           = s.micLabel;
  qs('lbl-transcript').textContent      = s.transcriptLabel;
  qs('transcript-box').placeholder      = s.transcriptPlaceholder;
  qs('lbl-btn-parse').textContent       = s.btnParse;
  qs('lbl-example-title').textContent   = s.exampleTitle;
  qs('lbl-example-text').textContent    = s.exampleText;

  // Screen 2: Review
  qs('hdr-review').textContent          = s.reviewHeader;
  qs('lbl-review-hint').textContent     = s.reviewHint;
  qs('lbl-product').textContent         = s.fProduct;
  qs('lbl-qty').textContent             = s.fQty;
  qs('lbl-matcost').textContent         = s.fMatcost;
  qs('lbl-members').textContent         = s.fMembers;
  qs('lbl-days').textContent            = s.fDays;
  qs('lbl-quote').textContent           = s.fQuote;
  qs('lbl-member-names').textContent    = s.memberNamesLbl;
  qs('lbl-btn-confirm').textContent     = s.btnConfirm;

  // Screen 3: Results
  qs('lbl-fair-price-tag').textContent  = s.fairPriceTag;
  qs('lbl-split-title').textContent     = s.splitTitle;
  qs('lbl-fairness-title').textContent  = s.fairnessTitle;
  qs('lbl-share-title').textContent     = s.shareTitle;
  qs('share-input').placeholder         = s.shareInputPH;
  qs('lbl-new-order').textContent       = s.btnNewOrder;

  // Help Modal
  qs('lbl-help-title').textContent      = s.helpTitle;
  qs('lbl-help-close').textContent      = s.helpClose;
  const stepsBox = qs('help-steps');
  stepsBox.innerHTML = '';
  s.helpSteps.forEach((step, idx) => {
    const li = document.createElement('li');
    li.innerHTML = `<span class="step-num">${idx + 1}</span> <span>${step}</span>`;
    stepsBox.appendChild(li);
  });
}

function goToScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  qs(id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ─────────────────────────────────────────────
   6. SPEECH RECOGNITION (Continuous + Silence Guard)
───────────────────────────────────────────── */
function getSR() {
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

function toggleMic() {
  if (!getSR()) {
    alert(t().noSpeechSupport);
    return;
  }
  isListening ? stopMic() : startMic();
}

function startMic() {
  if (isListening) return;
  accumulatedText = qs('transcript-box').value;
  const SR = getSR();
  recognition = new SR();
  recognition.lang            = t().speechLang;
  recognition.continuous      = true;
  recognition.interimResults  = true;
  recognition.maxAlternatives = 1;

  isListening = true;
  qs('btn-mic').classList.add('listening');
  qs('mic-label').textContent = t().micListening;
  qs('mic-wave').classList.remove('hidden');
  qs('interim-pill').classList.add('active');
  qs('interim-pill').textContent = '…';

  recognition.onresult = (e) => {
    clearTimeout(silenceTimer);

    let interimChunk = '';
    let finalChunk   = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const text = e.results[i][0].transcript;
      if (e.results[i].isFinal) finalChunk += text + ' ';
      else interimChunk += text;
    }

    qs('interim-pill').textContent = interimChunk || '…';

    if (finalChunk) {
      accumulatedText += finalChunk;
      qs('transcript-box').value = accumulatedText.trim();
      qs('interim-pill').textContent = '…';
    }

    silenceTimer = setTimeout(() => {
      if (isListening) stopMic();
    }, CONFIG.silenceMs);
  };

  recognition.onerror = (e) => {
    if (e.error !== 'no-speech') console.warn('Speech Engine Warning:', e.error);
    stopMic();
  };

  recognition.onend = () => {
    if (isListening) stopMic();
  };

  try {
    recognition.start();
  } catch (err) {
    console.warn('Could not launch speech recognition:', err);
    stopMic();
  }
}

function stopMic() {
  isListening = false;
  clearTimeout(silenceTimer);
  qs('btn-mic').classList.remove('listening');
  qs('mic-label').textContent = t().micLabel;
  qs('mic-wave').classList.add('hidden');
  qs('interim-pill').classList.remove('active');
  if (recognition) {
    try { recognition.stop(); } catch (e) {}
    recognition = null;
  }
}

/* ─────────────────────────────────────────────
   7. TEXT-TO-SPEECH (Warm & Natural Pace)
───────────────────────────────────────────── */
function loadVoices() {
  voiceList = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
}
if (window.speechSynthesis) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

function selectBestVoice(langCode) {
  if (!voiceList.length) loadVoices();
  const root = langCode.split('-')[0];
  const sorted = [...voiceList].sort((a, b) => {
    if (a.lang === langCode) return -2;
    if (a.lang.startsWith(root)) return -1;
    if (a.lang === 'en-IN') return 0;
    return 1;
  });
  return sorted[0] || null;
}

function speakText(phrase) {
  if (!window.speechSynthesis || !phrase) return;
  window.speechSynthesis.cancel();

  const utterance  = new SpeechSynthesisUtterance(phrase);
  utterance.lang   = t().speechLang;
  utterance.rate   = 0.90;
  utterance.pitch  = 1.05;
  utterance.volume = 1;

  const chosen = selectBestVoice(t().speechLang);
  if (chosen) utterance.voice = chosen;

  window.speechSynthesis.speak(utterance);
}

/* ─────────────────────────────────────────────
   8. DETERMINISTIC RULES-BASED PARSER
───────────────────────────────────────────── */
const PARSER = {
  _STOP_EN: /^(total|material|cost|rupee|rs|member|group|day|deadline|delivery|order|quote|price|rate|buyer|offer)$/i,
  _STOP_HI: /^(का|के|की|में|है|आया|ऑर्डर|आदेश|कुल|सामग्री)$/,
  _STOP_KN: /^(ಆದೇಶ|ಬಂದಿದೆ|ಸಾಮಗ್ರಿ|ಖರ್ಚು|ಸದಸ್ಯರು|ದಿನ|ಒಟ್ಟು)$/,

  product(text) {
    const m = text.match(/(\d[\d,]*)\s+((?:\S+\s*){1,6})/u);
    if (m) {
      const words = m[2].trim().split(/\s+/);
      const kept  = [];
      for (const w of words) {
        if (this._STOP_EN.test(w) || this._STOP_HI.test(w) || this._STOP_KN.test(w) || /^\d/.test(w)) break;
        kept.push(w);
      }
      if (kept.length > 0) return kept.join(' ');
    }
    return null;
  },

  qty(text) {
    const patterns = [
      /(?:order\s+(?:for|of)\s+|ಆದೇಶ[^0-9]*|ऑर्डर[^0-9]*)(\d[\d,]*)/i,
      /^(\d[\d,]*)\s+(?!\s*₹|\s*rs\.?\s*|\s*rupee)/im,
      /(?:quantity|total|ಒಟ್ಟು|कुल)\s+(?:of\s+)?(\d[\d,]*)/i,
    ];
    for (const p of patterns) {
      const m = text.match(p);
      if (m) return parseInt(m[1].replace(/,/g, ''), 10);
    }
    const cost = this.matCost(text);
    const quote = this.quote(text);
    for (const m of [...text.matchAll(/(?<![₹\d])(\d[\d,]*)/g)]) {
      const n = parseInt(m[1].replace(/,/g, ''), 10);
      if (cost && n === cost) continue;
      if (quote && n === quote) continue;
      if (n >= 1 && n <= 100000) return n;
    }
    return null;
  },

  matCost(text) {
    const patterns = [
      /(?:material|saamagri|ಸಾಮಗ್ರಿ|सामग्री)[^₹\d]*(?:cost|ಖರ್ಚು|लागत)[^₹\d]*(?:₹|rs\.?\s*)?(\d[\d,]*)/i,
      /(?:total\s+)?(?:material|saamagri|ಸಾಮಗ್ರಿ|सामग्री)[^₹\d]*(?:₹|rs\.?\s*)(\d[\d,]*)/i,
      /(?:material|ಸಾಮಗ್ರಿ|सामग्री)[^₹\d]{0,20}?(\d{3,}[\d,]*)/i,
      /(?:₹|rs\.?\s*)(\d[\d,]*)\s+(?:material|saamagri|ಸಾಮಗ್ರಿ|सामग्री)/i,
    ];
    for (const p of patterns) {
      const m = text.match(p);
      if (m) return parseFloat(m[1].replace(/,/g, ''));
    }
    return null;
  },

  members(text) {
    const patterns = [
      /(\d+)\s+(?:members?|ಸದಸ್ಯ(?:ರು)?|सदस्य)/i,
      /(?:members?|ಸದಸ್ಯ(?:ರು)?|सदस्य)[^0-9]*(\d+)/i,
      /(?:group\s+(?:of|size)|ಗುಂಪಿ[^\d]*|समूह[^\d]*)[^0-9]*(\d+)/i,
    ];
    for (const p of patterns) {
      const m = text.match(p);
      if (m) return parseInt(m[1], 10);
    }
    return null;
  },

  days(text) {
    const patterns = [
      /(\d+)\s*(?:day|ದಿನ|दिन)/i,
      /(?:day|ದಿನ|दिन)[^\d]*(\d+)/i,
      /(?:deadline|delivery|ತಲುಪಿಸ|डिलीवरी)[^\d]*(\d+)\s*(?:day|ದಿನ|दिन)?/i,
    ];
    for (const p of patterns) {
      const m = text.match(p);
      if (m) return parseInt(m[1], 10);
    }
    return null;
  },

  quote(text) {
    const patterns = [
      /(?:quote|quoted|price|rate|ಬೆಲೆ|भाव|दाम)[^₹\d]*(?:₹|rs\.?\s*)?(\d[\d,]*(?:\.\d+)?)\s*(?:per|\/|each|ಪ್ರತಿ|प्रति)?/i,
      /(?:offering|offer|offered)[^₹\d]*(?:₹|rs\.?\s*)?(\d[\d,]*(?:\.\d+)?)/i,
      /(?:₹|rs\.?\s*)(\d[\d,]*(?:\.\d+)?)\s+(?:per|each|\/)\s*(?:bag|item|piece|ಐಟಂ|आइटम|ಚೀಲ|थैली)/i,
      /(?:per\s+(?:bag|item|piece)|\/\s*(?:item|bag))[^₹\d]*(?:₹|rs\.?\s*)?(\d[\d,]*(?:\.\d+)?)/i,
    ];
    for (const p of patterns) {
      const m = text.match(p);
      if (m) return parseFloat(m[1].replace(/,/g, ''));
    }
    return null;
  },

  parse(text) {
    const clean = text.replace(/[,،،]/g, ' ');
    return {
      product:      this.product(clean),
      qty:          this.qty(clean),
      matCostTotal: this.matCost(clean),
      members:      this.members(clean),
      days:         this.days(clean),
      quotedPrice:  this.quote(clean),
    };
  }
};

/* ─────────────────────────────────────────────
   9. DETERMINISTIC MATHEMATICAL ENGINE
───────────────────────────────────────────── */
function calculateFairPrice(order) {
  const matPerItem     = order.matCostTotal / order.qty;
  const laborAllowance = CONFIG.laborAllowancePerItem;
  const groupReserve   = CONFIG.groupReservePerItem;
  const fairPerItem    = matPerItem + laborAllowance + groupReserve;
  const fairTotal      = fairPerItem * order.qty;
  return { matPerItem, laborAllowance, groupReserve, fairPerItem, fairTotal };
}

function evaluateQuote(quotedPrice, fairPerItem) {
  if (quotedPrice == null) return null;
  const pct = ((quotedPrice - fairPerItem) / fairPerItem) * 100;
  const shortfall = ((fairPerItem - quotedPrice) / fairPerItem) * 100;
  if (quotedPrice >= fairPerItem) return { level: 'green', pct: Math.round(pct) };
  if (shortfall < CONFIG.amberThreshold * 100) return { level: 'amber', pct: Math.round(pct) };
  return { level: 'red', pct: Math.round(pct) };
}

/* ─────────────────────────────────────────────
   10. FAIR INTEGER WORK ALLOCATION
───────────────────────────────────────────── */
function allocateWork(qty, members, memberNames, memory) {
  while (memory.length < members) memory.push(0);
  const mem    = memory.slice(0, members);
  const base   = Math.floor(qty / members);
  const extras = qty - base * members;

  // Rank members by cumulative past extras ascending
  const ranked = Array.from({ length: members }, (_, i) => i)
    .sort((a, b) => mem[a] - mem[b]);

  const assignments = new Array(members).fill(base);
  for (let e = 0; e < extras; e++) assignments[ranked[e]] += 1;
  for (let e = 0; e < extras; e++) mem[ranked[e]] += 1;

  const result = assignments.map((q, i) => ({
    index: i,
    name: (memberNames && memberNames[i] && memberNames[i].trim()) || null,
    qty: q,
    pay: q * CONFIG.laborAllowancePerItem,
  }));

  return { allocation: result, updatedMemory: mem, base, extras };
}

/* ─────────────────────────────────────────────
   11. PARSE & FORM BINDING
───────────────────────────────────────────── */
function parseTranscript() {
  const text = qs('transcript-box').value.trim();
  if (!text) return;
  const p = PARSER.parse(text);

  qs('f-product').value  = p.product      || '';
  qs('f-qty').value      = p.qty          || '';
  qs('f-matcost').value  = p.matCostTotal || '';
  qs('f-members').value  = p.members      || '';
  qs('f-days').value     = p.days         || '';
  qs('f-quote').value    = p.quotedPrice  || '';

  if (parseInt(qs('f-members').value, 10) > 0) {
    renderMemberNameInputs(parseInt(qs('f-members').value, 10));
  }
  qs('missing-warning').classList.add('hidden');
  goToScreen('screen-review');
}

function renderMemberNameInputs(count) {
  const container = qs('member-names-list');
  const existing  = Array.from(container.querySelectorAll('input')).map(i => i.value);
  container.innerHTML = '';
  for (let i = 0; i < count; i++) {
    const input       = document.createElement('input');
    input.type        = 'text';
    input.className   = 'clean-input';
    input.style.padding = '0.55rem 0.85rem';
    input.placeholder = `${currentLang === 'kn' ? 'ಸದಸ್ಯ' : currentLang === 'hi' ? 'सदस्य' : 'Artisan'} ${i + 1}`;
    input.value       = existing[i] || '';
    container.appendChild(input);
  }
  qs('members-name-section').classList.remove('hidden');
}

let memberNamesShown = false;
function toggleMemberNames() {
  memberNamesShown = !memberNamesShown;
  const list = qs('member-names-list');
  list.classList.toggle('hidden', !memberNamesShown);
}

/* ─────────────────────────────────────────────
   12. CONFIRM & COMPUTE
───────────────────────────────────────────── */
function confirmOrder() {
  const product      = qs('f-product').value.trim();
  const qty          = parseFloat(qs('f-qty').value);
  const matCostTotal = parseFloat(qs('f-matcost').value);
  const members      = parseInt(qs('f-members').value, 10);
  const days         = parseInt(qs('f-days').value, 10);
  const quotedPrice  = qs('f-quote').value ? parseFloat(qs('f-quote').value) : null;
  const memberNames  = Array.from(qs('member-names-list').querySelectorAll('input')).map(i => i.value.trim() || null);

  const s = t();
  const missing = [];
  if (!product) missing.push(s.fProduct);
  if (!qty || qty < 1) missing.push(s.fQty);
  if (matCostTotal == null || isNaN(matCostTotal) || matCostTotal < 0) missing.push(s.fMatcost);
  if (!members || members < 1) missing.push(s.fMembers);
  if (!days || days < 1) missing.push(s.fDays);

  ['f-product', 'f-qty', 'f-matcost', 'f-members', 'f-days'].forEach(id => qs(id).classList.remove('missing'));

  if (missing.length > 0) {
    if (!product) qs('f-product').classList.add('missing');
    if (!qty || qty < 1) qs('f-qty').classList.add('missing');
    if (matCostTotal == null || isNaN(matCostTotal) || matCostTotal < 0) qs('f-matcost').classList.add('missing');
    if (!members || members < 1) qs('f-members').classList.add('missing');
    if (!days || days < 1) qs('f-days').classList.add('missing');

    qs('missing-warning').classList.remove('hidden');
    qs('missing-text').textContent = s.missingPrefix + missing.join(', ');
    return;
  }

  currentOrder = { product, qty, matCostTotal, members, days, quotedPrice, memberNames };

  const price  = calculateFairPrice(currentOrder);
  const signal = evaluateQuote(quotedPrice, price.fairPerItem);
  const { allocation, updatedMemory, base, extras } = allocateWork(qty, members, memberNames, fairnessMemory);
  fairnessMemory    = updatedMemory;
  currentAllocation = allocation;

  renderResults(currentOrder, price, signal, allocation, base, extras);
  goToScreen('screen-results');
}

/* ─────────────────────────────────────────────
   13. RENDER RESULTS (Ledger Style)
───────────────────────────────────────────── */
function renderResults(order, price, signal, allocation, base, extras) {
  const s = t();

  // Top Tile
  qs('res-product-name').textContent = order.product;
  qs('res-meta-line').textContent    = `${fmt(order.qty)} ${s.items} · ${order.members} ${s.members} · ${order.days} ${currentLang === 'kn' ? 'ದಿನಗಳು' : currentLang === 'hi' ? 'दिन' : 'days'}`;
  qs('res-qty-badge').textContent    = `${fmt(order.qty)} ${s.items}`;

  // Big Display Price
  qs('res-fair-item-price').innerHTML = `₹ ${fmt(price.fairPerItem.toFixed(2))}<span class="unit-sm"> / ${currentLang === 'kn' ? 'ಐಟಂ' : currentLang === 'hi' ? 'आइटम' : 'item'}</span>`;

  // Dark Ledger Table
  qs('price-breakdown').innerHTML = `
    <div class="ledger-item">
      <div class="ledger-item-name">
        <span>${s.pMatPerItem}</span>
        <span class="sub">₹${fmt(order.matCostTotal)} ÷ ${fmt(order.qty)}</span>
      </div>
      <div class="ledger-item-val">₹ ${fmt(price.matPerItem.toFixed(2))}</div>
    </div>

    <div class="ledger-item">
      <div class="ledger-item-name">
        <span>${s.pLabor}</span>
        <span class="sub">${CONFIG.laborHoursPerItem} hr × ₹${CONFIG.laborRatePerHour}/hr</span>
      </div>
      <div class="ledger-item-val">₹ ${fmt(price.laborAllowance)}</div>
    </div>

    <div class="ledger-item">
      <div class="ledger-item-name">
        <span>${s.pReserve}</span>
        <span class="sub">Group maintenance fund</span>
      </div>
      <div class="ledger-item-val">₹ ${fmt(price.groupReserve)}</div>
    </div>

    <div class="ledger-divider"></div>

    <div class="ledger-item highlight-row">
      <div class="ledger-item-name">${s.pFairTotal}</div>
      <div class="ledger-item-val">₹ ${fmt(price.fairTotal.toFixed(0))}</div>
    </div>

    ${order.quotedPrice != null ? `
      <div class="ledger-item" style="opacity:0.9; margin-top:0.2rem;">
        <div class="ledger-item-name" style="color:var(--accent-yellow)">${s.pQuotedItem}</div>
        <div class="ledger-item-val" style="color:var(--accent-yellow)">₹ ${fmt(order.quotedPrice)}</div>
      </div>
    ` : ''}
  `;

  // Quote Verdict Banner
  const qss = qs('quote-signal-section');
  if (signal) {
    qss.classList.remove('hidden');
    const box = qs('quote-signal-box');
    box.className = `quote-verdict-card ${signal.level}`;
    const icon = signal.level === 'green' ? '🟢' : signal.level === 'amber' ? '🟡' : '🔴';
    const headline = signal.level === 'green' ? 'Fair Quote' : signal.level === 'amber' ? 'Moderate Risk' : 'Underpriced Quote';
    box.innerHTML = `
      <div class="verdict-icon">${icon}</div>
      <div class="verdict-info">
        <div class="verdict-headline">${headline} (${signal.pct >= 0 ? '+' : ''}${signal.pct}%)</div>
        <div class="verdict-details">${s[`quote${signal.level.charAt(0).toUpperCase() + signal.level.slice(1)}`](signal.pct)}</div>
      </div>
    `;
  } else {
    qss.classList.add('hidden');
  }

  // Fairness explanation
  qs('fairness-explain-body').innerHTML = s.fairnessExplain(base, extras, order.qty, order.members);
  qs('split-total-badge').textContent    = `${order.members} ${s.members}`;

  // Member Rows (Neobank Transaction Card Format)
  const mc = qs('member-cards');
  mc.innerHTML = '';
  allocation.forEach(m => {
    const defaultLabel = `${currentLang === 'kn' ? 'ಸದಸ್ಯ' : currentLang === 'hi' ? 'सदस्य' : 'Artisan'} ${m.index + 1}`;
    const displayName  = m.name || defaultLabel;
    const initial      = displayName.charAt(0).toUpperCase();

    const row = document.createElement('div');
    row.className     = 'member-ledger-row';
    row.dataset.index = m.index;
    row.innerHTML = `
      <div class="member-profile-col">
        <div class="member-avatar-circle">${initial}</div>
        <div class="member-meta-info">
          <div class="m-name">${displayName}</div>
          <div class="m-quota">${m.qty} ${s.items} assigned</div>
        </div>
      </div>
      <div class="member-payout-col">
        <div class="m-pay">₹ ${fmt(m.pay)}</div>
        <div class="m-label">${currentLang === 'kn' ? 'ಶ್ರಮ ಪಾವತಿ' : currentLang === 'hi' ? 'श्रम भुगतान' : 'Payout'}</div>
      </div>
    `;
    row.addEventListener('click', () => highlightMemberRow(m.index, displayName, m.qty, m.pay));
    mc.appendChild(row);
  });
}

/* ─────────────────────────────────────────────
   14. MEMBER SHARE LOOKUP & TTS
───────────────────────────────────────────── */
function lookupShare() {
  const query = qs('share-input').value.trim().toLowerCase();
  if (!query) {
    qs('share-result').classList.add('hidden');
    return;
  }
  findAndDisplayShare(query);
}

function findAndDisplayShare(query) {
  if (!currentAllocation) return;
  const s = t();
  const num = parseInt(query, 10);
  let member = null;

  if (!isNaN(num) && num >= 1 && num <= currentAllocation.length) {
    member = currentAllocation[num - 1];
  } else {
    member = currentAllocation.find(m => {
      const defaultName = `${currentLang === 'kn' ? 'ಸದಸ್ಯ' : currentLang === 'hi' ? 'सदस्य' : 'artisan'} ${m.index + 1}`;
      const name = (m.name || defaultName).toLowerCase();
      return name.includes(query);
    });
  }

  const resultBox = qs('share-result');
  if (member) {
    const defaultLabel = `${currentLang === 'kn' ? 'ಸದಸ್ಯ' : currentLang === 'hi' ? 'सदस्य' : 'Artisan'} ${member.index + 1}`;
    const displayName  = member.name || defaultLabel;
    resultBox.className = 'share-result-banner';
    resultBox.textContent = s.shareResultTpl(displayName, member.qty, member.pay);
    resultBox.classList.remove('hidden');

    highlightMemberRow(member.index, displayName, member.qty, member.pay);
    speakText(s.shareSpeech(displayName, member.qty, member.pay));
  } else {
    resultBox.className = 'share-result-banner not-found';
    resultBox.textContent = s.shareNotFound;
    resultBox.classList.remove('hidden');
  }
}

function highlightMemberRow(index) {
  document.querySelectorAll('.member-ledger-row').forEach(r => r.classList.remove('selected'));
  const row = document.querySelector(`.member-ledger-row[data-index="${index}"]`);
  if (row) {
    row.classList.add('selected');
    row.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

/* ─────────────────────────────────────────────
   15. VOICE SEARCH FOR MEMBER SHARE
───────────────────────────────────────────── */
function toggleShareMic() {
  if (!getSR()) { alert(t().noSpeechSupport); return; }
  isShareListening ? stopShareMic() : startShareMic();
}

function startShareMic() {
  const SR = getSR();
  shareRecognition = new SR();
  shareRecognition.lang = t().speechLang;
  shareRecognition.continuous = false;
  shareRecognition.interimResults = false;

  isShareListening = true;
  qs('btn-share-mic').style.background = 'var(--danger-red)';

  shareRecognition.onresult = (e) => {
    const spoken = e.results[0][0].transcript;
    qs('share-input').value = spoken;
    findAndDisplayShare(spoken.toLowerCase().trim());
    stopShareMic();
  };
  shareRecognition.onerror = () => stopShareMic();
  shareRecognition.onend   = () => stopShareMic();
  try { shareRecognition.start(); } catch (e) { stopShareMic(); }
}

function stopShareMic() {
  isShareListening = false;
  qs('btn-share-mic').style.background = 'var(--dark-hero)';
  if (shareRecognition) {
    try { shareRecognition.stop(); } catch (e) {}
    shareRecognition = null;
  }
}

/* ─────────────────────────────────────────────
   16. MODAL & NEW ORDER
───────────────────────────────────────────── */
function showHelp() { qs('help-overlay').classList.remove('hidden'); }
function hideHelp() { qs('help-overlay').classList.add('hidden'); }

function startNew() {
  currentOrder = null;
  currentAllocation = null;
  accumulatedText = '';
  qs('transcript-box').value = '';
  qs('share-input').value = '';
  qs('share-result').classList.add('hidden');
  ['f-product', 'f-qty', 'f-matcost', 'f-members', 'f-days', 'f-quote'].forEach(id => {
    qs(id).value = '';
    qs(id).classList.remove('missing');
  });
  qs('member-names-list').innerHTML = '';
  qs('members-name-section').classList.add('hidden');
  qs('missing-warning').classList.add('hidden');
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  goToScreen('screen-entry');
}

/* ─────────────────────────────────────────────
   17. INITIALIZATION
───────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  applyStrings();
  qs('f-members').addEventListener('input', () => {
    const n = parseInt(qs('f-members').value, 10);
    if (n > 0 && n <= 150) renderMemberNameInputs(n);
    else qs('members-name-section').classList.add('hidden');
  });
});
