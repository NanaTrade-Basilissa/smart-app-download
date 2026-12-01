# Smart App Download Landing Page

A lightweight, mobile-first static landing page for a single QR code that routes visitors to **Google Play** on Android, the **Apple App Store** on iPhone/iPad (including iPadOS devices reporting as Mac), and displays manual store buttons for all visitors.

## Project Structure

- `index.html` — Page markup and store buttons
- `styles.css` — Minimal, mobile-first light-mode styling
- `app.js` — Single `APP_CONFIG` block, device detection, and delayed redirect logic
- `assets/bsa-logo.jpeg` — Company logo

## 1. Configure Your App Details & Store Links

Open `app.js` and edit the `APP_CONFIG` object at the top of the file:

```js
const APP_CONFIG = {
  name: "Basilissa",
  description: "Order your favorite meals for delivery or pickup, track orders live, and enjoy exclusive deals.",
  logoUrl: "assets/bsa-logo.jpeg",
  googlePlayUrl: "https://play.google.com/store/apps/details?id=com.restauramt.basilissa",
  appStoreUrl: "https://apps.apple.com/us/app/basilissa/id6780436091",
  redirectDelayMs: 1500,
};
```

- **App icon:** Replace `assets/app-icon.svg` with your own square logo (PNG, WebP, or SVG) or set `logoUrl` to a hosted image URL.
- **Store links:** Replace `googlePlayUrl` and `appStoreUrl` with your live store URLs.
- **Redirect delay:** `redirectDelayMs` defaults to `1500` (1.5 seconds). Keep it between `1000` and `2000` ms so users see the branded screen and can tap a store manually if needed.
- *(Optional)* Update the fallback title, meta description, and `href` attributes in `index.html` to match `APP_CONFIG` for social link previews and no-JS environments.

## 2. Deploy to Vercel

This project requires **no build step or configuration file**.

### Option A: Deploy via Git (Recommended)
1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Keep the default settings (**Framework Preset:** Other, **Build Command:** none, **Output Directory:** `.`) and click **Deploy**.

### Option B: Deploy via Vercel CLI
```bash
npx vercel
```
Run `npx vercel --prod` when you are ready to publish to your production domain.

## 3. Generate the QR Code

Once deployed, copy your production URL (for example, `https://get.yourapp.com` or `https://your-project.vercel.app`) and generate a static QR code pointing to that single URL:

- **Online (free, no tracking):** Use any static QR generator (such as [qr-code-generator.com](https://www.qr-code-generator.com/) or [qrcode-monkey.com](https://www.qrcode-monkey.com/)) and choose **URL** → **Static** so the code encodes your Vercel URL directly.
- **CLI:**
  ```bash
  npx qrcode -o app-download-qr.png "https://your-project.vercel.app"
  ```
- **Test before printing:** Scan the QR code on an iPhone, an iPad, and an Android phone to confirm each device redirects to the correct store, and open the URL on a desktop browser to verify both manual buttons work.
