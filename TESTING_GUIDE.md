# Testing Guide

Comprehensive testing strategy and manual test cases for the Circle Community Authentication App.

## Table of Contents

1. [Manual Testing](#manual-testing)
2. [Test Scenarios](#test-scenarios)
3. [Browser Compatibility](#browser-compatibility)
4. [Automated Testing Setup](#automated-testing-setup)
5. [Security Testing](#security-testing)

---

## Manual Testing

### Prerequisites

Before testing:
- [ ] Both frontend and backend servers are running
- [ ] Environment variables are configured
- [ ] You have a valid Circle.so community member email
- [ ] You have a non-member email for negative testing
- [ ] Google OAuth is configured correctly

---

## Test Scenarios

### 1. Email Authentication - Valid Member

**Steps:**
1. Navigate to `http://localhost:5173`
2. Enter a valid Circle community member email
3. Click "Check Access"

**Expected Results:**
- ✅ Loading spinner appears
- ✅ Green success toast appears with message
- ✅ Automatically redirects to `/dashboard`
- ✅ User email displayed on dashboard
- ✅ Session persists on page refresh

**Actual Results:**
- [ ] Pass
- [ ] Fail (describe issue): _______________

---

### 2. Email Authentication - Invalid Member

**Steps:**
1. Navigate to `http://localhost:5173`
2. Enter an email NOT in your Circle community
3. Click "Check Access"

**Expected Results:**
- ✅ Loading spinner appears
- ✅ Red error toast appears
- ✅ Error message: "You are not authorized. Only Circle community members can access this."
- ✅ Stays on authentication page
- ✅ No redirect to dashboard

**Actual Results:**
- [ ] Pass
- [ ] Fail (describe issue): _______________

---

### 3. Email Validation

**Test Cases:**

| Input | Expected Result | Pass/Fail |
|-------|----------------|-----------|
| Empty string | Red toast: "Please enter your email address" | [ ] |
| `notanemail` | Red toast: "Please enter a valid email address" | [ ] |
| `test@` | Red toast: "Please enter a valid email address" | [ ] |
| `@example.com` | Red toast: "Please enter a valid email address" | [ ] |
| `valid@email.com` | Loading spinner → API call | [ ] |

---

### 4. Google Sign-In - Valid Member

**Steps:**
1. Navigate to `http://localhost:5173`
2. Click "Sign in with Google"
3. Select Google account with email that IS a Circle member
4. Complete Google authentication

**Expected Results:**
- ✅ Google OAuth popup appears
- ✅ After selecting account, popup closes
- ✅ Loading spinner appears
- ✅ Green success toast appears
- ✅ Redirects to `/dashboard`
- ✅ Correct email displayed on dashboard

**Actual Results:**
- [ ] Pass
- [ ] Fail (describe issue): _______________

---

### 5. Google Sign-In - Invalid Member

**Steps:**
1. Navigate to `http://localhost:5173`
2. Click "Sign in with Google"
3. Select Google account with email that is NOT a Circle member
4. Complete Google authentication

**Expected Results:**
- ✅ Google OAuth popup appears
- ✅ After selecting account, popup closes
- ✅ Loading spinner appears
- ✅ Red error toast appears
- ✅ Error message: "You are not authorized..."
- ✅ Stays on authentication page

**Actual Results:**
- [ ] Pass
- [ ] Fail (describe issue): _______________

---

### 6. Google Sign-In - Cancel/Error

**Steps:**
1. Click "Sign in with Google"
2. Close the popup without selecting an account

**Expected Results:**
- ✅ Red error toast appears
- ✅ Error message: "Google sign-in failed. Please try again."
- ✅ No loading state
- ✅ Can retry authentication

**Actual Results:**
- [ ] Pass
- [ ] Fail (describe issue): _______________

---

### 7. Protected Route Access

**Test Case A: Unauthenticated Access**

**Steps:**
1. Ensure you're logged out (clear localStorage if needed)
2. Manually navigate to `http://localhost:5173/dashboard`

**Expected Results:**
- ✅ Immediately redirects to `/` (auth page)
- ✅ Dashboard content never visible
- ✅ No error messages

**Test Case B: Authenticated Access**

**Steps:**
1. Log in successfully
2. Navigate to `http://localhost:5173/dashboard`

**Expected Results:**
- ✅ Dashboard loads successfully
- ✅ User email displayed
- ✅ All content visible
- ✅ No redirects

**Actual Results:**
- Test A: [ ] Pass [ ] Fail
- Test B: [ ] Pass [ ] Fail

---

### 8. Session Persistence

**Steps:**
1. Log in successfully
2. Navigate to dashboard
3. Refresh the page (F5 or Ctrl+R)
4. Close browser tab
5. Reopen `http://localhost:5173`

**Expected Results:**
- ✅ After refresh: Still logged in, on dashboard
- ✅ After reopening: Automatically redirects to dashboard
- ✅ Email still displayed correctly
- ✅ No need to re-authenticate

**Actual Results:**
- [ ] Pass
- [ ] Fail (describe issue): _______________

---

### 9. Logout Functionality

**Steps:**
1. Log in successfully
2. Navigate to dashboard
3. Click "Logout" button
4. Try to navigate back to `/dashboard`

**Expected Results:**
- ✅ Redirects to authentication page
- ✅ Session cleared from localStorage
- ✅ Cannot access dashboard without re-authenticating
- ✅ Must log in again to access protected content

**Actual Results:**
- [ ] Pass
- [ ] Fail (describe issue): _______________

---

### 10. Loading States

**Test all loading indicators:**

| Action | Loading Indicator | Pass/Fail |
|--------|------------------|-----------|
| Email submit | Button shows spinner + "Verifying..." | [ ] |
| Google sign-in | Spinner appears after OAuth | [ ] |
| During API call | Button is disabled | [ ] |
| Cannot double-submit | Multiple clicks ignored | [ ] |

---

### 11. Toast Notifications

**Test all toast types:**

| Scenario | Toast Type | Message Preview | Auto-dismiss | Pass/Fail |
|----------|-----------|----------------|--------------|-----------|
| Successful login | Success (green) | "Access granted..." | ✅ Yes (5s) | [ ] |
| Invalid member | Error (red) | "You are not authorized..." | ✅ Yes (5s) | [ ] |
| Empty email | Error (red) | "Please enter..." | ✅ Yes (5s) | [ ] |
| Invalid format | Error (red) | "Please enter valid..." | ✅ Yes (5s) | [ ] |
| Google error | Error (red) | "Google sign-in failed..." | ✅ Yes (5s) | [ ] |
| Network error | Error (red) | "Network error..." | ✅ Yes (5s) | [ ] |

**Toast Features:**
- [ ] Toast appears with slide-in animation
- [ ] Toast auto-dismisses after 5 seconds
- [ ] Can manually close toast with X button
- [ ] Multiple toasts stack properly
- [ ] Toast text is readable

---

### 12. Responsive Design

**Test on different screen sizes:**

| Screen Size | Layout | Pass/Fail | Notes |
|-------------|--------|-----------|-------|
| Mobile (375px) | Single column, stacked elements | [ ] | |
| Tablet (768px) | Cards in 2 columns | [ ] | |
| Desktop (1024px+) | Cards in 3 columns | [ ] | |

**Elements to check:**
- [ ] Auth card is centered and readable
- [ ] Google button renders correctly
- [ ] Toast notifications don't overflow
- [ ] Dashboard cards are responsive
- [ ] Header adjusts to screen size
- [ ] Touch targets are large enough (mobile)

---

### 13. Navigation Flow

**Test all navigation paths:**

| From | To | Trigger | Expected | Pass/Fail |
|------|----|---------|---------|-----------|
| `/` (not authed) | `/dashboard` | Direct URL | Redirect to `/` | [ ] |
| `/` (authed) | `/dashboard` | Auto redirect | Shows dashboard | [ ] |
| `/dashboard` | `/` | Logout button | Shows auth page | [ ] |
| `/nonexistent` | `/` | Invalid route | Redirect to `/` | [ ] |

---

### 14. Error Handling

**Test error scenarios:**

| Scenario | How to Test | Expected Behavior | Pass/Fail |
|----------|-------------|------------------|-----------|
| Backend offline | Stop API server | Error toast: "Network error..." | [ ] |
| Invalid API token | Wrong token in .env | Error toast, no access granted | [ ] |
| Network timeout | Disconnect internet | Error toast with retry option | [ ] |
| CORS error | Wrong domain config | Error in console, error toast | [ ] |

---

### 15. Security Testing

**Test security features:**

- [ ] Circle API token is NOT visible in:
  - [ ] Browser DevTools → Network tab
  - [ ] Browser DevTools → Application → localStorage
  - [ ] Browser DevTools → Sources → JS files
  - [ ] View Page Source

- [ ] User data protection:
  - [ ] Only email stored in localStorage (no password)
  - [ ] Access token stored securely (if at all)
  - [ ] No sensitive data in URL parameters

- [ ] API endpoint security:
  - [ ] Cannot access Circle API directly from browser
  - [ ] Backend validates email format
  - [ ] CORS prevents unauthorized origins (production)

---

## Browser Compatibility

Test the app on multiple browsers:

| Browser | Version | Auth Works | Dashboard Loads | UI Renders | Pass/Fail |
|---------|---------|------------|-----------------|------------|-----------|
| Chrome | Latest | [ ] | [ ] | [ ] | [ ] |
| Firefox | Latest | [ ] | [ ] | [ ] | [ ] |
| Safari | Latest | [ ] | [ ] | [ ] | [ ] |
| Edge | Latest | [ ] | [ ] | [ ] | [ ] |
| Mobile Safari | iOS 15+ | [ ] | [ ] | [ ] | [ ] |
| Mobile Chrome | Android | [ ] | [ ] | [ ] | [ ] |

---

## Automated Testing Setup

### Unit Tests with Jest & React Testing Library

#### Install Dependencies

```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom @testing-library/user-event jest jest-environment-jsdom @types/jest
```

#### Configure Jest

Create `jest.config.js`:

```javascript
export default {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  moduleNameMapper: {
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
  },
};
```

Create `jest.setup.js`:

```javascript
import '@testing-library/jest-dom';
```

#### Example Test: LoadingSpinner

Create `src/components/__tests__/LoadingSpinner.test.tsx`:

```typescript
import { render, screen } from '@testing-library/react';
import LoadingSpinner from '../LoadingSpinner';

describe('LoadingSpinner', () => {
  it('renders with default size', () => {
    render(<LoadingSpinner />);
    const spinner = screen.getByRole('status');
    expect(spinner).toBeInTheDocument();
  });

  it('renders with custom size', () => {
    render(<LoadingSpinner size="lg" />);
    const spinner = screen.getByRole('status');
    expect(spinner).toHaveClass('w-12 h-12');
  });
});
```

#### Example Test: AuthPage

```typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import AuthPage from '../AuthPage';

describe('AuthPage', () => {
  it('shows error for empty email', async () => {
    render(
      <BrowserRouter>
        <AuthPage />
      </BrowserRouter>
    );

    const button = screen.getByText('Check Access');
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText(/please enter your email/i)).toBeInTheDocument();
    });
  });

  it('shows error for invalid email format', async () => {
    render(
      <BrowserRouter>
        <AuthPage />
      </BrowserRouter>
    );

    const input = screen.getByPlaceholderText(/email/i);
    fireEvent.change(input, { target: { value: 'notanemail' } });

    const button = screen.getByText('Check Access');
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText(/valid email/i)).toBeInTheDocument();
    });
  });
});
```

---

### E2E Tests with Playwright

#### Install Playwright

```bash
npm install --save-dev @playwright/test
npx playwright install
```

#### Example E2E Test

Create `e2e/auth.spec.ts`:

```typescript
import { test, expect } from '@playwright/test';

test.describe('Authentication Flow', () => {
  test('should login with valid email', async ({ page }) => {
    await page.goto('http://localhost:5173');

    await page.fill('input[type="email"]', 'member@example.com');
    await page.click('button:has-text("Check Access")');

    await expect(page).toHaveURL('/dashboard');
    await expect(page.locator('text=member@example.com')).toBeVisible();
  });

  test('should show error for invalid email', async ({ page }) => {
    await page.goto('http://localhost:5173');

    await page.fill('input[type="email"]', 'nonmember@example.com');
    await page.click('button:has-text("Check Access")');

    await expect(page.locator('text=not authorized')).toBeVisible();
    await expect(page).toHaveURL('/');
  });
});
```

---

## Performance Testing

### Lighthouse Audit

1. Open Chrome DevTools
2. Go to Lighthouse tab
3. Run audit for:
   - Performance
   - Accessibility
   - Best Practices
   - SEO

**Target Scores:**
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 90+

### Load Testing

Use Artillery to test API endpoints:

```bash
npm install -g artillery
```

Create `load-test.yml`:

```yaml
config:
  target: 'http://localhost:3001'
  phases:
    - duration: 60
      arrivalRate: 10

scenarios:
  - name: 'Verify member'
    flow:
      - post:
          url: '/api/verify-member'
          json:
            email: 'test@example.com'
```

Run test:
```bash
artillery run load-test.yml
```

---

## Test Coverage Goals

- Unit Tests: 80%+ coverage
- Integration Tests: Core flows covered
- E2E Tests: Critical user journeys
- Accessibility: WCAG 2.1 AA compliance

---

## Continuous Testing

### GitHub Actions CI

Create `.github/workflows/test.yml`:

```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install
      - run: npm run test
      - run: npm run build
```

---

## Bug Report Template

When you find a bug:

```markdown
**Bug Description:**
Clear description of the issue

**Steps to Reproduce:**
1. Go to...
2. Click on...
3. See error

**Expected Behavior:**
What should happen

**Actual Behavior:**
What actually happened

**Screenshots:**
If applicable

**Environment:**
- Browser: Chrome 120
- OS: Windows 11
- Node version: 18.x
- Environment: Development/Production

**Additional Context:**
Any other relevant information
```

---

## Test Report

After completing all tests, fill out:

**Date:** _______________
**Tester:** _______________
**Environment:** Development / Staging / Production

**Summary:**
- Total Tests: _____
- Passed: _____
- Failed: _____
- Blocked: _____

**Critical Issues Found:** _____
**Minor Issues Found:** _____

**Overall Status:** ✅ Pass / ❌ Fail / ⚠️ Pass with Issues

**Sign-off:** _______________

---

For more information, see the main [README.md](README.md).
