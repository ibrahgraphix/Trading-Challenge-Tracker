# Trading Challenge Tracker

<div align="center">

# Trading Challenge Tracker

**A React-based dashboard for monitoring prop firm trading challenges, account performance, and wallet transactions.**

[GitHub Repository](https://github.com/ibrahgraphix/Trading-Challenge-Tracker)

![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

</div>

---

## 1. Overview

Trading Challenge Tracker is a web application designed to help traders monitor their proprietary trading firm (PropFirm) evaluation progress and manage related financial transactions.

The application provides a centralized dashboard for tracking account balances, calculating profit and loss, monitoring evaluation phase targets, recording deposits and withdrawals, and generating a PDF certificate after completing the challenge.

The application uses React and TypeScript for its frontend architecture, with browser local storage for persistent data management.

## 2. Core Features

- **Challenge Monitoring:** Tracks initial capital, current account balance, and overall challenge progress.
- **Two-Phase Evaluation:** Monitors Phase 1 and Phase 2 profit targets independently.
- **Profit & Loss Calculation:** Calculates account profit or loss and percentage performance based on initial capital.
- **Progress Visualization:** Displays progress indicators for both evaluation phases.
- **Challenge Status:** Identifies whether the account is in progress, has passed Phase 1, or has completed both phases.
- **Balance History:** Records account balance updates with timestamps and profit/loss changes.
- **Wallet Management:** Records deposits and withdrawals independently from challenge account performance.
- **Transaction History:** Displays recorded wallet transactions, amounts, descriptions, and dates.
- **PDF Certificate Generation:** Generates a downloadable certificate after successful completion of both challenge phases.
- **Data Persistence:** Stores challenge and wallet information in browser local storage.
- **Reset Functionality:** Provides a confirmation-based option to clear all stored challenge and wallet data.

## 3. Technology Stack

| Technology | Purpose |
|---|---|
| React 18 | Frontend component architecture |
| TypeScript | Type safety and application data models |
| Vite | Development server and build tooling |
| Tailwind CSS | Utility-first styling |
| shadcn/ui | Reusable interface components |
| Radix UI | Accessible UI primitives |
| Lucide React | Interface icons |
| Sonner | Application notifications |
| jsPDF | PDF certificate generation |
| Browser Local Storage | Client-side data persistence |

## 4. System Architecture

The application follows a component-based frontend architecture, separating the main application interface, challenge management, wallet functionality, and supporting utilities.

**Application Workflow:**

1. Initialize the React application.
2. Load previously saved challenge and wallet information from local storage.
3. Display the main dashboard with Challenge and Wallet sections.
4. Allow users to update account balances and monitor evaluation progress.
5. Record wallet deposits and withdrawals.
6. Persist updated information in browser storage.
7. Generate a PDF certificate when both challenge phases are completed.

**Architecture Components:**

- **Application Layer:** Manages global application state, navigation tabs, notifications, and reset operations.
- **Challenge Management:** Handles account balance updates, profit calculations, evaluation targets, and progress tracking.
- **Wallet Management:** Handles transaction recording, balance calculations, and transaction history.
- **Storage Layer:** Provides functions for loading, saving, and resetting application data.
- **Certificate Generation:** Uses jsPDF to generate a downloadable challenge completion certificate.

## 5. Authentication & Authorization

The current implementation does not include a dedicated authentication or authorization system.

The application operates as a client-side tool without user accounts, login functionality, or role-based access control.

Challenge and wallet information are stored locally in the browser rather than associated with authenticated user accounts.

## 6. Database Architecture

The application does not currently use a server-side database.

It uses browser local storage to persist two primary data collections:

**Challenge Data**

- Initial capital
- Current account balance
- Phase 1 and Phase 2 targets
- Phase completion statuses
- Phase completion dates
- Challenge start date
- Account balance history

**Wallet Data**

- Wallet balance
- Transaction records
- Transaction amounts
- Transaction types
- Transaction dates
- Optional transaction descriptions

The storage utility manages persistence through dedicated functions:

- `loadChallengeData()`
- `saveChallengeData()`
- `loadWalletData()`
- `saveWalletData()`
- `resetAllData()`

Data is stored under the browser local storage keys `trading_challenge_data` and `wallet_data`.

## 7. Business Logic & Calculations

The application implements client-side financial calculations to monitor challenge progress.

**Profit/Loss Calculation**

\[
P/L = Current\ Balance - Initial\ Capital
\]

**Profit Percentage**

\[
Profit\ \% = \frac{P/L}{Initial\ Capital}\times100
\]

**Phase Evaluation**

The default challenge configuration uses:

| Evaluation Phase | Profit Target |
|---|---:|
| Phase 1 | 8% |
| Phase 2 | 4% |
| Combined Target | 12% |

Phase 1 is marked as passed when the account reaches its configured target.

Phase 2 is evaluated after Phase 1 has been completed. The application marks the challenge as completed when the combined profit percentage reaches both configured targets.

These targets are configurable through the application's challenge data model.

**Wallet Calculations**

- Deposits increase the wallet balance.
- Withdrawals decrease the wallet balance.
- Withdrawals exceeding the available wallet balance are rejected.
- Each successful transaction is added to the transaction history.

## 8. Project Structure

```text
Trading-Challenge-Tracker/
│
├── guidelines/
│   └── Guidelines.md
│
├── src/
│   ├── app/
│   │   ├── App.tsx
│   │   ├── types.ts
│   │   │
│   │   ├── components/
│   │   │   ├── ChallengeTracker.tsx
│   │   │   ├── Wallet.tsx
│   │   │   ├── CertificateGenerator.tsx
│   │   │   ├── figma/
│   │   │   └── ui/
│   │   │
│   │   └── utils/
│   │       └── storage.ts
│   │
│   ├── styles/
│   │   ├── fonts.css
│   │   ├── index.css
│   │   ├── tailwind.css
│   │   └── theme.css
│   │
│   └── main.tsx
│
├── ATTRIBUTIONS.md
├── index.html
├── package.json
├── postcss.config.mjs
├── vite.config.ts
└── README.md
```

## 9. Application State Management

The application uses React's built-in state management through `useState`.

The main application component maintains separate state objects for challenge information and wallet information.

Child components receive the relevant data and update callbacks through props.

This approach keeps challenge management and wallet operations logically separated while allowing the main application to coordinate their state.

The storage utility provides a centralized interface for persisting and retrieving application data.

## 10. Local Development Setup

**Prerequisites**

- Node.js
- npm
- Git

**1. Clone the repository**

```bash
git clone https://github.com/ibrahgraphix/Trading-Challenge-Tracker.git
```

**2. Navigate into the project directory**

```bash
cd Trading-Challenge-Tracker
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Build the application**

```bash
npm run build
```

Vite will generate the production build in the `dist/` directory.

## 11. Engineering Considerations

The project demonstrates practical frontend development and application state management through:

- **Component-Based Architecture:** Separates challenge tracking, wallet management, and certificate generation into dedicated modules.
- **Type Safety:** Uses TypeScript interfaces to define challenge, balance history, and wallet transaction data.
- **State Management:** Uses React state and component props to coordinate application updates.
- **Data Persistence:** Implements browser local storage for maintaining application data between sessions.
- **Business Logic:** Calculates account performance and evaluates multi-phase challenge completion.
- **Input Validation:** Validates balance updates and wallet transactions before processing them.
- **PDF Generation:** Dynamically generates certificate documents using jsPDF.
- **User Feedback:** Uses notifications to communicate challenge milestones, reset operations, and certificate generation results.

## 12. Future Improvements

- Introduce backend services and database integration.
- Implement user authentication and account management.
- Add cloud-based data synchronization across devices.
- Introduce configurable challenge templates for different proprietary trading firms.
- Add advanced performance analytics and historical charts.
- Implement transaction editing and deletion.
- Improve data validation and error handling.
- Add automated unit and integration testing.
- Introduce secure backup and data recovery functionality.
- Support multiple trading accounts and challenge profiles.

## 15. Author

**Ibrahim Suphian Shelukindo**

Full-Stack Developer

- GitHub: [@ibrahgraphix](https://github.com/ibrahgraphix)
- LinkedIn: [@ibrahim-shelukindo](https://www.linkedin.com/in/ibrahim-shelukindo-a8a496225/)

---

*Building practical financial tracking tools through modern frontend technologies and structured application architecture.*
