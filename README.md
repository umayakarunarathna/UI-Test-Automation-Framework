# UI Test Automation Framework

## About the Project
This project is a UI Test Automation Framework developed using Playwright and JavaScript. It is designed to automate end-to-end testing of web application features and improve software quality.

## Technologies Used
- Playwright
- JavaScript
- Node.js
- GitHub Actions
- Allure Reports

## Framework Design
This project follows the **Page Object Model (POM)** design pattern to improve test code reusability, readability, and maintainability.

## Test Scenarios
The framework will cover the following scenarios:

- **Login Testing** – Verify successful and unsuccessful login attempts.
- **Task Management Testing** – Test task creation, updating, and deletion.
- **Search Testing** – Verify task search functionality.

## Project Structure
```text
UI-Test-Automation-Framework/
├── tests/
├── pages/
├── .github/
│   └── workflows/
├── playwright.config.js
├── package.json
├── .gitignore
└── README.md
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/umayakarunarathna/UI-Test-Automation-Framework.git
```

2. Navigate to the project folder:
```bash
cd UI-Test-Automation-Framework
```

3. Install dependencies:
```bash
npm install
```

4. Install Playwright browsers:
```bash
npx playwright install
```

## Running Tests

Run all tests:
```bash
npx playwright test
```

Run tests with the browser visible:
```bash
npx playwright test --headed
```

View the Playwright HTML report:
```bash
npx playwright show-report
```

## Continuous Integration
GitHub Actions will be used to automatically execute the Playwright test suite whenever code is pushed to the repository or a pull request is created.

## Test Reports
Allure Reports will be used to generate detailed test execution reports, including test results and failure information.

## Author
**Umaya Karunarathna**

GitHub: https://github.com/umayakarunarathna
