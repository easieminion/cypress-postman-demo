# Cypress + Postman Test Automation Demo

End-to-end **UI tests with Cypress** and **API tests with Postman/Newman** for the same application,
[automationexercise.com](https://automationexercise.com), a public e-commerce site built for test practice.

| Suite | Tool | Tests | Report |
|---|---|---|---|
| UI | Cypress 13, page objects, fixtures | 18 test cases in 6 specs | Mochawesome HTML + video per spec |
| API | Postman collection, run with Newman | 17 requests, about 70 checks | htmlextra HTML |

## What's covered

### UI (Cypress) — `cypress/e2e`

| ID | Area | Test case |
|---|---|---|
| TC01 | Home | Home page loads with logo and products |
| TC02 | Home | Header link opens the Products page |
| TC03 | Home | Newsletter subscription from the footer |
| TC04 | Auth | Register a new user through the signup form, then delete the account |
| TC05 | Auth | Log in with valid credentials |
| TC06 | Auth | Error message for a wrong password |
| TC07 | Auth | Log out returns to the login page |
| TC08 | Auth | Signup is blocked for an email that already exists |
| TC09 | Products | All products are listed |
| TC10 | Products | Search shows matching products |
| TC11 | Products | Product detail page shows name, price and brand |
| TC12 | Products | Filter products by brand |
| TC13 | Cart | Add two products to the cart |
| TC14 | Cart | Add a chosen quantity from the detail page |
| TC15 | Cart | Remove a product, cart shows empty |
| TC16 | Checkout | Guest is asked to log in before checkout |
| TC17 | Checkout | Logged-in user places an order end to end |
| TC18 | Contact | Submit the contact form with a file attachment |

### API (Postman) — `postman/`

| ID | Endpoint | Method | Expected |
|---|---|---|---|
| API01 | `/api/productsList` | GET | 200, product list with names and prices |
| API02 | `/api/productsList` | POST | 405, method not supported |
| API03 | `/api/brandsList` | GET | 200, brand list |
| API04 | `/api/brandsList` | PUT | 405, method not supported |
| API05 | `/api/searchProduct` | POST | 200, matching products |
| API06 | `/api/searchProduct` (no param) | POST | 400, parameter missing |
| API07 | `/api/createAccount` | POST | 201, user created |
| API08 | `/api/createAccount` (same email) | POST | 400, email already exists |
| API09 | `/api/verifyLogin` | POST | 200, user exists |
| API10 | `/api/verifyLogin` (no email) | POST | 400, parameter missing |
| API11 | `/api/verifyLogin` | DELETE | 405, method not supported |
| API12 | `/api/verifyLogin` (wrong password) | POST | 404, user not found |
| API13 | `/api/getUserDetailByEmail` | GET | 200, details match the created user |
| API14 | `/api/updateAccount` | PUT | 200, user updated |
| API15 | `/api/getUserDetailByEmail` | GET | 200, update was saved |
| API16 | `/api/deleteAccount` | DELETE | 200, account deleted |
| API17 | `/api/verifyLogin` (after delete) | POST | 404, user not found |

Every request also checks HTTP 200 and a response time under 5 seconds.

> **Note:** this API always returns HTTP 200 and puts the real status in the JSON body as `responseCode`.
> The tests assert on `responseCode`, which is a useful real-world quirk to point out in an interview.

## Project structure

```
.
├── cypress/
│   ├── e2e/                 # 6 spec files, 18 test cases
│   ├── fixtures/            # test data: user, payment card, contact form, upload file
│   └── support/
│       ├── commands.js      # custom commands (API-based user setup, UI login)
│       ├── e2e.js
│       └── pages/           # page objects: Home, Login, Signup, Products, Cart, Checkout, Contact
├── postman/
│   ├── AutomationExercise.postman_collection.json
│   └── AutomationExercise.postman_environment.json
├── .github/workflows/tests.yml   # CI: runs both suites, uploads reports and videos
├── cypress.config.js
└── package.json
```

## Run it locally

Requires [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install

# API tests with Newman (CLI output + HTML report in reports/api/)
npm run test:api

# UI tests headless (HTML report in reports/ui/, videos in cypress/videos/)
npm run test:ui

# UI tests in the interactive Cypress runner (good for a live demo)
npm run cy:open

# Everything
npm test
```

### Use the collection in the Postman app

1. Open Postman and click **Import**.
2. Import both files from `postman/`.
3. Pick the **AutomationExercise** environment in the top-right.
4. Open the collection, click **Run**, and run it in order (the account tests depend on each other).

## Demo

- **Videos:** every `npm run test:ui` records one video per spec into `cypress/videos/`.
- **Reports:** open `reports/ui/index.html` and `reports/api/api-report.html` in a browser.
- **CI:** each push runs both suites on GitHub Actions. Reports and videos are attached to the run as downloadable artifacts.

## Design choices

- **Page Object Model** keeps selectors in one place, so a UI change means one edit.
- **API-assisted setup:** UI tests that need a logged-in user create it through the API (`cy.apiCreateUser`) and delete it afterwards. Tests are faster and independent of each other.
- **Unique test data:** each run uses a fresh email, so tests can be re-run any time.
- **Simple, commented tests:** every test starts with a one-line comment saying what it checks.
- **Ad blocking:** the site's ad hosts are blocked in `cypress.config.js` so ads don't cover buttons or slow the run.
- **Retries:** one retry in headless mode absorbs network hiccups on a public demo site.
