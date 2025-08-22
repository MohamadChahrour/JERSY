# Jersey Store — Free, Ready-to-Use Website

A modern, mobile-friendly jersey store you can host **for free**. It includes:
- Product grid you can edit easily
- Cart saved in the browser
- **PayPal Checkout** (no monthly fees; just transaction fees)
- 100% static (no backend), perfect for GitHub Pages / Netlify

---

## 1) What you’ll get
- `index.html` — the website
- `styles.css` — the design
- `script.js` — products, cart, and checkout logic
- `assets/` — sample jersey images (replace with your own)

> Live checkout uses PayPal. You’ll add your **Client ID** in step 4.

---

## 2) Customize Products (names, prices, images)
Open `script.js` and edit the `PRODUCTS` array at the top:
```js
const PRODUCTS = [
  { id: "HOM001", name: "Home Jersey 24/25", price: 49.99, image: "assets/home.png", sku: "HOME-2425" },
  { id: "AWY001", name: "Away Jersey 24/25", price: 49.99, image: "assets/away.png", sku: "AWAY-2425" },
  { id: "THD001", name: "Third Jersey 24/25", price: 54.99, image: "assets/third.png", sku: "THIRD-2425" }
];
```
- Put your **image files** in `assets/` and update the `image` path.
- Update `name`, `price`, `sku`, and `id`.
- Change currency (USD by default): `const CURRENCY = "USD"`
- Optional shipping: set `const SHIPPING_FLAT = 5.00` (or any number).

---

## 3) Basic text edits
In `index.html`, update:
- Store name: the `<h1>` and footer
- Contact email in the **Contact** section
- Hero text on the homepage

---

## 4) Connect PayPal (FREE)
You need a PayPal account (personal or business). No monthly fee.
1. Go to the **PayPal Developer Dashboard**: https://developer.paypal.com/
2. Log in and **Create App** → get your **Client ID**.
3. In `index.html`, find the PayPal SDK script tag and **replace `sb`** with your client ID:
```html
<script id="paypal-sdk" src="https://www.paypal.com/sdk/js?client-id=YOUR_CLIENT_ID&currency=USD" defer></script>
```
4. If you want to **test** without charging real money:
   - Keep `client-id=sb` (sandbox) and create **Sandbox Accounts** in the dashboard
   - Use sandbox buyer credentials to test checkout
5. When ready for live payments, use your **LIVE** client ID instead of `sb`.

> By default, the checkout uses `NO_SHIPPING`. If you want PayPal to collect shipping addresses, change `shipping_preference` in `script.js` from `"NO_SHIPPING"` to `"GET_FROM_FILE"`.

---

## 5) Deploy FREE (GitHub Pages or Netlify)

### Option A — GitHub Pages (totally free)
1. Create a GitHub account if you don’t have one.
2. New repository → name it `jersey-store` (any name is fine).
3. Upload **all files** (including `assets` folder).
4. Go to **Settings → Pages** → Source: `Deploy from a branch`, Branch: `main` (or `master`) → Save.
5. Wait 1–2 minutes. Your site will be live at:
   `https://<your-username>.github.io/<repo-name>/`

### Option B — Netlify (also free)
1. Create a Netlify account.
2. Drag-and-drop the project folder onto Netlify **or** connect your GitHub repo.
3. Netlify gives you a `.netlify.app` URL you can share immediately.

> Custom domain (optional): both GitHub Pages and Netlify let you add your own domain **for free** (you’ll only pay the domain registrar).

---

## 6) How orders work
- The cart is calculated in your site, and PayPal handles the **secure payment**.
- After a successful payment, you’ll see the order in your PayPal dashboard and get an email.
- You can then contact the buyer to arrange delivery/shipping (or switch to collecting addresses in PayPal).

---

## 7) Common tweaks
- **Currency**: change `CURRENCY` in `script.js` and also the `currency` param in the PayPal script URL.
- **Shipping fee**: set `SHIPPING_FLAT` in `script.js`.
- **More products**: add more objects into the `PRODUCTS` array.
- **SEO title**: change `<title>` inside `index.html`.

---

## 8) Troubleshooting
- **PayPal button not loading**: Make sure your internet is online and the `client-id` is valid. For sandbox testing, keep `sb`.
- **Amounts mismatch error**: Ensure products + shipping add up exactly to the total. The code already does this automatically.
- **Images not showing**: Make sure the file paths match and the images are inside the `assets/` folder.

---

## 9) Going further (optional, still free)
- Add Google Analytics, a favicon, and a logo.
- Connect Instagram Shop / Facebook and link back to your site.
- Add a simple order form for custom names/numbers on jerseys (requires a tiny backend or third-party form).

---

Enjoy your free jersey store! If you need me to add your **real products** and publish to GitHub Pages for you, tell me your product names, prices, and images and I’ll package it all.
