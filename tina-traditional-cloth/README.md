# TINA Traditional Cloth

A responsive, bilingual (English / Amharic) storefront built with HTML5, CSS3 and vanilla JavaScript.

## Included
- Responsive luxury-inspired storefront
- English / Amharic language switch
- Product category filters
- Editable product catalogue in `js/script.js`
- Telegram order links with a pre-filled message
- Custom local SVG artwork and logo
- SEO metadata, accessible navigation, lazy-loaded product images

## Run locally
1. Extract the ZIP.
2. Open the `tina-traditional-cloth` folder in Visual Studio Code.
3. Install the **Live Server** extension if it is not already installed.
4. Right-click `index.html` and choose **Open with Live Server**.
5. The site opens in your browser. No build step or package installation is needed.

You can also open `index.html` directly, but Live Server is recommended.

## Edit products
Open `js/script.js` and edit the `PRODUCTS` array near the top. Each product has:
- `id`: unique short identifier
- `category`: `dresses`, `fabrics`, or `sets`
- `image`: relative path under `images/`
- `price`: numeric price in Ethiopian Birr
- `name`, `desc`, and `tag`: English (`en`) and Amharic (`am`) text

To add a product, copy one object in the array, change its values, and add the image file to `images/`. Keep image paths relative, for example `images/my-new-dress.jpg`.

## Telegram ordering
Each product button opens `https://t.me/Lealemab?text=...` with a draft message containing product name, price, public photo URL and a customer request. The customer must press **Send** in Telegram.

**Important:** Telegram user deep links can prefill text, but they do not attach a photo file. The photo URL is included as a link in the draft. For the image URL to work for customers, upload the site and images to your public hosting first. Test the link on mobile and desktop Telegram clients.

### If you need an actual image attachment
Use a Telegram Bot and a small backend:
1. Create a bot with BotFather and keep its token secret on the server (never put it in `script.js`).
2. Build a backend endpoint (for example, Node.js/Express or PHP) that accepts a product ID and customer details.
3. Have the backend call Telegram Bot API `sendPhoto` with the product's public image URL or uploaded image, plus a caption containing product, price and request.
4. Configure the bot to message the shop owner or a private order channel. A bot cannot silently send a message from the customer's personal Telegram account; for customer-to-shop ordering, use a bot conversation or a server-side notification workflow.
5. Add spam protection, input validation and HTTPS.

This static site intentionally uses no paid service or backend.

## Replace the artwork with your real photos and logo
No LUMEN screenshot, TINA logo file or product photographs were attached/available in the conversation when this project was generated. The included SVGs are original, lightweight illustrative placeholders created for this storefront, not photographs of actual inventory. Replace:
- `images/tina-logo.webp`
- `images/habesha-dress.webp`
- `images/habesha-dress.webp`
- `images/traditional-fabric.webp`
- `images/cultural-set.svg`

with your real assets. If you keep the same filenames and extensions, no code changes are required. If you use JPG/PNG, update the corresponding paths in `index.html` and `js/script.js`.

## Upload to hosting
1. Test locally first.
2. Open your hosting control panel (for example, cPanel) and go to **File Manager**.
3. Open `public_html` (or the document root for your domain).
4. Upload the ZIP, select it and choose **Extract**.
5. Move the contents of the extracted `tina-traditional-cloth` folder directly into `public_html` so that `public_html/index.html` exists.
6. Visit your domain and test the language switch, category filters, images and Telegram buttons.

If the website is in a subfolder, visit `yourdomain.com/subfolder/`. All site assets use relative paths.

## Before launch
- Replace placeholder illustrations with actual product photos and logo.
- Confirm prices, product descriptions and custom-order details.
- Confirm that Telegram account `@Lealemab` is correct.
- Test ordering on Telegram mobile and desktop.
- Consider adding a privacy policy and shipping/returns information.


## Supplied brand photography
The project includes the three supplied image files: `images/tina-logo.webp`, `images/habesha-dress.webp`, and `images/traditional-fabric.webp`. The hero and dress listing use the supplied dress photo; the fabric listing and story section use the supplied fabric photo. Replace the example ETB prices in `js/script.js` with your confirmed prices before publishing.
