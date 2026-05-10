# TabungAI 🪙

> Give every Ringgit a job.

An AI-powered pocket budgeting app for Malaysian students and fresh graduates, built on GXBank. TabungAI automates the financial decisions students already know they should make — but consistently don't, because life gets in the way.

Built for **UTMxHackathon'26 — Case Study 2: Youth Financial Resilience**.

---

## 🔗 Live Demo

👉 [astanveer.github.io/tabungai](https://astanveer.github.io/tabungai)

---

## 💡 The Problem

- 28% of Malaysian bankruptcy filers are under 35 *(AKPK 2023)*
- Malaysian savings last less than 3 months on average *(RinggitPlus RMFLS 2023)*
- 53% of Malaysians cannot raise RM1,000 in an emergency *(BNM 2022)*

Current banking tools show you what happened to your money. They don't stop it from disappearing in the first place.

---

## ✨ Features

- **Salary Autopilot** — Money auto-distributes into 4 named spending pockets the moment income arrives
- **Smart Spend Routing** — Transactions auto-tag to the right pocket by merchant (Grab → Transport, Tealive → Fun)
- **Borrow Prompt** — When a pocket hits zero, a conscious borrow choice appears instead of silent overspending
- **Honest Mirror** — Monthly AI review surfaces your biggest spending leak with one actionable suggestion
- **Savings Streak** — Gamified streak system with a streak-break warning to keep the habit loop alive

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + TypeScript + Vite |
| Styling | Tailwind CSS v4 + shadcn/ui |
| Charts | Recharts |
| Animation | Motion (Framer) |
| Hosting | GitHub Pages |

---

## 🚀 Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📦 Deploying to GitHub Pages

```bash
npm run deploy
```

This builds the app and pushes to the `gh-pages` branch automatically.

---

## 📁 Project Structure

```
src/
├── app/
│   ├── App.tsx                      # Root component, screen/modal state
│   └── components/
│       ├── OnboardingWelcome.tsx    # Step 1 — welcome screen
│       ├── OnboardingIncome.tsx     # Step 2 — income input
│       ├── OnboardingPockets.tsx    # Step 3 — pocket split preview
│       ├── OnboardingGoal.tsx       # Step 4 — savings goal
│       ├── Dashboard.tsx            # Main home screen
│       ├── Transactions.tsx         # Transaction feed with pocket tags
│       ├── Insights.tsx             # Honest Mirror — monthly AI review
│       ├── BorrowModal.tsx          # Pocket-empty borrow prompt
│       ├── UnknownMerchantModal.tsx # Assign unknown merchant to pocket
│       ├── SavingsWarningModal.tsx  # Streak break warning
│       ├── DemoFlow.tsx             # Guided demo walkthrough
│       └── ui/                      # shadcn/ui base components
└── main.tsx
```

---

## 🏆 Hackathon

**UTMxHackathon'26** — Organised by PERSAKA, Universiti Teknologi Malaysia
**Case Study 2:** The Youth Resilience Challenge
**Track:** GXBank Financial Resilience
