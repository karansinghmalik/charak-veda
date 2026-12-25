# The Charak Veda website

Open `index.html` in a browser. There is nothing to install or build.

- `index.html`: pages and text
- `style.css`: colours, layout, animation
- `script.js`: bag, search, WhatsApp orders, moving background
- `images/`, `fonts/`

## Change the shop settings

At the top of `script.js`, in `SHOP`:

- `mrp`: full price in rupees, e.g. `499`. The 40% offer and totals are worked out from it.
- `off`: discount percentage used for the price. The "40% off" wording in `index.html` is separate.
- `shipping`: delivery charge used in the bag. The "Rs 29" wording in `index.html` is separate.
- `whatsapp`: number that receives orders
- `maker`, `licence`: from the bottle. "Who makes it" appears once filled.

Add real customer reviews to `REVIEWS` just below; the section then appears.
