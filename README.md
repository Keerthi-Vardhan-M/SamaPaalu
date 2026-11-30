# SamaPaalu (ಸಮಪಾಲು) ⚖️

> **Voice-first order clarity and transparent work allocation for women artisans in Indian Self-Help Groups (SHGs).**

Built for the **Scaler × Wispr Flow "Voice India" Hackathon** (Round 2).

---

## 🎯 The Problem
Women's SHGs receive collective production orders. The leader often agrees verbally on price, timeline, and member split. Without a simple, verifiable record:
- Groups risk **underpricing work** (losing fair labour wages).
- Work and pay can feel uneven, leading to mistrust.
- Members may have limited literacy or typing comfort in complex software.

## 💡 The Solution
SamaPaalu lets an SHG leader **speak an order** in **Kannada (`kn-IN`)**, **Hindi (`hi-IN`)**, or **Indian English (`en-IN`)**:
1. **Speech Recognition**: Uses browser-native Chrome Web Speech with continuous listening and auto-silence detection.
2. **Deterministic Extraction**: Extracts Quantity, Product, Material Cost, Group Size, Deadline, and Quote without guessing missing values.
3. **Transparent Fair Pricing**:
   $$\text{Fair Price} = \text{Material/item} + \text{Labour Allowance (1.2 hr} \times ₹30) + \text{Group Reserve ($₹4$)}$$
4. **Signal Indicator**:
   - 🟢 **Green**: Quote $\ge$ Fair Price
   - 🟡 **Amber**: Quote within 15% below Fair Price (negotiate)
   - 🔴 **Red**: Quote $\ge$ 15% below Fair Price (do not accept)
5. **Fair Integer Work Allocation**: Divides items in whole units evenly; remainder items go to members with the lowest historical extra counts.
6. **Voice Query for Members**: Any member can ask *"What is my share?"* by voice or tap to hear her item quota and labour pay spoken back.

---

## 🚀 One-Command Local Setup (Zero Secrets / No API Key Needed)

### Prerequisites
- Node.js (v16+)
- Google Chrome (recommended for full Web Speech & TTS support)

### Run
```bash
# Clone the repository
git clone https://github.com/Keerthi-Vardhan-M/SamaPaalu.git
cd SamaPaalu

# Start the server (no dependencies to install)
node server.js
```

Open **`http://localhost:3000`** in Google Chrome.

---

## 📁 Repository Structure
```text
├── index.html        # Crextio & Neobank inspired accessible mobile UI
├── style.css         # Modern styling, high-contrast, responsive
├── app.js            # Multi-lingual speech, deterministic math & allocation engine
├── server.js         # Zero-dependency local Node.js static server
├── test_parser.js    # Automated multilingual parsing test suite
└── README.md         # Documentation & submission overview
```

---

## 🔒 Privacy & Safety
- **No external server API keys required** — runs completely client-side in the browser.
- Audio and order details stay private on the local device.
