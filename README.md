# Famous Fast Food Variyav – Review Helper Website

A responsive, static website for customer feedback. It can be hosted directly on GitHub Pages.

## Included
- Customer name and 1–5 star rating
- English, Gujarati and Hindi review-draft language
- Optional experience tags and customer-written details
- Varied sentence combinations; drafts are based on the customer's selected rating and own input
- Copy draft and Google review link
- WhatsApp and phone contact links
- Business name, type and address

## Important review-integrity note
This tool does **not** create fake customer testimonials or claim that a customer experienced something they did not enter. Customers should edit the draft to match their real visit. Do not offer rewards for positive reviews or selectively ask only happy customers to post. The website does not submit reviews automatically; the customer chooses whether to continue to Google.

## Deploy on GitHub Pages
1. Extract this ZIP.
2. Create a new GitHub repository.
3. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the repository root.
4. Open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select the `main` branch and `/ (root)`, then Save.
7. Wait for GitHub Pages to publish the site. The public URL will appear in the Pages settings.

## Customize
- Google review link, WhatsApp number, phone number, business name and address are in `index.html`.
- Draft phrases and variation logic are in `script.js`.
- Colors and layout are in `style.css`.

This is a static front-end site; it does not collect or store customer information on a server.
