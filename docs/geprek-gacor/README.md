# Geprek Gacor

A responsive ordering demo for an Indonesian fried chicken shop. Customers can choose a sambal, set the heat for each portion and prepare a single WhatsApp order for delivery or pickup.

![Desktop storefront showing Geprek Original, its price and the ordering controls](previews/preview.png)

## Try the ordering flow

Choose **Geprek Ijo** twice at different spice levels. The cart keeps each variation on a separate line. Changing the quantity updates the subtotal in Indonesian rupiah. Switch from **Antar** to **Ambil sendiri** to see the address field disappear.

Select **Pesan via WA** to preview the order. The demo uses a placeholder number and keeps the message in the browser. Use sample details.

<img src="previews/mobile.png" alt="Mobile storefront" width="280"> <img src="previews/cart.png" alt="Cart with two spice levels and pickup selected" width="280"> <img src="previews/message.png" alt="WhatsApp order preview" width="280">

## Implementation

- HTML, responsive CSS and vanilla JavaScript. No build step or runtime dependencies.
- Touch gestures and buttons navigate the four dishes. Fonts and WebP images load locally.
- Local storage saves dish IDs, spice levels and quantities. Customer names and addresses stay in memory.
- The fictional menu uses AI-generated food photos. Anton and Plus Jakarta Sans are bundled with their font licenses.

## Run locally

From this directory, run `python3 -m http.server 8000` and open [localhost:8000](http://localhost:8000). To connect a store, replace the placeholder in the `phone` constant in `app.js` with the shop's WhatsApp number including country code, digits only.
