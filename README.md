# UrbanVista Estates Portal — Enterprise Real Estate Platform & 3D Visualizer

An enterprise-grade, multi-tenant real estate portal built according to the **Comprehensive System Architecture & Research Paper** and styled after the **UrbanVista Estates Portal** design specifications.

---

## 🌟 Key Architecture & Features

### 1. Interactive 3D Architectural Model (Three.js WebGL)
- High-fidelity 60 FPS WebGL architectural city render on the homepage hero canvas.
- Features contemporary skyscraper towers with frosted glass balconies, teal lighting accents, and low-poly mint green cone trees with natural wood trunks matching the exact screenshot.
- **Top-Left Floating Badge:** *"Interactive 3D Models — Rotate · Zoom · Inspect every project"*
- **Bottom-Right Floating Badge:** *"Live ROI Simulations — 3 · 5 · 10-year net return forecasts"*
- **Controls:** Orbit drag rotation, auto-rotation toggle, camera reset, blueprint wireframe mode, and lighting mode selector (Daylight, Golden Sunset, Night Vision).

### 2. The 4 Major Investment Corridors of Pakistan
- **Islamabad (Federal Capital):** Diplomatic Enclave, Sector F-10, Eighteen Motorway City, 10.5% - 13.8% rental yield, CDA approved.
- **Lahore (Commercial Powerhouse):** DHA Phase 6 & Raya Fairways, Gulberg III CBD, 11.8% - 15.2% yield, LDA zoning.
- **Karachi (Maritime Coastal Megacity):** Clifton Marina Waterfront Block 4, Emaar Oceanfront, 12.5% - 16.0% yield, SBCA certified.
- **Rawalpindi & Gwadar (Logistics & CPEC Gateway):** Gwadar Marine Drive, Bahria Golf City, 13.0% - 17.5% yield, 10/90 installment schedules, GDA verified.

### 3. Role-Based Access Control (RBAC) System
1. **Super Admin Dashboard (Platform Owner):**
   - Live platform metrics: Total GMV value, active flagship listings, lead volume, and system health (99.98% operational).
   - Real-time agent verification portal: review incoming licenses with 1-click **Approve / Revoke**.
   - Global content & listings audit: edit, feature, or delete any project listing.
   - Real-time ACID database synchronization and audit log stream.
2. **Agent Dedicated Dashboard:**
   - Active off-plan listing management with full CRUD.
   - **20/80 Milestone Scheduler:** Break down down-payments, foundation casting, slab construction, glazing, and handover possession.
   - **Real-Time Lead Inbox:** Track client inquiries with status filters (`NEW`, `CONTACTED`, `IN_PROGRESS`, `CLOSED`), direct WhatsApp link, and notes.
   - **Branded ROI Report Generator:** Instant printable / viewable investment summaries stamped with agent license credentials.
3. **Client / Investor Dashboard:**
   - Saved portfolio & watchlist.
   - **Multi-Property Comparative Matrix:** Compare 3 properties side-by-side on prices, 3-Yr, 5-Yr, and 10-Yr net ROI, yield %, and milestone schedules.
   - Dispatched inquiries and consultation history.

### 4. Interactive Financial ROI Simulation Engine
- Interactive sliders for purchase price (PKR / USD), down payment %, expected rental yield %, capital appreciation %, and maintenance/tax deductions.
- 3, 5, and 10-year net return forecasts with dynamic year-by-year cash-flow bar charts and printable branded PDF investment reports.

---

## 🤖 Google Gemini AI Chatbot Integration

### Behavior:
1. **Auto-Popup on Load:** The chatbot pops up automatically when the website loads with a welcoming advisory message.
2. **2-Second Smooth Transition:** After exactly **2 seconds**, it smoothly transitions/morphs into a sleek floating button on the bottom right with a pulsing notification badge.
3. **Intelligent Pakistan Real Estate Knowledge:** Deeply trained on Pakistan's 4 major cities, DHA/Bahria bylaws, FBR taxes, 20/80 milestone plans, rental yields (10-17%), and CDA/LDA/SBCA approvals.
4. **Graceful Handling of Out-of-Topic Queries:** If a user asks about unrelated topics (science, cooking, coding, movies, history), it gives a witty, courteous answer and seamlessly steers the conversation back to high-yield Pakistani real estate investments and wealth creation!

### 🔑 Where to Paste Your Gemini API Key:
You can paste your Google Gemini API key in **any of the following 3 locations**:

#### Method 1: Directly from the Website UI (Instant & Zero Restart Required)
1. Click the **"Connect Gemini API Key"** button located in the top navbar or inside the chatbot window.
2. Paste your Google Gemini API Key (starts with `AIzaSy...`).
3. Click **"Save API Key"** or **"Test Connection"**. The key is instantly stored in your session state and passed to the backend `/api/chat` route.

#### Method 2: In `.env.local`
Create or edit `/home/user/urbanvista-app/.env.local` and add:
```bash
GEMINI_API_KEY="YOUR_GEMINI_API_KEY_HERE"
```

#### Method 3: In `src/app/api/chat/route.ts`
Open `src/app/api/chat/route.ts` (around Line 42) where `GoogleGenerativeAI` is instantiated.

---

## 🚀 Running the Project

```bash
cd /home/user/urbanvista-app
npm run dev
# Or for production:
npm run build
npm run start -- -H 0.0.0.0 -p 3000
```
Open `http://localhost:3000` in your browser.
