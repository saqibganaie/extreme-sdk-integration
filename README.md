# WDIO Service Integration Test Project

## Overview

This project is created **specifically to validate WebdriverIO (WDIO) service integration** with BrowserStack.
The tests included in this repository **only open the app** and do not perform any functional validations.

---

## Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Set BrowserStack Credentials

Export your BrowserStack username and access key as environment variables:

```bash
export BROWSERSTACK_USERNAME="YOUR_BROWSERSTACK_USERNAME"
export BROWSERSTACK_ACCESS_KEY="YOUR_BROWSERSTACK_ACCESS_KEY"
```

### 3. Configure App Capability

Update the app capability in:

```
wdio.conf.ts  (line 63)
```

Replace the existing value with your app’s **hash ID** from the BrowserStack App Dashboard.

### 4. Run the Tests

```bash
npm run test
```

---

## Notes

- This project is **not** intended for functional testing.
- Tests will simply **launch the application** to verify service integration.
- Use this setup as a minimal reference to ensure your WDIO + BrowserStack configuration works correctly.
