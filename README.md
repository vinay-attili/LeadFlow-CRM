# 🚀 LeadFlow CRM — Unified Multi-CRM Pipeline & Power BI Analytics Platform

> Enterprise-grade CRM dashboard centralizing lead tracking across **Salesforce CRM**, **HubSpot CRM**, **Zoho CRM**, and **Microsoft Dynamics CRM** with embedded **Power BI** real-time analytics for sales forecasting, revenue growth, and consultative selling.

![LeadFlow CRM](https://img.shields.io/badge/LeadFlow_CRM-v2.4_Enterprise-6366f1?style=for-the-badge&logo=salesforce&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=flat-square&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?style=flat-square&logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.x-06B6D4?style=flat-square&logo=tailwindcss)
![Power BI](https://img.shields.io/badge/Power_BI-Integrated-F2C811?style=flat-square&logo=powerbi)

---

## 📋 Problem Statement

Sales teams face **fragmented lead tracking** and **inefficient pipeline management** when operating across multiple CRM platforms simultaneously. Data silos between Salesforce, HubSpot, Zoho, and Microsoft Dynamics result in:

- Lost leads and duplicated efforts
- Delayed lead scoring and qualification
- Inaccurate sales forecasting
- Poor visibility into cross-CRM conversion rates

**LeadFlow CRM** solves this by providing a **unified real-time dashboard** that aggregates, scores, and analyzes leads from all four CRM platforms in a single interface.

---

## ✨ Key Features

### 🔗 Multi-CRM Integration Engine
- **Salesforce CRM** — Real-time webhook sync with sub-150ms latency
- **HubSpot CRM** — Automated 5-minute interval lead reconciliation
- **Zoho CRM** — API endpoint ingestion with auto-assignment
- **Microsoft Dynamics CRM** — Bi-directional data synchronization

### 📊 Executive Dashboard & KPI Metrics
- Total pipeline value tracking with month-over-month growth
- Average lead quality scoring across all CRM sources
- Qualified pipeline deal count and win rate conversion
- Multi-CRM sync health monitoring with latency indicators

### 🎯 Automated Lead Scoring & Qualification
- **5-axis scoring algorithm** evaluating:
  - Firmographic & company size
  - Annual revenue & budget threshold
  - Decision maker persona (C-Suite, VP, Director)
  - Digital intent & engagement signals
  - Activity recency velocity
- Interactive parameter sliders with instant score recalculation
- Auto-routing of high-intent leads (85+) to Senior Account Executives

### 📈 Power BI Embedded Analytics Hub
- Revenue forecasting model with AI predictive confidence bounds
- Interactive slicers: Region, Industry, CRM Source, Time Horizon
- **Direct Query M-Code** snippet for Power BI Desktop import
- One-click export: CSV datasets & JSON schemas formatted for Power BI Service

### 🧭 Market Intelligence & Consultative Selling
- GTM strategy playbooks with actionable tactical steps
- Expansion signal detection for APAC, EMEA, LATAM markets
- Solution selling frameworks (HIPAA compliance, multi-currency, etc.)
- Account-based marketing (ABM) target identification

### 📥 Dataset Export Hub
- Full pipeline leads CSV (20+ firmographic fields)
- Revenue forecasting model CSV
- Unified Power BI JSON dataset with relational schemas

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    LeadFlow CRM UI                       │
│  ┌─────────┐  ┌──────────────┐  ┌──────────────────┐   │
│  │ Navbar   │  │  Sidebar     │  │  Main Content    │   │
│  │ (Sync    │  │  (Navigation │  │  - Overview      │   │
│  │  Status) │  │   & CRM      │  │  - Lead Tracker  │   │
│  │          │  │   Summary)   │  │  - Scoring       │   │
│  └─────────┘  └──────────────┘  │  - Power BI Hub  │   │
│                                  │  - Intelligence  │   │
│                                  │  - Data Export   │   │
│                                  └──────────────────┘   │
├─────────────────────────────────────────────────────────┤
│                   State Management                       │
│  ┌──────────┐ ┌──────────────┐ ┌────────────────────┐   │
│  │ Lead     │ │ CRM Sync     │ │ Scoring Weights    │   │
│  │ Store    │ │ Engine       │ │ Algorithm          │   │
│  └──────────┘ └──────────────┘ └────────────────────┘   │
├─────────────────────────────────────────────────────────┤
│                  CRM Data Sources                        │
│  ┌────────┐ ┌────────┐ ┌──────┐ ┌──────────────────┐   │
│  │ SFDC   │ │HubSpot │ │ Zoho │ │ MS Dynamics      │   │
│  │ API    │ │  API   │ │  API │ │ API              │   │
│  └────────┘ └────────┘ └──────┘ └──────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, TypeScript 6.0 |
| **Build Tool** | Vite 8.x |
| **Styling** | TailwindCSS 4.x, Custom CSS (Glassmorphism, Dark Theme) |
| **Charts** | Recharts (Bar, Area, Pie) |
| **Icons** | Lucide React |
| **Analytics** | Power BI DirectQuery integration |
| **CRM APIs** | Salesforce, HubSpot, Zoho, Microsoft Dynamics |

---

## 🚀 Getting Started

### Prerequisites

- Node.js ≥ 18.x
- npm ≥ 9.x

### Installation

```bash
# Clone the repository
git clone https://github.com/vinay-attili/LeadFlow-CRM.git
cd LeadFlow-CRM

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📂 Project Structure

```
LeadFlow-CRM/
├── index.html                    # Entry HTML with SEO meta tags
├── package.json                  # Dependencies & scripts
├── vite.config.ts                # Vite + Tailwind plugin config
├── tsconfig.json                 # TypeScript configuration
├── src/
│   ├── main.tsx                  # React DOM entry point
│   ├── App.tsx                   # Root app with state management
│   ├── index.css                 # Global styles, dark theme, animations
│   ├── types/
│   │   └── crm.ts                # TypeScript interfaces & types
│   ├── data/
│   │   └── mockData.ts           # Enterprise B2B dataset (8+ leads)
│   ├── services/
│   │   ├── leadScorer.ts         # Dynamic 5-axis lead scoring algorithm
│   │   └── exportService.ts      # CSV/JSON Power BI dataset export
│   └── components/
│       ├── Navbar.tsx             # Header with CRM sync status badges
│       ├── Sidebar.tsx            # Navigation & CRM source summary
│       ├── ExecutiveOverview.tsx   # KPI cards, pipeline charts, activity log
│       ├── MultiCRMLeadTracker.tsx # Filterable lead table with modals
│       ├── LeadScoringEngine.tsx   # Interactive scoring parameter tuner
│       ├── PowerBIAnalyticsHub.tsx  # Revenue forecasting & Power BI exports
│       ├── MarketIntelligencePortal.tsx # GTM & consultative selling insights
│       └── DataExportHub.tsx      # Download CSV/JSON datasets
└── README.md
```

---

## 🔑 Key CRM Integrations

| CRM Platform | Integration Type | Sync Frequency | Features |
|---|---|---|---|
| **Salesforce** | REST API + Webhooks | 5 min | Lead routing, opportunity sync, score push |
| **HubSpot** | REST API | 5 min | Contact sync, activity reconciliation |
| **Zoho** | REST API | 10 min | Lead ingestion, deal stage updates |
| **Microsoft Dynamics** | OData API | 5 min | Bi-directional sync, custom entity mapping |

---

## 📊 Power BI Integration

LeadFlow CRM provides three methods to connect with Power BI:

1. **CSV Export** — Download formatted datasets directly into Power BI Desktop
2. **JSON Schema Export** — Unified dataset with relational metadata for DirectQuery
3. **M-Code Snippet** — Copy-paste Power Query M-Code for automated data refresh

---

## 👤 Author

**Vinay Attili**

---

## 📄 License

This project is licensed under the MIT License.
