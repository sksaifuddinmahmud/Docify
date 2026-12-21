# Docify · PDF Studio

Docify is a local-first PDF reader and editor with a macOS-inspired glass interface. It runs locally in your browser or as a Windows desktop app, so your documents never leave your device.

## Install as a Windows app

[**Download the latest `Docify-Setup.exe`**](https://github.com/hudaaman/Docify/releases/latest/download/Docify-Setup.exe) · [View the latest release](https://github.com/hudaaman/Docify/releases/latest)

Run the downloaded setup file. Docify installs as a normal Windows application with its own WebView2 window, Start Menu entry, optional desktop shortcut, and uninstaller. It does not open as a browser tab.

## Run the development version

Double-click **`start-docify.cmd`**.

It starts a tiny local web server and opens Docify at `http://127.0.0.1:8765/` in your default browser. Python 3 is required for the launcher.

You can also serve the folder yourself:

```powershell
cd C:\Users\Saifuddin\Docify
python -m http.server 8765 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8765/`.

> Opening `index.html` directly as a file may work in some browsers, but the PDF worker and installable-app features work best through the local server.

## Build the desktop installer

```powershell
python -m pip install pywebview pyinstaller
python -m PyInstaller --noconfirm --clean --windowed --name Docify --icon icon.ico `
  --add-data "index.html;." --add-data "styles.css;." --add-data "app.js;." `
  --add-data "manifest.webmanifest;." --add-data "sw.js;." --add-data "icon.svg;." `
  --add-data "icon.ico;." --add-data "icon-192.png;." --add-data "icon-512.png;." `
  --add-data "icon-maskable-512.png;." --add-data "vendor;vendor" `
  --collect-all webview desktop.py
& "$env:LOCALAPPDATA\Programs\Inno Setup 6\ISCC.exe" installer.iss
```

The installer is written to `installer-output\Docify-Setup.exe`.

## What it can do

- Open PDFs from the file picker or by dragging them onto the window.
- First-run 8-second full-screen animated story introducing Edit PDF, Image → PDF and PDF → Image, with sliding captions and a **Start Your Work** button at the end. It is shown once per browser; Escape can skip it.
- Reader-first workspace with a dedicated **Edit PDF** button that reveals the editing tools when you need them.
- Read and select text, with page thumbnails and document outline.
- **Edit PDF text** visually: detected text is highlighted, then click a line to change it, choose a font/size/color and apply it.
- **Content-aware fill** for text removal and general clean-up: it masks the text as a complete block and reconstructs from the local 2 px edge band. Clicking directly on text also removes it.
- Text **opacity**, **stroke color** and **stroke width** controls.
- Full annotation color picker for drawing and shapes, including white, black and any custom color.
- Shape tool with **rectangle, circle, triangle and star**, plus optional fill color and fill opacity.
- A **font browser** with installed-font access on supported Chromium browsers (Chrome/Edge), plus built-in fallbacks.
- Six appearance choices (Light, Dark, System, Midnight, Aurora, Sand) and six accent colors.
- Navigate, zoom, fit-to-width and rotate pages.
- Search the whole document with page-level results.
- Highlight text/areas, draw freehand, add text notes and draw rectangle shapes.
- Erase annotations.
- **Image → PDF**: add PNG, JPG, WEBP or GIF images and turn them into a PDF.
- **PDF → Image**: export pages as PNG or JPEG, with page ranges, resolution options and automatic ZIP packaging.
- **Analyze Text**: choose a PDF, JPG, JPEG or PNG from the toolbar. Digital PDFs use their text layer first; scanned pages and images use the bundled Tesseract OCR engine with the best English model. A sliding side panel shows all detected text with copy and `.txt` save actions.
- Insert blank pages, delete pages, rotate pages and drag thumbnails to reorder them.
- Undo and redo edits.
- Export a flattened, annotated copy of the PDF, or print it.
- Switch between **Light**, **Dark** and **System** appearance, with an optional reduced-transparency mode.
- Install as an app from a Chromium browser (the local server enables the offline service worker).

## Shortcuts

| Action | Shortcut |
| --- | --- |
| Open PDF | `Ctrl/Cmd + O` |
| Save a copy | `Ctrl/Cmd + S` |
| Print | `Ctrl/Cmd + P` |
| Undo / Redo | `Ctrl/Cmd + Z` / `Ctrl/Cmd + Shift + Z` |
| Open / close edit mode | `Ctrl/Cmd + E` |
| Zoom in / out | `Ctrl/Cmd + +` / `Ctrl/Cmd + -` |
| Select tool | `V` |
| Edit PDF text | `X` |
| Highlight | `H` |
| Draw | `P` |
| Text | `T` |
| Shape | `R` |
| Content-aware fill | `C` |
| Eraser | `E` |
| Previous / next page | `←` / `→` |

## Privacy

Docify has no backend, no analytics and no network requests for your documents. PDF parsing, annotation and export all happen in your browser. The bundled PDF engine is stored locally in `vendor/`.

## Notes and limits

- Edits are written into a new, flattened PDF copy on export. The original file is never modified.
- Text editing is visual: Docify covers the original text and places your replacement on top. It does not rewrite the original PDF content stream, so the underlying text layer may still contain the old text when selected.
- Content-aware fill is a local 2 px edge-driven reconstruction algorithm, not a trained generative model. It works best on text over plain, gradient or moderately textured backgrounds; very detailed photographic backgrounds may need manual touch-up.
- Annotation colors and theme/accent choices are saved in the browser; document edits are not persisted after closing the app.
- Password-protected PDFs are not supported yet.
- Installed-font enumeration uses the Local Font Access API and requires Chrome/Edge plus your permission. Other browsers show the built-in fallback fonts.
- Text annotations are embedded with standard PDF fonts, so they currently support Latin characters. Selected installed fonts are embedded on export when available; other scripts display in the app but may be skipped on export.
- Form filling, digital signatures and OCR are not included in this version.
- Very large documents are rendered lazily, but export time grows with page count.

## License

Docify is released under the MIT License. See [LICENSE](LICENSE).

## Project files

```
Docify/
├─ index.html              App layout and dialogs
├─ styles.css              Glass design system, light/dark themes
├─ app.js                  PDF viewer, annotations, history, export
├─ manifest.webmanifest    Installable-app metadata
├─ sw.js                   Offline app-shell cache
├─ icon.svg                Scalable app icon
├─ icon.ico                Windows application icon
├─ icon-192.png            PWA icon
├─ icon-512.png            PWA icon
├─ icon-maskable-512.png   Maskable PWA icon
├─ desktop.py              Native desktop launcher and save-file bridge
├─ installer.iss           Inno Setup installer definition
├─ start-docify.cmd        Browser development launcher
└─ vendor/
   ├─ pdf.min.js           PDF.js viewer engine
   ├─ pdf.worker.min.js    PDF.js worker
   ├─ pdf-lib.min.js       PDF creation and editing
   ├─ fontkit.umd.min.js   Custom/installed-font embedding
   ├─ jszip.min.js         ZIP packaging for PDF → Image
   ├─ tesseract/           OCR engine and English LSTM core
   └─ tessdata/            Best English OCR language model
```
