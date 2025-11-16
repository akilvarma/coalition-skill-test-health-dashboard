# Health Dashboard (React + TypeScript)

A pixel-clean recreation of the Tech.Care health dashboard from Adobe XD, powered by the Coalition Technologies Patient Data API. Built with React + TypeScript, Chart.js, and a small custom CSS system (Manrope/Inter).

## Features
- Patients sidebar with avatars and hover states
- Diagnosis History with Blood Pressure line chart (Systolic/Diastolic) via Chart.js
- Vitals cards (Respiratory rate, Temperature, Heart rate)
- Profile card with Show All Information CTA
- Responsive layout:
  - Desktop: 250px / 1fr / 320px grid
  - Mobile: single-column stack
- Clean typography, subtle shadows, and modern spacing

## Requirements
- Node 18+ (or the version shipped with your environment)
- npm (comes with Node)

## Getting Started

1) Clone or open the folder, then install dependencies:
```bash
npm install
```

2) Create `.env` in the project root:
```bash
REACT_APP_API_BASE=https://fedskillstest.coalitiontechnologies.workers.dev/
REACT_APP_API_USERNAME=coalition
REACT_APP_API_PASSWORD=skills-test
```

3) Start the dev server:
```bash
npm start
```
Open http://localhost:3000 (or 3001 if 3000 is busy).

4) Build for production:
```bash
npm run build
```

## Project Structure
```
health-dashboard/
  public/
  src/
    api/api.ts              # API helper (Basic Auth header computed at runtime)
    components/
      Sidebar.tsx
      ProfileCard.tsx
      Vitals.tsx
      BloodPressureChart.tsx
      DiagnosisList.tsx
    styles/global.css       # Design tokens + utilities + responsive grid
    types/patient.ts        # Full TypeScript models for API
    App.tsx
    index.tsx
  package.json
  README.md
```

## Notes
- Basic Auth is created with `btoa(username:password)` at runtime. Do not hardcode an already-encoded key.
- The API data is static and may not match the mock exactly; the UI is designed to be robust to minor data differences.
- Chart lines and legend colors match the mock’s pink/purple palette.

## Troubleshooting
- Blank page or fetch error: ensure `.env` has the 3 variables above and restart `npm start`.
- Port in use: kill the previous dev server or let CRA auto-switch to another port.
- TypeScript errors: this project was bootstrapped with CRA + TS; `npm start` will display errors inline.

## Export as .zip
You can zip the project (excluding `node_modules`) with:
```bash
zip -r health-dashboard-export.zip . -x \"node_modules/*\" -x \"*.DS_Store\"
```
The zip will appear in the project root.

# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can’t go back!**

If you aren’t satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you’re on your own.

You don’t have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn’t feel obligated to use this feature. However we understand that this tool wouldn’t be useful if you couldn’t customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
