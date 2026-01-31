# Singlish to Sinhala Translator - Automated Testing Suite

**Student ID:** IT23827158  
**Name:** WPLP Udayanga  
**Project:** Automated Testing for Singlish to Sinhala Translator Web Application

---

## 📋 Project Overview

This project is an automated testing suite developed using **Playwright** to validate the functionality, reliability, and stability of the Singlish to Sinhala Translator web application hosted at [SwiftTranslator.com](https://www.swifttranslator.com/).

The test suite ensures that the translator application correctly processes various Singlish inputs and produces accurate Sinhala outputs, while also validating edge cases and UI stability under different scenarios.

---

## 🎯 Objectives

The primary objectives of this automated testing suite are:

1. **Functional Validation:** Verify that the translator correctly converts Singlish text to Sinhala Unicode characters
2. **Edge Case Testing:** Test boundary conditions, special characters, and invalid inputs to ensure robust error handling
3. **UI Stability:** Ensure the user interface remains stable and responsive during user interactions
4. **Regression Prevention:** Automate test execution to catch potential regressions in future updates
5. **Quality Assurance:** Maintain high quality standards for the translation service through comprehensive test coverage

---

## 🧪 Test Coverage Summary

### ✅ Positive Functional Tests
**Total: 24 Tests**

These tests validate the correct translation functionality with valid Singlish inputs:

- Basic sentence translations (e.g., "mama gedhara yanavaa")
- Common phrases and greetings (e.g., "aayuboovan!")
- Questions and requests (e.g., "oyaata kohomadha?")
- Complex sentences with punctuation
- Date formats and technical terms
- Various linguistic structures and expressions

**Expected Outcome:** All tests should produce valid Sinhala Unicode output.

---

### ❌ Negative Functional Tests
**Total: 10 Tests**

These tests validate system behavior with edge cases and invalid inputs:

- Repeated/duplicate words (e.g., "mama gederaa yanwaa")
- Mixed language inputs (Singlish + Sinhala)
- Excessive punctuation (e.g., "mata bath oonee!!!???")
- Empty/whitespace-only inputs
- Very long text inputs exceeding typical limits
- Special characters and email patterns
- Spelling variations and typos

**Expected Outcome:** System should handle gracefully and still output valid Sinhala characters where possible.

---

### 🎨 UI Stability Test
**Total: 1 Test**

- **Pos_UI_0001:** Validates that the UI remains stable while typing input text
- Ensures no UI crashes, freezes, or unexpected behavior during user interaction
- Verifies input field correctly accepts and displays typed text

---

## 📁 Project Structure

```
IT23827158/
├── tests/
│   └── translator.spec.js       # Main test specification file
├── test-results/                # Test execution results and error contexts
│   └── [test-run-folders]/      # Individual test run artifacts
├── playwright.config.js         # Playwright configuration settings
├── package.json                 # Project dependencies and scripts
└── README.md                    # Project documentation (this file)
```

---

## 🚀 Installation & Setup

### Prerequisites

- **Node.js** (v16 or higher recommended)
- **npm** (comes with Node.js)
- Internet connection (for accessing the web application)

### Installation Steps

1. **Clone or navigate to the project directory:**
   ```bash
   cd C:\Users\User\Desktop\IT23827158
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

---

## ▶️ Running Tests

### Execute All Tests
```bash
npx playwright test
```

### Run Tests in Headed Mode (Visible Browser)
```bash
npx playwright test --headed
```

### Run Specific Test Category
```bash
# Run only positive tests
npx playwright test -g "Pos_Fun"

# Run only negative tests
npx playwright test -g "Neg_Fun"

# Run only UI tests
npx playwright test -g "Pos_UI"
```

### Run Tests with UI Mode (Interactive)
```bash
npx playwright test --ui
```

### View Test Report
```bash
npx playwright show-report
```

---

## 🔧 Configuration

The test suite is configured in [playwright.config.js](playwright.config.js) with the following settings:

- **Test Directory:** `./tests`
- **Timeout:** 90 seconds per test
- **Execution:** Fully parallel mode enabled
- **Browser:** Chromium (Desktop Chrome)
- **Headless Mode:** Disabled (visible browser)
- **Screenshots:** Captured only on failure
- **Trace:** Enabled on first retry
- **Reporter:** HTML report generation

---

## 📊 Test Results

Test results are automatically generated after each test run:

- **HTML Report:** Interactive report viewable via `npx playwright show-report`
- **Error Context:** Detailed error information stored in `test-results/` directory
- **Console Logs:** Input/output pairs logged for debugging

---

## 🛠️ Technology Stack

- **Testing Framework:** Playwright Test
- **Language:** JavaScript (ES6+)
- **Runtime:** Node.js
- **Target Application:** SwiftTranslator.com (Web)
- **Browser:** Chromium

---

## 📝 Test Methodology

1. **Setup Phase:** Navigate to the translator web application
2. **Input Phase:** Enter Singlish text into the input field
3. **Wait Phase:** Allow processing time (3 seconds)
4. **Verification Phase:** Validate the output against expected criteria
5. **Assertion Phase:** Assert test expectations using Playwright assertions

---

## 🐛 Known Issues

- Some negative test cases are currently failing (see test-results/)
- Network latency may affect test execution time
- Translation API response time varies

---

## 📧 Contact

**Student:** WPLP Udayanga  (Y3 S1)
**Student ID:** IT23827158

---

## 📄 License

This project is created for academic purposes as part of software quality assurance coursework.

---

## 🔄 Version History

- **v1.0.0** - Initial test suite with 35 automated tests (24 positive, 10 negative, 1 UI)

---

**Last Updated:** January 31, 2026
