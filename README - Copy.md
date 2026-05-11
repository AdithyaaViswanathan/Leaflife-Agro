# The LeaflLife Organics – Portfolio

A single-page portfolio for **The LeaflLife Organics** agro product business.

## Products

- **Coco Peat Blocks** – Compressed growing medium
- **Coir Fiber** – Sustainable coconut fiber
- **Vermi Compost** – Worm castings
- **Coco Stick** – Plant support poles
- **Coco Chips Block** – Compressed chips for orchids & tropicals

Click any product card to open a detailed description.

## Adding images manually

Put your image files inside the **`assets`** folder. The page looks for these names:

| File name           | Product           |
|---------------------|-------------------|
| `logo.png`          | Header logo       |
| `coco-peat.jpg`     | Coco peat blocks  |
| `coir-fiber.jpg`    | Coir fiber        |
| `vermi-compost.jpg` | Vermi compost     |
| `coco-stick.jpg`    | Coco stick        |
| `coco-chips.jpg`    | Coco chips block  |

**Steps:**  
1. Open the `leaflife` folder in File Explorer.  
2. Open the `assets` folder (create it if it doesn't exist).  
3. Copy your image files into `assets`.  
4. Name them exactly as in the table (e.g. `coco-peat.jpg`). You can use `.jpg`, `.jpeg`, or `.png`; if you use `.png`, name the file e.g. `coco-peat.png` and update that path in `index.html` for that product.

If a product image is missing, the site falls back to the default online image.

## Logo

Place your logo file as **`assets/logo.png`** so it appears in the header.  
If the file is missing, the text “LeafLife” and “ORGANICS” still show.

## Run locally

Open **`index.html`** in a browser, or use a simple local server:

```bash
npx serve .
```

Then visit the URL shown (e.g. http://localhost:3000).

## Theme

Colours are taken from the LeaflLife logo: forest and lime greens, golden yellow, and earthy brown.
