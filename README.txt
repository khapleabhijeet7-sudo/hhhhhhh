CREATOR SHOP WEBSITE — QUICK SETUP

DESIGN UPDATE
- Premium dark gradient background with purple/cyan ambient glow and subtle dot texture.
- Sticky translucent navigation and glass-style product cards.
- Responsive layout for mobile and desktop.

FILES
- index.html: page structure
- style.css: design and mobile layout
- script.js: name prompt, 10% offer popup, product cards and WhatsApp order buttons

RUN LOCALLY
1. Keep all three files in the same folder.
2. Double-click index.html to open it in a browser.
3. Enter a name. The offer appears after a short delay.
4. Click Buy Now on a service. WhatsApp opens with a prepared order message.

UPLOAD TO GITHUB PAGES
1. Create/open your GitHub repository.
2. Upload index.html, style.css and script.js to the repository's root folder.
3. Open Settings > Pages.
4. Under Build and deployment, select Deploy from a branch.
5. Select the main branch and /(root), then Save.
6. Wait for GitHub to publish the website and open the URL shown there.

CUSTOMIZE
- Edit the products array near the top of script.js to change service names, details and prices.
- WhatsApp number is in script.js as WHATSAPP_NUMBER. It is currently 919529053873 (India country code + number).
- The listed prices are example prices; confirm the real prices before publishing.
- The 10% offer is a promotional estimate, not a payment or coupon-validation system.

IMPORTANT
- The name prompt is a lightweight personalization feature, NOT secure sign-in or account authentication.
- The name is stored in the visitor's browser localStorage. Do not use this for passwords, payment details or sensitive information.
- This static GitHub Pages website does not process payments or collect orders into a private admin dashboard. Buy Now opens WhatsApp.
- The customer must review the final price with you before paying.
