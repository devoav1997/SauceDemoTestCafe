# 🚀 SauceDemo Automation Testing (TestCafe)

Automation testing project untuk website:
👉 https://www.saucedemo.com/

Dibangun menggunakan:

* ⚙️ Test Framework: TestCafe
* 💻 Language: JavaScript (ES6)
* 🧩 Design Pattern: Page Object Model (POM)

---

# 📁 Project Structure

```
saucedemo-clean-framework/
│
├── pages/
│   ├── cartPage.js
│   ├── checkoutPage.js
│   ├── loginPage.js
│   └── productsPage.js
│
├── tests/
│   ├── cart/
│   │   ├── negative/
│   │   │   └── cartNegative.test.js
│   │   └── positive/
│   │       └── cartPositive.test.js
│   │
│   ├── checkout/
│   │   ├── negative/
│   │   │   └── checkoutNegative.test.js
│   │   └── positive/
│   │       └── checkoutPositive.test.js
│   │
│   └── login/
│       ├── negative/
│       │   └── loginNegative.test.js
│       └── positive/
│           └── loginPositive.test.js
│
├── reports/
│   └── screenshots/
│
├── report.html
├── report.json
├── package.json
└── package-lock.json
```

---

# 📌 Features

### 🔐 Login

* ✅ Login valid
* ❌ Username kosong
* ❌ Password kosong
* ❌ Credential salah
* ❌ Locked user

---

### 🛒 Cart

* ✅ Add item ke cart
* ❌ Remove tanpa item
* ❌ Checkout tanpa item

---

### 💳 Checkout

* ✅ Checkout sukses
* ❌ Missing all fields
* ❌ Missing first name
* ❌ Missing last name
* ❌ Missing postal code
* ❌ Invalid zip (accepted behavior)

---

# ⚙️ Installation

Clone repository:

```bash
git clone <your-repo-url>
cd saucedemo-clean-framework
```

Install dependencies:

```bash
npm install
```

---

# ▶️ Run Test

### 🖥 Run di Chrome (UI)

```bash
npx testcafe "chrome --incognito" tests/ --disable-native-automation
```

---

### ⚡ Run Headless (Recommended)

```bash
npx testcafe chrome:headless tests/ --disable-native-automation
```

---

# 📊 Reporting

## 🌐 HTML Report

```bash
npx testcafe "chrome --incognito" tests/ \
--disable-native-automation \
-r html:report.html
```

Open report:

```bash
open report.html
```


## 🔥 Combine Report (Best Practice)

```bash
npx testcafe "chrome --incognito" tests/ \
--disable-native-automation \
-r spec,html:report.html,json:report.json
```

---

# 📸 Screenshot on Failure

```bash
npx testcafe "chrome --incognito" tests/ \
--disable-native-automation \
--screenshots path=reports/screenshots,takeOnFails=true
```

---

# 🧠 Best Practices Implemented

* Page Object Model (POM)
* Reusable test flow (`goToCheckout`)
* Clean selector strategy
* Separation positive & negative test
* Real user behavior simulation
* Form validation testing

---

# ⚠️ Notes

* ❌ Allure tidak digunakan karena tidak stabil dengan TestCafe
* ✅ Menggunakan HTML & JSON reporter sebagai alternatif


# 👨‍💻 Author

Automation QA Project
Built for learning & portfolio 🚀
