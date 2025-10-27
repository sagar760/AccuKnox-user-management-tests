AccuKnox QA Trainee Practical Assessment  (Playwright + TypeScript)
This project automates the web application using Playwright and TypeScript. It follows a modular framework structure for better scalability, reusability, and maintenance.

 Project Structure

ASSIGNMENT/
│
├── .github/
│
├── ElementAction/
│   └── WebAction.ts
│
├── node_modules/
│
├── Page Factory/
│   ├── Object repository/
│   │   └── PageObject.ts
│   │
│   └── Page repository/
│       └── PageModule.ts
│
├── playwright-report/
│
├── test-results/
│
├── TestData/
│   └── PageTestdata.ts
│
├── tests/
│   ├── A-AdminModule.test.ts
│   ├── B-UserCreationModule.test.ts
│   ├── C-SearchUserModule.test.ts
│   ├── D-EditUserModule.test.ts
│   ├── E-ValidateUpdateModule.test.ts
│   └── F-DeleteuserModule.test.ts
│
├── .gitignore
├── package-lock.json
├── package.json
└── playwright.config.ts

 Project Setup
Follow the steps below to set up and run the project.
1. Prerequisites

Make sure you have the following installed:
- Node.js (version 18 or above)
- npm (comes with Node.js)
- Git (optional)

2️. Clone the Repository
git clone https://github.com/sagar760/AccuKnox-user-management-tests/tree/main
cd ASSIGNMENT

3️. Install Dependencies
npm install
4️. Verify Playwright Installation
npx playwright install
 Running the Tests
You can run the test cases using the commands defined in package.json.
 Run All Tests
npm run test
 Run a Specific Test File
npm run test:<TestFileName>

Example:

npm run test:DeleteUserModule

 View Test Report
npx playwright show-report
 Playwright Version Used

| Component     | Version |
|----------------|----------|
| Playwright     | 1.47.2  |
| TypeScript     | 5.x     |
| Node.js        | 18+     |

 Framework Highlights

- Playwright + TypeScript based end-to-end automation
- Modular structure: test files, function files, page objects, test data, and web actions separated for reusability
- Custom WebActions: wrapper around Playwright built-in methods for common actions
- Configurable test runner via playwright.config.ts
- Parameterized npm scripts for running specific test modules
