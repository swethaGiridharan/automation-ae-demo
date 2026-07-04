# 🎭 Playwright Automation Framework — AutomationExercise.com

![Playwright](https://img.shields.io/badge/Playwright-1.44-green?logo=playwright)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)
![Framework](https://img.shields.io/badge/Framework-POM%20%2B%20Data--Driven-orange)
![Test Site](https://img.shields.io/badge/AUT-automationexercise.com-purple)
![Reporting](https://img.shields.io/badge/Reports-Allure%20%2B%20HTML-red)

> End-to-end test automation framework built with **Playwright + TypeScript**, following **Page Object Model (POM)** and **Data-Driven** design patterns. Tests run against [automationexercise.com](https://automationexercise.com) — a full-featured e-commerce practice site.

---

## 📁 Project Structure

```
playwright-ae-demo/
├── pages/
│   ├── BasePage.ts           # Core XPath actions + screenshots
│   ├── HomePage.ts           # Home, Nav, Search, Category, Subscribe
│   ├── LoginPage.ts          # Login, Signup, Logout
│   ├── ProductsPage.ts       # Product listing, Search, Add to Cart
│   └── CartPage.ts           # Cart validation, Delete, Checkout
│
├── tests/
│   ├── login.spec.ts         # Data-driven login tests
│   ├── search.spec.ts        # Data-driven product search tests
│   └── cart.spec.ts          # Data-driven cart tests
│
├── utils/
│   ├── excelReader.ts        # Excel reader (Execute column toggle)
│   └── testDataInterfaces.ts # Typed interfaces per module
│
├── test-data/
│   └── AETestData.xlsx       # One workbook, one sheet per module
│
├── fixtures/
│   └── base.fixture.ts       # Custom fixtures for all page objects
│
├── screenshots/              # Auto-captured per action
├── allure-results/           # Allure raw results
├── playwright.config.ts
└── tsconfig.json
```

---

## ✅ Test Coverage

| Module   | Test Scenarios |
|----------|----------------|
| Login    | Valid login, Invalid password, Invalid email |
| Search   | Search T-Shirt, Dress, Jeans |
| Cart     | Add product by ID, Verify name & price, Row count |

---

## 🏗️ Framework Design

### Page Object Model (POM)
Every page extends `BasePage` which wraps all Playwright actions with:
- XPath-based locators (`xpath=//...`)
- Auto-wait before every interaction
- Per-action screenshot capture

### Data-Driven Testing
- Test data lives in `AETestData.xlsx`
- One sheet per module (`Login`, `Search`, `Cart`, `Signup`)
- `Execute = Y/N` column to toggle individual rows on/off
- Tests iterate over executable rows and generate dynamic test cases

### XPath Strategy
All locators use **relative XPath** with stable attributes:
```typescript
`//input[@data-qa='login-email']`           // by data-qa attribute
`//button[normalize-space()='Login']`        // by visible text
`//a[contains(@href,'/products')]`           // by href contains
`(//div[@class='features_items']//a[@data-product-id='1'])[1]`  // by product id
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation
```bash
git clone https://github.com/<your-username>/playwright-ae-demo.git
cd playwright-ae-demo
npm install
npx playwright install chromium
```

### Run Tests
```bash
# Run all tests (headless)
npm test

# Run headed (watch browser)
npm run test:headed

# Run specific spec
npx playwright test tests/login.spec.ts
```

### View Reports
```bash
# Playwright HTML report
npm run test:report

# Allure report (requires allure CLI)
npm run allure:generate
npm run allure:open
```

---

## 📊 Test Data — Excel Structure

**File:** `test-data/AETestData.xlsx`

**Login Sheet:**
| Execute | TestCase | Email | Password | ExpectedResult |
|---------|----------|-------|----------|----------------|
| Y | TC_Login_01_ValidCredentials | user@test.com | Pass@123 | LoginSuccess |
| Y | TC_Login_02_InvalidPassword  | user@test.com | Wrong    | LoginFail     |
| N | TC_Login_04_EmptyCredentials |               |          | LoginFail     |

**Cart Sheet:**
| Execute | TestCase | ProductId | ExpectedProductName | ExpectedPrice |
|---------|----------|-----------|---------------------|---------------|
| Y | TC_Cart_01_AddBlueTop | 1 | Blue Top | Rs. 500 |

> Set `Execute = N` to skip a row without deleting it.

---

## 🔧 Key Technologies

| Tool | Purpose |
|------|---------|
| Playwright | Browser automation |
| TypeScript | Type-safe scripting |
| xlsx | Excel test data reader |
| Allure | Rich test reporting |
| POM Pattern | Page abstraction & reusability |

---

## 👨‍💻 Author

**[Your Name]** — QA Automation Engineer  
Specializing in Playwright, TypeScript, Data-Driven frameworks, and Enterprise Web Automation.

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-blue?logo=linkedin)](https://linkedin.com/in/your-profile)
[![GitHub](https://img.shields.io/badge/GitHub-Follow-black?logo=github)](https://github.com/your-username)
