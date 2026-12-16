# The Park Hotel — Frontend Architecture

An editorial luxury hotel frontend built with **React + Vite**.

## Design System & Geometry
- **Strict 90° Corners**: Every card, section, image frame, button, input, modal, and drawer enforces `border-radius: 0px`.
- **Palette**: Warm Alabaster Limestone (`#F4F0E8`), Soft Travertine (`#EAE3D5`), Obsidian Walnut (`#141210`), Deep Botanical Moss (`#1F2B22`), and Aged Brass (`#967547`).
- **Typography**: `Cormorant Garamond` display serif paired with `Plus Jakarta Sans` UI copy.

## Temporary Media Deletion Code (`TEMP_MEDIA_`)
All placeholder images and videos are stored inside `public/temp-media/` with the common filename prefix **`TEMP_MEDIA_`** and centralized in [`src/config/tempMedia.js`](src/config/tempMedia.js).

When you are ready to replace them with your final photos and videos:
1. Delete every file matching `public/temp-media/TEMP_MEDIA_*` (or remove the `public/temp-media/` directory).
2. Update the file paths in `src/config/tempMedia.js`.

## Development
```bash
npm install
npm run dev
npm run build
```
