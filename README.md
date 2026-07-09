# Tickete Take-Home: Booking Flow

A premium, reliable, and secure booking flow application built with Next.js (App Router), TypeScript, and Vanilla CSS. It connects to the live Tickete API (`https://knot.tickete.co`).

## Features

- **Experience Dashboard**: Enter any experience ID or select one of the featured cards (like the Eiffel Tower Skip-the-Line, ID 101) to explore.
- **Secure Key Handling**: The `TICKETE_API_KEY` is restricted to server-side executions. All client-side network requests are proxied via Next.js Route Handlers.
- **Timezone-Safe Slot Time Parsing**: Handles inconsistent and missing timezone details in slots timestamps.
- **Transactional State Machine**: Classifies booking errors as *retryable* (e.g. 409 slot availability changes, 429 rate limit, 500 server issues) or *terminal* (404, 400). On 409 conflicts, slots are automatically re-fetched and traveler selections are capped or reset.
- **Interactive Pax Controls**: Dynamically disables ticket additions when they exceed slot availability limits.
- **ICS Calendar Exporter**: Adds booking sessions directly to the traveler's native calendar on confirmation.

---

## Getting Started

### 1. Installation

Install project dependencies:

```bash
npm install
```

### 2. Configuration

Create a `.env.local` file in the root directory and add your candidate API key:

```env
TICKETE_API_KEY=tk_cand_YOUR_KEY_HERE
```

### 3. Running Locally

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to verify the application.

### 4. Build & Lint

To build the production bundle and run the linter:

```bash
npm run build
npm run lint
```

---

## Design Choices & Assumptions

- **Aesthetics & Performance**: We used modern CSS variables and CSS modules rather than heavy Tailwind compile chains. This keeps page loads instant, and enables a refined glassmorphic dark-slate aesthetic.
- **No Global State**: A local state machine in `BookingFlow.tsx` is sufficient to manage the slots selection, ticket tallies, customer data, and loading/submitting transaction phases. This avoids bloat like Redux/Zustand.
- **Error Behavior**:
  - `409 (Availability mismatch)`: Refreshes slots automatically in the background to sync remaining ticket limits, shows a clear warning explaining the conflict, and lets the user adjust their count and click submit again.
  - `429 (Rate limit)` / `500` / Network Outages: Prompts the traveler to retry their booking.
  - `404` / `400`: Classified as terminal, suggesting the user go back to the homepage.
