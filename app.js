/* ============================================================
   Docify · PDF Studio
   All processing happens locally in the browser.
   ============================================================ */

(() => {
  "use strict";

  const pdfjsLib = window.pdfjsLib;
  const PDFLib = window.PDFLib;

  if (!pdfjsLib || !PDFLib) {
    document.body.innerHTML =
      '<div style="padding:40px;font-family:system-ui;color:#fff;background:#111">Docify could not load its PDF engine. Please reinstall the app files.</div>';
    return;
  }

  pdfjsLib.GlobalWorkerOptions.workerSrc = new URL("vendor/pdf.worker.min.js", document.baseURI).href;

  const { PDFDocument, StandardFonts, rgb, degrees } = PDFLib;

  const $ = (id) => document.getElementById(id);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  const dom = {
    appWindow: $("appWindow"),
    docChip: $("docChip"),
    docTitle: $("docTitle"),
    docDirtyDot: $("docDirtyDot"),
    installBtn: $("installBtn"),
    windowCloseBtn: $("windowCloseBtn"),
    windowMinimizeBtn: $("windowMinimizeBtn"),
    windowMaximizeBtn: $("windowMaximizeBtn"),
    themeToggle: $("themeToggle"),
    settingsBtn: $("settingsBtn"),
    sidebar: $("sidebar"),
    sidebarCloseBtn: $("sidebarCloseBtn"),
    sidebarOpenBtn: $("sidebarOpenBtn"),
    sidebarScroll: $("sidebarScroll"),
    thumbnailsPane: $("thumbnailsPane"),
    outlinePane: $("outlinePane"),
    fileMetaName: $("fileMetaName"),
    fileMetaDetail: $("fileMetaDetail"),
    openBtn: $("openBtn"),
    saveBtn: $("saveBtn"),
    printBtn: $("printBtn"),
    convertBtn: $("convertBtn"),
    editModeBtn: $("editModeBtn"),
    prevPageBtn: $("prevPageBtn"),
    pageInput: $("pageInput"),
    pageCount: $("pageCount"),
    nextPageBtn: $("nextPageBtn"),
    zoomOutBtn: $("zoomOutBtn"),
    zoomValue: $("zoomValue"),
    zoomInBtn: $("zoomInBtn"),
    fitWidthBtn: $("fitWidthBtn"),
    searchToggleBtn: $("searchToggleBtn"),
    rotatePageBtn: $("rotatePageBtn"),
    searchPanel: $("searchPanel"),
    searchInput: $("searchInput"),
    searchCloseBtn: $("searchCloseBtn"),
    searchCount: $("searchCount"),
    searchPrevBtn: $("searchPrevBtn"),
    searchNextBtn: $("searchNextBtn"),
    searchResults: $("searchResults"),
    toolGroup: $("toolGroup"),
    swatches: $("swatches"),
    strokeControl: $("strokeControl"),
    strokeRange: $("strokeRange"),
    strokeValue: $("strokeValue"),
    customColorInput: $("customColorInput"),
    shapeOptions: $("shapeOptions"),
    shapeFillToggle: $("shapeFillToggle"),
    shapeFillColor: $("shapeFillColor"),
    shapeFillOpacity: $("shapeFillOpacity"),
    shapeFillOpacityValue: $("shapeFillOpacityValue"),
    fillOpacityControl: $("fillOpacityControl"),
    undoBtn: $("undoBtn"),
    redoBtn: $("redoBtn"),
    addPageBtn: $("addPageBtn"),
    deletePageBtn: $("deletePageBtn"),
    viewer: $("viewer"),
    emptyState: $("emptyState"),
    emptyOpenBtn: $("emptyOpenBtn"),
    pages: $("pages"),
    backToTopBtn: $("backToTopBtn"),
    statusDot: $("statusDot"),
    statusText: $("statusText"),
    fileSizeLabel: $("fileSizeLabel"),
    unsavedBadge: $("unsavedBadge"),
    renderStatus: $("renderStatus"),
    fileInput: $("fileInput"),
    dropOverlay: $("dropOverlay"),
    textDialog: $("textDialog"),
    textForm: $("textForm"),
    textInput: $("textInput"),
    textSizeInput: $("textSizeInput"),
    textColorInput: $("textColorInput"),
    textFontBtn: $("textFontBtn"),
    textFontLabel: $("textFontLabel"),
    textStrokeColor: $("textStrokeColor"),
    textOpacity: $("textOpacity"),
    textOpacityValue: $("textOpacityValue"),
    textStrokeWidth: $("textStrokeWidth"),
    textCancelBtn: $("textCancelBtn"),
    textCancelBtn2: $("textCancelBtn2"),
    editTextDialog: $("editTextDialog"),
    editTextForm: $("editTextForm"),
    editOriginalText: $("editOriginalText"),
    editTextInput: $("editTextInput"),
    editFontBtn: $("editFontBtn"),
    editFontLabel: $("editFontLabel"),
    editFontSize: $("editFontSize"),
    editTextColor: $("editTextColor"),
    editStrokeColor: $("editStrokeColor"),
    editOpacity: $("editOpacity"),
    editOpacityValue: $("editOpacityValue"),
    editStrokeWidth: $("editStrokeWidth"),
    editBackgroundMode: $("editBackgroundMode"),
    editBackgroundColorField: $("editBackgroundColorField"),
    editBackgroundColor: $("editBackgroundColor"),
    contentAwareHint: $("contentAwareHint"),
    editTextCancelBtn: $("editTextCancelBtn"),
    editTextCancelBtn2: $("editTextCancelBtn2"),
    editApplyBtn: $("editApplyBtn"),
    fontDialog: $("fontDialog"),
    fontSearch: $("fontSearch"),
    fontLoadBtn: $("fontLoadBtn"),
    fontList: $("fontList"),
    fontListCount: $("fontListCount"),
    fontPermissionNote: $("fontPermissionNote"),
    fontCloseBtn: $("fontCloseBtn"),
    fontCancelBtn: $("fontCancelBtn"),
    convertDialog: $("convertDialog"),
    convertCloseBtn: $("convertCloseBtn"),
    imageToPdfPane: $("imageToPdfPane"),
    pdfToImagePane: $("pdfToImagePane"),
    imageDropZone: $("imageDropZone"),
    imageInput: $("imageInput"),
    chooseImagesBtn: $("chooseImagesBtn"),
    imageFileList: $("imageFileList"),
    imagePageSize: $("imagePageSize"),
    imageMargin: $("imageMargin"),
    convertImagesBtn: $("convertImagesBtn"),
    imageConvertHint: $("imageConvertHint"),
    pdfToImageUnavailable: $("pdfToImageUnavailable"),
    pdfToImageControls: $("pdfToImageControls"),
    pdfImageFormat: $("pdfImageFormat"),
    pdfImageScale: $("pdfImageScale"),
    pdfImageRange: $("pdfImageRange"),
    pdfImageSummary: $("pdfImageSummary"),
    pdfImageStatus: $("pdfImageStatus"),
    exportImagesBtn: $("exportImagesBtn"),
    exportCurrentImageBtn: $("exportCurrentImageBtn"),
    trueTextPane: $("trueTextPane"),
    trueTextDropZone: $("trueTextDropZone"),
    trueTextInput: $("trueTextInput"),
    chooseTrueTextBtn: $("chooseTrueTextBtn"),
    trueTextFileInfo: $("trueTextFileInfo"),
    trueTextFileName: $("trueTextFileName"),
    trueTextFileMeta: $("trueTextFileMeta"),
    clearTrueTextBtn: $("clearTrueTextBtn"),
    trueTextMode: $("trueTextMode"),
    trueTextQuality: $("trueTextQuality"),
    trueTextStatus: $("trueTextStatus"),
    extractTrueTextBtn: $("extractTrueTextBtn"),
    trueTextChars: $("trueTextChars"),
    copyTrueTextBtn: $("copyTrueTextBtn"),
    trueTextOutput: $("trueTextOutput"),
    trueTextProgress: $("trueTextProgress"),
    saveTrueTextBtn: $("saveTrueTextBtn"),
    settingsDialog: $("settingsDialog"),
    themeCards: $("themeCards"),
    accentSwatches: $("accentSwatches"),
    reduceTransparency: $("reduceTransparency"),
    confirmDialog: $("confirmDialog"),
    confirmTitle: $("confirmTitle"),
    confirmMessage: $("confirmMessage"),
    confirmOkBtn: $("confirmOkBtn"),
    onboarding: $("onboarding"),
    onboardingStart: $("onboardingStart"),
    toastStack: $("toastStack"),
  };

  const themeMedia = window.matchMedia("(prefers-color-scheme: dark)");
  const BUILTIN_FONTS = [
    { family: "Helvetica", fullName: "Helvetica", postscriptName: null, style: "Regular", builtin: true },
    { family: "Arial", fullName: "Arial", postscriptName: null, style: "Regular", builtin: true },
    { family: "Times New Roman", fullName: "Times New Roman", postscriptName: null, style: "Regular", builtin: true },
    { family: "Georgia", fullName: "Georgia", postscriptName: null, style: "Regular", builtin: true },
    { family: "Courier New", fullName: "Courier New", postscriptName: null, style: "Regular", builtin: true },
    { family: "Segoe UI", fullName: "Segoe UI", postscriptName: null, style: "Regular", builtin: true },
    { family: "Verdana", fullName: "Verdana", postscriptName: null, style: "Regular", builtin: true },
    { family: "Trebuchet MS", fullName: "Trebuchet MS", postscriptName: null, style: "Regular", builtin: true },
    { family: "Tahoma", fullName: "Tahoma", postscriptName: null, style: "Regular", builtin: true },
    { family: "Comic Sans MS", fullName: "Comic Sans MS", postscriptName: null, style: "Regular", builtin: true },
    { family: "Impact", fullName: "Impact", postscriptName: null, style: "Regular", builtin: true },
  ];

  const fontSelections = {
    text: { ...BUILTIN_FONTS[0] },
    editText: { ...BUILTIN_FONTS[0] },
  };

  const state = {
    pdfDoc: null,
    pdfBytes: null,
    fileName: "",
    fileSize: 0,
    pageItems: [],
    annotations: {},
    currentPage: 1,
    scale: 1.15,
    fitMode: "width",
    tool: "select",
    colors: {
      highlight: "#FFD60A",
      pen: "#FF453A",
      text: "#0A84FF",
      shape: "#0A84FF",
    },
    strokeWidth: 3,
    fontSize: 16,
    shapeKind: "rect",
    shapeFill: false,
    shapeFillColor: "#0A84FF",
    shapeFillOpacity: 0.3,
    history: [],
    future: [],
    dirty: false,
    theme: localStorage.getItem("docify-theme") || "system",
    search: {
      query: "",
      results: [],
      index: -1,
    },
    itemCounter: 0,
    generation: 0,
    busy: false,
    editMode: false,
    accent: localStorage.getItem("docify-accent") || "blue",
  };

  const runtime = new Map();
  const textCache = new Map();
  const patchImageCache = new Map();

  let pageObserver = null;
  let thumbObserver = null;
  let interaction = null;
  let activeTextTarget = null;
  let searchToken = 0;
  let searchTimer = null;
  let scrollRaf = 0;
  let resizeTimer = null;
  let exportWarnings = [];
  let activeTextEditTarget = null;
  let pendingImages = [];
  let imageIdCounter = 0;
  let convertBusy = false;
  let deferredInstallPrompt = null;
  let trueTextFile = null;
  let trueTextBusy = false;
  let ocrWorkerPromise = null;
  let installedFontData = [];
  let localFontsLoaded = false;
  let localFontsLoading = false;
  let fontPickerTarget = null;
  let tourTimers = [];

  /* ------------------------------------------------------------
     Small utilities
     ------------------------------------------------------------ */

  function formatBytes(bytes) {
    if (!bytes) return "0 KB";
    const units = ["B", "KB", "MB", "GB"];
    const index = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
    const value = bytes / 1024 ** index;
    return `${value.toFixed(index === 0 ? 0 : value >= 10 ? 1 : 2)} ${units[index]}`;
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function baseFileName(name) {
    return name.replace(/\.pdf$/i, "") || "document";
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function effectiveRotation(item) {
    return (((Number(item.baseRotation) || 0) + (Number(item.rotation) || 0)) % 360 + 360) % 360;
  }

  function pageSizeAtScale(item, scale = state.scale) {
    const rotated = effectiveRotation(item) % 180 !== 0;
    return {
      width: (rotated ? item.rawHeight : item.rawWidth) * scale,
      height: (rotated ? item.rawWidth : item.rawHeight) * scale,
    };
  }

  function contentToScreen(item, nx, ny, scale = state.scale) {
    const width = item.rawWidth;
    const height = item.rawHeight;
    const u = clamp(nx, 0, 1) * width;
    const v = clamp(ny, 0, 1) * height;
    const rotation = effectiveRotation(item);

    switch (rotation) {
      case 90:
        return { x: (height - v) * scale, y: u * scale };
      case 180:
        return { x: (width - u) * scale, y: (height - v) * scale };
      case 270:
        return { x: v * scale, y: (width - u) * scale };
      default:
        return { x: u * scale, y: v * scale };
    }
  }

  function screenToContent(item, x, y) {
    const width = item.rawWidth;
    const height = item.rawHeight;
    const scale = state.scale;
    const rotation = effectiveRotation(item);
    let u;
    let v;

    switch (rotation) {
      case 90:
        u = y / scale;
        v = height - x / scale;
        break;
      case 180:
        u = width - x / scale;
        v = height - y / scale;
        break;
      case 270:
        u = width - y / scale;
        v = x / scale;
        break;
      default:
        u = x / scale;
        v = y / scale;
    }

    return {
      x: clamp(u / width, 0, 1),
      y: clamp(v / height, 0, 1),
    };
  }

  function getPageItem(id) {
    return state.pageItems.find((item) => item.id === id) || null;
  }

  function getCurrentItem() {
    return state.pageItems[state.currentPage - 1] || null;
  }

  function isTypingTarget() {
    const active = document.activeElement;
    if (!active) return false;
    return (
      active.tagName === "INPUT" ||
      active.tagName === "TEXTAREA" ||
      active.tagName === "SELECT" ||
      active.isContentEditable
    );
  }

  function getToolColor() {
    return state.colors[state.tool] || state.colors.highlight;
  }

  function hexToRgb(hex) {
    const clean = String(hex).replace("#", "");
    const expanded = clean.length === 3 ? clean.split("").map((part) => part + part).join("") : clean;
    const value = Number.parseInt(expanded, 16);
    if (!Number.isFinite(value)) return rgb(0.1, 0.1, 0.1);
    return rgb(((value >> 16) & 255) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255);
  }

  function hexToRgba(hex, alpha) {
    const clean = String(hex).replace("#", "");
    const expanded = clean.length === 3 ? clean.split("").map((part) => part + part).join("") : clean;
    const value = Number.parseInt(expanded, 16);
    if (!Number.isFinite(value)) return `rgba(0,0,0,${alpha})`;
    return `rgba(${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}, ${alpha})`;
  }

  function canvasFontFamily(family) {
    const value = String(family || "Helvetica").trim() || "Helvetica";
    if (value === "Times") return '"Times New Roman", Times, serif';
    if (value === "Courier") return '"Courier New", Courier, monospace';
    if (value === "Helvetica") return 'Helvetica, Arial, sans-serif';
    return `"${value.replaceAll('"', "")}", Helvetica, Arial, sans-serif`;
  }

  function standardFontKey(family) {
    const value = String(family || "").toLowerCase();
    if (/times|georgia|garamond|serif|book/.test(value)) return "Times";
    if (/courier|mono|consolas|code/.test(value)) return "Courier";
    return "Helvetica";
  }

  function timestampForFile() {
    return new Date().toISOString().slice(0, 19).replaceAll(":", "-").replace("T", " ");
  }

  /* ------------------------------------------------------------
     Theme + preferences
     ------------------------------------------------------------ */

  function resolveTheme(mode) {
    if (mode === "system") return themeMedia.matches ? "dark" : "light";
    if (mode === "sand") return "light";
    if (mode === "midnight" || mode === "aurora") return "dark";
    return mode === "light" ? "light" : "dark";
  }

  function applyTheme(mode, persist = true) {
    state.theme = mode;
    const resolved = resolveTheme(mode);
    document.documentElement.dataset.theme = resolved;
    document.documentElement.dataset.themeStyle = ["midnight", "aurora", "sand"].includes(mode) ? mode : "";
    document.documentElement.style.colorScheme = resolved;

    const icon = dom.themeToggle.querySelector("use");
    if (icon) icon.setAttribute("href", resolved === "dark" ? "#i-sun" : "#i-moon");
    dom.themeToggle.title = resolved === "dark" ? "Switch to light appearance" : "Switch to dark appearance";

    $$("[data-theme-choice]", dom.themeCards).forEach((card) => {
      const active = card.dataset.themeChoice === mode;
      card.classList.toggle("active", active);
      card.setAttribute("aria-pressed", active ? "true" : "false");
    });

    if (persist) localStorage.setItem("docify-theme", mode);
  }

  function applyAccent(accent, persist = true) {
    state.accent = accent;
    document.documentElement.dataset.accent = accent;
    $$("[data-accent]", dom.accentSwatches).forEach((swatch) => {
      const active = swatch.dataset.accent === accent;
      swatch.classList.toggle("active", active);
      swatch.setAttribute("aria-pressed", active ? "true" : "false");
    });
    if (persist) localStorage.setItem("docify-accent", accent);
  }

  function applyTransparency(value, persist = true) {
    const reduced = value === "reduced";
    document.documentElement.dataset.transparency = reduced ? "reduced" : "full";
    dom.reduceTransparency.checked = reduced;
    if (persist) localStorage.setItem("docify-transparency", reduced ? "reduced" : "full");
  }

  /* ------------------------------------------------------------
     First-run tour
     ------------------------------------------------------------ */

  function showTourScene(index) {
    $$(".intro-scene", dom.onboarding).forEach((scene, sceneIndex) => {
      scene.classList.toggle("active", sceneIndex === index);
    });
  }

  function completeTour() {
    dom.onboarding.classList.add("complete");
    dom.onboardingStart.disabled = false;
  }

  function startTour() {
    if (document.documentElement.dataset.firstRun !== "true") return;
    showTourScene(0);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      tourTimers.push(window.setTimeout(completeTour, 800));
      return;
    }

    [2700, 5400].forEach((delay, index) => {
      tourTimers.push(window.setTimeout(() => showTourScene(index + 1), delay));
    });
    tourTimers.push(window.setTimeout(completeTour, 8000));
  }

  function dismissTour() {
    if (dom.onboarding.hidden || dom.onboarding.classList.contains("closing")) return;
    tourTimers.forEach((timer) => window.clearTimeout(timer));
    tourTimers = [];
    try {
      localStorage.setItem("docify-onboarded", "1");
    } catch {
      /* storage may be unavailable */
    }
    dom.onboarding.classList.add("closing");
    window.setTimeout(() => {
      dom.onboarding.hidden = true;
      dom.onboarding.classList.remove("closing");
      document.documentElement.dataset.firstRun = "false";
      dom.appWindow.inert = false;
    }, 380);
  }

  /* ------------------------------------------------------------
     Desktop window chrome
     ------------------------------------------------------------ */

  function setupDesktopWindowChrome() {
    const titlebar = document.querySelector(".titlebar");
    let dragStart = null;

    const isInteractive = (target) =>
      Boolean(target.closest("button, input, textarea, select, a, [contenteditable='true']"));

    const onDragMove = (event) => {
      if (!dragStart) return;
      const x = dragStart.windowX + (event.screenX - dragStart.mouseX);
      const y = dragStart.windowY + (event.screenY - dragStart.mouseY);
      window.pywebview?._jsApiCallback?.("pywebviewMoveWindow", [x, y], "move");
    };

    const onDragEnd = () => {
      dragStart = null;
      window.removeEventListener("mousemove", onDragMove);
    };

    titlebar.addEventListener("mousedown", (event) => {
      if (event.button !== 0 || isInteractive(event.target)) return;
      if (!window.pywebview?._jsApiCallback) return;
      dragStart = {
        mouseX: event.screenX,
        mouseY: event.screenY,
        windowX: window.screenX,
        windowY: window.screenY,
      };
      event.preventDefault();
      window.addEventListener("mousemove", onDragMove);
      window.addEventListener("mouseup", onDragEnd, { once: true });
    });

    const toggleMaximize = async () => {
      if (window.pywebview?.api?.window_toggle_maximize) {
        await window.pywebview.api.window_toggle_maximize();
        return;
      }
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    };

    titlebar.addEventListener("dblclick", (event) => {
      if (isInteractive(event.target)) return;
      void toggleMaximize();
    });

    dom.windowCloseBtn.addEventListener("click", () => {
      if (window.pywebview?.api?.window_close) {
        void window.pywebview.api.window_close();
        return;
      }
      window.close();
      window.setTimeout(() => {
        if (!window.closed) toast("Use your browser window controls to close Docify.", "info", 3200);
      }, 150);
    });

    dom.windowMinimizeBtn.addEventListener("click", () => {
      if (window.pywebview?.api?.window_minimize) {
        void window.pywebview.api.window_minimize();
        return;
      }
      toast("Minimize is controlled by your browser window.", "info", 2800);
    });

    dom.windowMaximizeBtn.addEventListener("click", () => void toggleMaximize());
  }

  /* ------------------------------------------------------------
     Install prompt (browser/PWA build)
     ------------------------------------------------------------ */

  function setupInstallPrompt() {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
    if (standalone) {
      dom.installBtn.hidden = true;
      return;
    }

    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      deferredInstallPrompt = event;
      dom.installBtn.hidden = false;
    });

    window.addEventListener("appinstalled", () => {
      deferredInstallPrompt = null;
      dom.installBtn.hidden = true;
      toast("Docify installed", "success");
    });

    dom.installBtn.addEventListener("click", async () => {
      if (!deferredInstallPrompt) {
        toast("Use your browser menu and choose “Install Docify”.", "info", 4200);
        return;
      }
      deferredInstallPrompt.prompt();
      const choice = await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      dom.installBtn.hidden = true;
      if (choice.outcome === "accepted") toast("Installing Docify…", "success");
    });
  }

  /* ------------------------------------------------------------
     Toasts / status
     ------------------------------------------------------------ */

  function toast(message, type = "info", duration = 3200) {
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    const dot = document.createElement("span");
    dot.className = "toast-dot";
    const copy = document.createElement("span");
    copy.textContent = message;
    el.append(dot, copy);
    dom.toastStack.append(el);

    requestAnimationFrame(() => el.classList.add("show"));
    window.setTimeout(() => {
      el.classList.remove("show");
      window.setTimeout(() => el.remove(), 250);
    }, duration);
  }

  function setBusy(busy, label = "") {
    state.busy = busy;
    dom.statusDot.classList.toggle("busy", busy);
    if (busy) {
      dom.statusText.textContent = label || "Working…";
    } else {
      dom.statusText.textContent = "Ready";
    }
  }

  /* ------------------------------------------------------------
     UI state
     ------------------------------------------------------------ */

  function updateZoomLabel() {
    dom.zoomValue.textContent = state.pdfDoc ? `${Math.round(state.scale * 100)}%` : "100%";
  }

  function updatePageNav() {
    const total = state.pageItems.length;
    const has = Boolean(state.pdfDoc) && total > 0;
    state.currentPage = has ? clamp(state.currentPage, 1, total) : 1;
    dom.pageInput.value = has ? String(state.currentPage) : "1";
    dom.pageInput.max = String(Math.max(1, total));
    dom.pageCount.textContent = String(total);
    dom.prevPageBtn.disabled = !has || state.currentPage <= 1;
    dom.nextPageBtn.disabled = !has || state.currentPage >= total;
  }

  function updateUndoRedo() {
    dom.undoBtn.disabled = state.history.length === 0;
    dom.redoBtn.disabled = state.future.length === 0;
  }

  function updateDocumentChrome() {
    const hasFile = Boolean(state.fileName);
    dom.docTitle.textContent = state.fileName || "No document open";
    dom.docChip.classList.toggle("has-document", hasFile);
    dom.fileMetaName.textContent = state.fileName || "No PDF open";
    dom.fileMetaDetail.textContent = hasFile
      ? `${state.pageItems.length} page${state.pageItems.length === 1 ? "" : "s"} · ${formatBytes(state.fileSize)}`
      : "Open a document to begin";
    dom.fileSizeLabel.textContent = hasFile ? formatBytes(state.fileSize) : "No file";
    document.title = hasFile ? `${state.fileName} · Docify` : "Docify — PDF Studio";
  }

  function updateControls() {
    const has = Boolean(state.pdfDoc) && state.pageItems.length > 0;
    const multiPage = state.pageItems.length > 1;

    [
      dom.saveBtn,
      dom.printBtn,
      dom.zoomOutBtn,
      dom.zoomInBtn,
      dom.fitWidthBtn,
      dom.searchToggleBtn,
      dom.rotatePageBtn,
      dom.addPageBtn,
      dom.editModeBtn,
    ].forEach((button) => {
      button.disabled = !has;
    });

    dom.deletePageBtn.disabled = !has || !multiPage;
    dom.pageInput.disabled = !has;
    $$(".tool", dom.toolGroup).forEach((button) => {
      button.disabled = !has;
    });
    if (!has) setEditMode(false);

    updatePageNav();
    updateZoomLabel();
    updateUndoRedo();
    updateConvertUi();
  }

  function setEditMode(enabled) {
    const next = Boolean(enabled && state.pdfDoc);
    state.editMode = next;
    dom.appWindow.classList.toggle("edit-mode", next);
    dom.editModeBtn.classList.toggle("is-active", next);
    dom.editModeBtn.querySelector("span").textContent = next ? "Done" : "Edit PDF";
    dom.editModeBtn.title = next ? "Finish editing" : "Open PDF editing tools";
    if (!next) setTool("select");
  }

  function markDirty() {
    state.dirty = true;
    dom.unsavedBadge.hidden = false;
    dom.docDirtyDot.hidden = false;
  }

  function markClean() {
    state.dirty = false;
    dom.unsavedBadge.hidden = true;
    dom.docDirtyDot.hidden = true;
  }

  /* ------------------------------------------------------------
     History
     ------------------------------------------------------------ */

  function snapshot() {
    return {
      pageItems: clone(state.pageItems),
      annotations: clone(state.annotations),
    };
  }

  function pushHistory() {
    state.history.push(snapshot());
    if (state.history.length > 60) state.history.shift();
    state.future = [];
    updateUndoRedo();
  }

  function applySnapshot(snap) {
    state.pageItems = clone(snap.pageItems);
    state.annotations = clone(snap.annotations);
    state.currentPage = clamp(state.currentPage, 1, Math.max(1, state.pageItems.length));
    markDirty();
    void refreshDocumentViews({ scroll: true, rerunSearch: true });
  }

  function undo() {
    if (!state.history.length) return;
    state.future.push(snapshot());
    applySnapshot(state.history.pop());
    updateUndoRedo();
    toast("Undone", "info", 1500);
  }

  function redo() {
    if (!state.future.length) return;
    state.history.push(snapshot());
    applySnapshot(state.future.pop());
    updateUndoRedo();
    toast("Redone", "info", 1500);
  }

  /* ------------------------------------------------------------
     Opening documents
     ------------------------------------------------------------ */

  function openFilePicker() {
    dom.fileInput.value = "";
    dom.fileInput.click();
  }

  function confirmAction({ title, message, confirmLabel = "Discard", danger = true }) {
    dom.confirmTitle.textContent = title;
    dom.confirmMessage.textContent = message;
    dom.confirmOkBtn.textContent = confirmLabel;
    dom.confirmOkBtn.className = `btn ${danger ? "btn-danger" : "btn-primary"}`;
    dom.confirmDialog.returnValue = "cancel";

    return new Promise((resolve) => {
      dom.confirmDialog.addEventListener(
        "close",
        () => resolve(dom.confirmDialog.returnValue === "confirm"),
        { once: true }
      );
      dom.confirmDialog.showModal();
    });
  }

  async function openFile(file) {
    if (!file) return;
    const looksLikePdf = file.type === "application/pdf" || /\.pdf$/i.test(file.name);
    if (!looksLikePdf) {
      toast("Please choose a PDF file.", "error");
      return;
    }

    if (state.dirty) {
      const proceed = await confirmAction({
        title: "Discard changes?",
        message: "You have unsaved changes in the current document. Opening another PDF will replace them.",
        confirmLabel: "Open anyway",
      });
      if (!proceed) return;
    }

    try {
      const buffer = await file.arrayBuffer();
      await loadPdf(buffer, file.name, file.size);
    } catch (error) {
      console.error(error);
      toast(error?.message || "Could not open that PDF.", "error", 5000);
    }
  }

  async function openIncomingDesktopPdf() {
    const params = new URLSearchParams(location.search);
    if (params.get("desktop") !== "1" || params.get("open") !== "1") return;
    const name = params.get("name") || "Opened document.pdf";
    try {
      const response = await fetch("/__open_pdf__");
      if (!response.ok) throw new Error("The PDF could not be read.");
      const buffer = await response.arrayBuffer();
      await loadPdf(buffer, name, buffer.byteLength);
    } catch (error) {
      console.error(error);
      toast(error?.message || "Could not open the selected PDF.", "error", 5000);
    }
  }

  async function loadPdf(buffer, fileName, fileSize) {
    setBusy(true, "Opening PDF…");
    try {
      const source = buffer.slice(0);
      const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(source.slice(0)) });
      loadingTask.onProgress = ({ loaded, total }) => {
        if (total) {
          setBusy(true, `Opening PDF… ${Math.round((loaded / total) * 100)}%`);
        }
      };

      const pdf = await loadingTask.promise;
      const items = [];
      let counter = state.itemCounter;

      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
        const page = await pdf.getPage(pageNumber);
        const view = page.view;
        items.push({
          id: `page-${counter++}`,
          sourcePage: pageNumber,
          baseRotation: (page.rotate || 0) % 360,
          rotation: 0,
          rawWidth: view[2] - view[0],
          rawHeight: view[3] - view[1],
          viewBox: [view[0], view[1], view[2], view[3]],
        });
      }

      if (state.pdfDoc) {
        try {
          await state.pdfDoc.destroy();
        } catch {
          /* ignore */
        }
      }

      state.pdfDoc = pdf;
      state.pdfBytes = source;
      state.fileName = fileName;
      state.fileSize = fileSize;
      state.pageItems = items;
      state.annotations = {};
      state.currentPage = 1;
      state.itemCounter = counter;
      state.history = [];
      state.future = [];
      state.search = { query: "", results: [], index: -1 };
      textCache.clear();
      dom.searchInput.value = "";
      dom.searchResults.innerHTML = "";
      dom.searchCount.textContent = "Type to search";
      dom.searchPrevBtn.disabled = true;
      dom.searchNextBtn.disabled = true;
      closeSearch();

      dom.emptyState.hidden = true;
      dom.pages.hidden = false;
      markClean();
      setEditMode(false);
      updateDocumentChrome();
      updateControls();

      fitWidth(false);
      await rebuildPages();
      rebuildThumbnails();
      void loadOutline();
      goToPage(1, false);
      toast(`${fileName} opened`, "success");
    } catch (error) {
      console.error(error);
      if (error?.name === "PasswordException") {
        toast("Password-protected PDFs aren’t supported yet.", "error", 5000);
      } else {
        toast(error?.message || "Could not open that PDF.", "error", 5000);
      }
    } finally {
      setBusy(false);
    }
  }

  /* ------------------------------------------------------------
     Page sizing / zoom
     ------------------------------------------------------------ */

  function fitWidth(rebuild = true) {
    if (!state.pageItems.length) return;
    const item = getCurrentItem() || state.pageItems[0];
    const size = pageSizeAtScale(item, 1);
    const horizontalPadding = window.innerWidth <= 720 ? 34 : 76;
    const available = Math.max(180, dom.viewer.clientWidth - horizontalPadding);
    state.scale = clamp(available / size.width, 0.25, 4);
    state.fitMode = "width";
    updateZoomLabel();
    if (rebuild) void rebuildPagesAndKeepPage();
  }

  function setScale(nextScale) {
    if (!state.pageItems.length) return;
    state.scale = clamp(nextScale, 0.25, 4);
    state.fitMode = "custom";
    updateZoomLabel();
    void rebuildPagesAndKeepPage();
  }

  async function rebuildPagesAndKeepPage() {
    const page = state.currentPage;
    await rebuildPages();
    goToPage(page, false);
  }

  function goToPage(pageNumber, smooth = true) {
    const total = state.pageItems.length;
    if (!total) return;
    const next = clamp(Number(pageNumber) || 1, 1, total);
    state.currentPage = next;
    updatePageNav();
    updateActiveThumb();

    const shell = dom.pages.children[next - 1];
    if (shell) {
      dom.viewer.scrollTo({
        top: Math.max(0, shell.offsetTop - 16),
        behavior: smooth ? "smooth" : "auto",
      });
    }
  }

  function updateActiveThumb() {
    const thumbs = $$(".thumb", dom.thumbnailsPane);
    thumbs.forEach((thumb, index) => {
      const active = index + 1 === state.currentPage;
      thumb.classList.toggle("active", active);
      if (active) thumb.setAttribute("aria-current", "page");
      else thumb.removeAttribute("aria-current");
    });

    const active = thumbs[state.currentPage - 1];
    if (active) active.scrollIntoView({ block: "nearest" });
  }

  function onViewerScroll() {
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(() => {
      scrollRaf = 0;
      if (!state.pageItems.length) return;
      const viewerTop = dom.viewer.getBoundingClientRect().top;
      let bestIndex = state.currentPage;
      let bestDistance = Number.POSITIVE_INFINITY;

      Array.from(dom.pages.children).forEach((shell, index) => {
        const rect = shell.getBoundingClientRect();
        if (rect.bottom < viewerTop || rect.top > viewerTop + dom.viewer.clientHeight) return;
        const distance = Math.abs(rect.top - viewerTop - 20);
        if (distance < bestDistance) {
          bestDistance = distance;
          bestIndex = index + 1;
        }
      });

      if (bestIndex !== state.currentPage) {
        state.currentPage = bestIndex;
        updatePageNav();
        updateActiveThumb();
      }

      dom.backToTopBtn.hidden = dom.viewer.scrollTop < 500;
    });
  }

  /* ------------------------------------------------------------
     Page rendering
     ------------------------------------------------------------ */

  function fitCanvas(canvas, width, height, dpr) {
    const pixelWidth = Math.max(1, Math.round(width * dpr));
    const pixelHeight = Math.max(1, Math.round(height * dpr));
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
  }

  async function rebuildPages() {
    state.generation += 1;
    if (pageObserver) {
      pageObserver.disconnect();
      pageObserver = null;
    }
    for (const entry of runtime.values()) {
      if (entry.renderTask) {
        try {
          entry.renderTask.cancel();
        } catch {
          /* ignore */
        }
      }
    }
    runtime.clear();
    dom.pages.innerHTML = "";

    if (!state.pageItems.length) {
      dom.pages.hidden = true;
      dom.emptyState.hidden = false;
      return;
    }

    dom.emptyState.hidden = true;
    dom.pages.hidden = false;
    dom.pages.dataset.tool = state.tool;
    dom.pages.classList.toggle("drawing-tool", state.tool !== "select");

    pageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            void renderPage(entry.target.dataset.pageId);
          }
        });
      },
      { root: dom.viewer, rootMargin: "700px 0px" }
    );

    for (const item of state.pageItems) {
      const size = pageSizeAtScale(item);
      const shell = document.createElement("div");
      shell.className = "page-shell";
      shell.dataset.pageId = item.id;
      shell.style.width = `${size.width}px`;
      shell.style.height = `${size.height}px`;

      const paper = document.createElement("div");
      paper.className = "page-paper";

      const canvas = document.createElement("canvas");
      canvas.className = "pdf-canvas";

      const textLayer = document.createElement("div");
      textLayer.className = "textLayer";

      const annotationCanvas = document.createElement("canvas");
      annotationCanvas.className = "annotation-canvas";

      const loading = document.createElement("div");
      loading.className = "page-loading";

      paper.append(canvas, textLayer, annotationCanvas, loading);
      shell.append(paper);
      dom.pages.append(shell);

      runtime.set(item.id, {
        shell,
        paper,
        canvas,
        textLayer,
        annotationCanvas,
        loading,
        renderedKey: null,
        renderingKey: null,
        renderTask: null,
      });

      attachAnnotationEvents(annotationCanvas, item.id);
      pageObserver.observe(shell);
    }

    updateActiveThumb();
  }

  async function renderPage(pageId) {
    const item = getPageItem(pageId);
    const entry = runtime.get(pageId);
    if (!item || !entry || !entry.shell.isConnected) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const key = `${state.scale.toFixed(4)}|${effectiveRotation(item)}|${dpr}`;
    if (entry.renderedKey === key || entry.renderingKey === key) return;
    entry.renderingKey = key;

    const generation = state.generation;
    const size = pageSizeAtScale(item);
    fitCanvas(entry.canvas, size.width, size.height, dpr);
    const canvasContext = entry.canvas.getContext("2d");
    canvasContext.setTransform(dpr, 0, 0, dpr, 0, 0);
    canvasContext.fillStyle = "#ffffff";
    canvasContext.fillRect(0, 0, size.width, size.height);

    entry.textLayer.innerHTML = "";
    entry.textLayer.style.width = `${size.width}px`;
    entry.textLayer.style.height = `${size.height}px`;
    entry.textLayer.style.setProperty("--scale-factor", state.scale);

    try {
      if (item.sourcePage) {
        const page = await state.pdfDoc.getPage(item.sourcePage);
        if (generation !== state.generation || !entry.shell.isConnected) return;

        const viewport = page.getViewport({ scale: state.scale, rotation: effectiveRotation(item) });
        fitCanvas(entry.canvas, viewport.width, viewport.height, dpr);
        const context = entry.canvas.getContext("2d");
        context.setTransform(dpr, 0, 0, dpr, 0, 0);
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, viewport.width, viewport.height);

        const task = page.render({ canvasContext: context, viewport });
        entry.renderTask = task;
        await task.promise;
        entry.renderTask = null;

        if (generation !== state.generation || !entry.shell.isConnected) return;

        const textContent = await page.getTextContent();
        if (generation !== state.generation || !entry.shell.isConnected) return;

        if (textContent.items.length) {
          await pdfjsLib.renderTextLayer({
            textContent,
            textContentSource: textContent,
            container: entry.textLayer,
            viewport,
            textDivs: [],
          }).promise;
        }
      }

      if (generation !== state.generation || !entry.shell.isConnected) return;

      if (entry.loading) {
        entry.loading.remove();
        entry.loading = null;
      }
      entry.renderedKey = key;
      entry.renderingKey = null;
      drawAnnotationsFor(pageId);
    } catch (error) {
      entry.renderingKey = null;
      if (error?.name !== "RenderingCancelledException") {
        console.warn("Page render failed", error);
      }
    }
  }

  /* ------------------------------------------------------------
     Annotation drawing
     ------------------------------------------------------------ */

  function drawAnnotationsFor(pageId, draft = null) {
    const item = getPageItem(pageId);
    const entry = runtime.get(pageId);
    if (!item || !entry) return;

    const size = pageSizeAtScale(item);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pixelWidth = Math.max(1, Math.round(size.width * dpr));
    const pixelHeight = Math.max(1, Math.round(size.height * dpr));
    if (entry.annotationCanvas.width !== pixelWidth || entry.annotationCanvas.height !== pixelHeight) {
      entry.annotationCanvas.width = pixelWidth;
      entry.annotationCanvas.height = pixelHeight;
    }

    const context = entry.annotationCanvas.getContext("2d");
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    context.clearRect(0, 0, size.width, size.height);

    const annotations = state.annotations[pageId] || [];
    annotations.forEach((annotation) => drawAnnotation(context, item, annotation));
    if (draft) drawAnnotation(context, item, draft);
  }

  function traceShapePath(context, kind, x, y, width, height) {
    context.beginPath();
    if (kind === "circle") {
      context.ellipse(x + width / 2, y + height / 2, width / 2, height / 2, 0, 0, Math.PI * 2);
    } else if (kind === "triangle") {
      context.moveTo(x + width / 2, y);
      context.lineTo(x + width, y + height);
      context.lineTo(x, y + height);
      context.closePath();
    } else if (kind === "star") {
      const centerX = x + width / 2;
      const centerY = y + height / 2;
      const radiusX = width / 2;
      const radiusY = height / 2;
      for (let index = 0; index < 10; index += 1) {
        const angle = -Math.PI / 2 + (index * Math.PI) / 5;
        const factor = index % 2 === 0 ? 1 : 0.42;
        const px = centerX + Math.cos(angle) * radiusX * factor;
        const py = centerY + Math.sin(angle) * radiusY * factor;
        if (index === 0) context.moveTo(px, py);
        else context.lineTo(px, py);
      }
      context.closePath();
    } else {
      context.rect(x, y, width, height);
    }
  }

  function shapeAnnotationToDataUrl(annotation, pageWidth, pageHeight) {
    const rectWidth = Math.max(1, annotation.w * pageWidth);
    const rectHeight = Math.max(1, annotation.h * pageHeight);
    const pixelScale = Math.min(3, 1800 / Math.max(rectWidth, rectHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(4, Math.round(rectWidth * pixelScale));
    canvas.height = Math.max(4, Math.round(rectHeight * pixelScale));
    const context = canvas.getContext("2d");
    const strokeWidth = Math.max(0.5, annotation.width || 1) * pixelScale;
    const padding = Math.min(
      Math.max(1, strokeWidth / 2 + 1),
      Math.min(canvas.width, canvas.height) / 4
    );

    traceShapePath(
      context,
      annotation.shape || "rect",
      padding,
      padding,
      Math.max(1, canvas.width - padding * 2),
      Math.max(1, canvas.height - padding * 2)
    );

    if (annotation.fillColor) {
      context.globalAlpha = clamp(annotation.fillOpacity ?? 1, 0, 1);
      context.fillStyle = annotation.fillColor;
      context.fill();
      context.globalAlpha = 1;
    }

    context.strokeStyle = annotation.color;
    context.lineWidth = strokeWidth;
    context.lineJoin = "round";
    context.lineCap = "round";
    context.stroke();
    return canvas.toDataURL("image/png");
  }

  function drawAnnotation(context, item, annotation) {
    const scale = state.scale;
    context.save();

    if (annotation.type === "highlight") {
      const a = contentToScreen(item, annotation.x, annotation.y);
      const b = contentToScreen(item, annotation.x + annotation.w, annotation.y + annotation.h);
      context.fillStyle = hexToRgba(annotation.color, annotation.opacity ?? 0.32);
      context.fillRect(Math.min(a.x, b.x), Math.min(a.y, b.y), Math.abs(b.x - a.x), Math.abs(b.y - a.y));
    } else if (annotation.type === "shape") {
      const a = contentToScreen(item, annotation.x, annotation.y);
      const b = contentToScreen(item, annotation.x + annotation.w, annotation.y + annotation.h);
      const left = Math.min(a.x, b.x);
      const top = Math.min(a.y, b.y);
      const width = Math.abs(b.x - a.x);
      const height = Math.abs(b.y - a.y);
      traceShapePath(context, annotation.shape || "rect", left, top, width, height);
      if (annotation.fillColor) {
        context.globalAlpha = clamp(annotation.fillOpacity ?? 1, 0, 1);
        context.fillStyle = annotation.fillColor;
        context.fill();
        context.globalAlpha = 1;
      }
      context.strokeStyle = annotation.color;
      context.lineWidth = Math.max(1, annotation.width * scale);
      context.setLineDash(annotation.dashed ? [5, 4] : []);
      context.stroke();
    } else if (annotation.type === "ink") {
      if (annotation.points.length > 1) {
        context.strokeStyle = annotation.color;
        context.lineWidth = Math.max(1, annotation.width * scale);
        context.lineCap = "round";
        context.lineJoin = "round";
        context.beginPath();
        annotation.points.forEach((point, index) => {
          const screen = contentToScreen(item, point.x, point.y);
          if (index === 0) context.moveTo(screen.x, screen.y);
          else context.lineTo(screen.x, screen.y);
        });
        context.stroke();
      }
    } else if (annotation.type === "text") {
      const anchor = contentToScreen(item, annotation.x, annotation.y);
      const fontSize = annotation.fontSize * scale;
      const lineHeight = fontSize * 1.25;
      const opacity = clamp(annotation.opacity ?? 1, 0, 1);
      context.globalAlpha = opacity;
      context.font = `500 ${fontSize}px ${canvasFontFamily(annotation.fontFamily)}`;
      context.textBaseline = "top";
      context.lineJoin = "round";
      annotation.text.split(/\r?\n/).forEach((line, index) => {
        const y = anchor.y + index * lineHeight;
        if (annotation.strokeWidth > 0 && annotation.strokeColor) {
          context.strokeStyle = annotation.strokeColor;
          context.lineWidth = annotation.strokeWidth * scale;
          context.strokeText(line, anchor.x, y);
        }
        context.fillStyle = annotation.color;
        context.fillText(line, anchor.x, y);
      });
    } else if (annotation.type === "textEdit") {
      const a = contentToScreen(item, annotation.x, annotation.y);
      const b = contentToScreen(item, annotation.x + annotation.w, annotation.y + annotation.h);
      const left = Math.min(a.x, b.x);
      const top = Math.min(a.y, b.y);
      const width = Math.abs(b.x - a.x);
      const height = Math.abs(b.y - a.y);
      const fontSize = annotation.fontSize * scale;
      const lineHeight = fontSize * 1.2;

      if (annotation.background === "contentAware" && annotation.fillImage) {
        drawContentImage(context, item, annotation, patchImageCache.get(annotation.fillImage));
      } else {
        context.fillStyle = annotation.background || "#FFFFFF";
        context.fillRect(left - 1, top - 1, width + 2, height + 2);
      }

      context.globalAlpha = clamp(annotation.opacity ?? 1, 0, 1);
      context.font = `400 ${fontSize}px ${canvasFontFamily(annotation.fontFamily)}`;
      context.textBaseline = "alphabetic";
      context.lineJoin = "round";
      annotation.text.split(/\r?\n/).forEach((line, index) => {
        const y = top + fontSize + index * lineHeight;
        if (annotation.strokeWidth > 0 && annotation.strokeColor) {
          context.strokeStyle = annotation.strokeColor;
          context.lineWidth = annotation.strokeWidth * scale;
          context.strokeText(line, left, y);
        }
        context.fillStyle = annotation.color;
        context.fillText(line, left, y);
      });
    } else if (annotation.type === "contentFill") {
      drawContentImage(context, item, annotation, patchImageCache.get(annotation.fillImage));
    }

    context.restore();
  }

  /* ------------------------------------------------------------
     Pointer interactions
     ------------------------------------------------------------ */

  function localPoint(event, canvas) {
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  function attachAnnotationEvents(canvas, pageId) {
    canvas.addEventListener("pointerdown", (event) => handlePointerDown(event, pageId));
    canvas.addEventListener("pointermove", (event) => handlePointerMove(event, pageId));
    canvas.addEventListener("pointerup", (event) => handlePointerUp(event, pageId));
    canvas.addEventListener("pointercancel", () => {
      if (interaction?.pageId === pageId) {
        interaction = null;
        drawAnnotationsFor(pageId);
      }
    });
  }

  function handlePointerDown(event, pageId) {
    if (event.button !== 0 || !state.pdfDoc || state.busy) return;
    const item = getPageItem(pageId);
    if (!item) return;

    const point = localPoint(event, event.currentTarget);
    const content = screenToContent(item, point.x, point.y);

    if (state.tool === "text") {
      openTextDialog(pageId, content);
      return;
    }

    if (state.tool === "eraser") {
      eraseAnnotationAt(pageId, point);
      return;
    }

    if (!["highlight", "pen", "shape", "contentFill"].includes(state.tool)) return;

    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    interaction = {
      pageId,
      pointerId: event.pointerId,
      tool: state.tool,
      start: content,
      current: content,
      startScreen: { x: point.x, y: point.y },
      points: [content],
      color: getToolColor(),
      width: state.strokeWidth / state.scale,
    };
    drawDraft();
  }

  function handlePointerMove(event, pageId) {
    if (!interaction || interaction.pageId !== pageId || interaction.pointerId !== event.pointerId) return;
    const item = getPageItem(pageId);
    if (!item) return;

    const point = localPoint(event, event.currentTarget);
    const content = screenToContent(item, point.x, point.y);
    interaction.current = content;

    if (interaction.tool === "pen") {
      const previous = interaction.points[interaction.points.length - 1];
      const previousScreen = contentToScreen(item, previous.x, previous.y);
      const distance = Math.hypot(point.x - previousScreen.x, point.y - previousScreen.y);
      if (distance >= 1.6) interaction.points.push(content);
    }

    drawDraft();
  }

  function handlePointerUp(event, pageId) {
    if (!interaction || interaction.pageId !== pageId || interaction.pointerId !== event.pointerId) return;

    if (interaction.tool === "contentFill") {
      const { start, current, startScreen } = interaction;
      interaction = null;
      drawAnnotationsFor(pageId);
      let rect = {
        x: Math.min(start.x, current.x),
        y: Math.min(start.y, current.y),
        w: Math.abs(current.x - start.x),
        h: Math.abs(current.y - start.y),
      };
      if (rect.w <= 0.006 || rect.h <= 0.006) {
        rect = findTextRectAtScreen(pageId, startScreen);
        if (!rect) {
          toast("Drag over an area to fill, or click directly on text.", "info", 2600);
          return;
        }
      }
      void applyContentFill(pageId, rect);
      return;
    }

    const draft = draftAnnotation();
    interaction = null;

    if (!draft) {
      drawAnnotationsFor(pageId);
      return;
    }

    pushHistory();
    if (!state.annotations[pageId]) state.annotations[pageId] = [];
    state.annotations[pageId].push(draft);
    markDirty();
    drawAnnotationsFor(pageId);
  }

  function draftAnnotation() {
    if (!interaction) return null;
    const { tool, start, current, points, color, width } = interaction;

    if (tool === "highlight" || tool === "shape" || tool === "contentFill") {
      const x = Math.min(start.x, current.x);
      const y = Math.min(start.y, current.y);
      const w = Math.abs(current.x - start.x);
      const h = Math.abs(current.y - start.y);
      if (w < 0.004 || h < 0.004) return null;
      if (tool === "highlight") return { type: "highlight", x, y, w, h, color, opacity: 0.32 };
      if (tool === "contentFill") {
        return { type: "shape", x, y, w, h, color: "#5B8CFF", width: 1, dashed: true };
      }
      return {
        type: "shape",
        shape: state.shapeKind,
        x,
        y,
        w,
        h,
        color,
        width,
        fillColor: state.shapeFill ? state.shapeFillColor : null,
        fillOpacity: state.shapeFillOpacity,
      };
    }

    if (tool === "pen") {
      if (points.length < 2) return null;
      return { type: "ink", points: points.map((point) => ({ ...point })), color, width };
    }

    return null;
  }

  function drawDraft() {
    if (!interaction) return;
    drawAnnotationsFor(interaction.pageId, draftAnnotation());
  }

  function annotationScreenBounds(item, annotation) {
    if (annotation.type === "highlight" || annotation.type === "shape" || annotation.type === "contentFill") {
      const a = contentToScreen(item, annotation.x, annotation.y);
      const b = contentToScreen(item, annotation.x + annotation.w, annotation.y + annotation.h);
      return { x: Math.min(a.x, b.x), y: Math.min(a.y, b.y), w: Math.abs(b.x - a.x), h: Math.abs(b.y - a.y) };
    }

    if (annotation.type === "text") {
      const anchor = contentToScreen(item, annotation.x, annotation.y);
      const lines = annotation.text.split(/\r?\n/);
      const maxLength = Math.max(...lines.map((line) => line.length), 1);
      const fontSize = annotation.fontSize * state.scale;
      return {
        x: anchor.x,
        y: anchor.y,
        w: Math.max(24, maxLength * fontSize * 0.56),
        h: Math.max(fontSize, lines.length * fontSize * 1.25),
      };
    }

    if (annotation.type === "textEdit") {
      const a = contentToScreen(item, annotation.x, annotation.y);
      const b = contentToScreen(item, annotation.x + annotation.w, annotation.y + annotation.h);
      return {
        x: Math.min(a.x, b.x),
        y: Math.min(a.y, b.y),
        w: Math.abs(b.x - a.x),
        h: Math.abs(b.y - a.y),
      };
    }

    if (annotation.type === "ink" && annotation.points.length) {
      const points = annotation.points.map((point) => contentToScreen(item, point.x, point.y));
      const xs = points.map((point) => point.x);
      const ys = points.map((point) => point.y);
      const pad = Math.max(5, annotation.width * state.scale);
      return {
        x: Math.min(...xs) - pad,
        y: Math.min(...ys) - pad,
        w: Math.max(...xs) - Math.min(...xs) + pad * 2,
        h: Math.max(...ys) - Math.min(...ys) + pad * 2,
      };
    }

    return null;
  }

  function eraseAnnotationAt(pageId, point) {
    const item = getPageItem(pageId);
    const annotations = state.annotations[pageId] || [];
    if (!item || !annotations.length) return;

    for (let index = annotations.length - 1; index >= 0; index -= 1) {
      const bounds = annotationScreenBounds(item, annotations[index]);
      if (!bounds) continue;
      const pad = 5;
      if (
        point.x >= bounds.x - pad &&
        point.x <= bounds.x + bounds.w + pad &&
        point.y >= bounds.y - pad &&
        point.y <= bounds.y + bounds.h + pad
      ) {
        pushHistory();
        annotations.splice(index, 1);
        if (!annotations.length) delete state.annotations[pageId];
        markDirty();
        drawAnnotationsFor(pageId);
        return;
      }
    }
  }

  /* ------------------------------------------------------------
     Text annotations
     ------------------------------------------------------------ */

  function openTextDialog(pageId, point) {
    activeTextTarget = { pageId, x: point.x, y: point.y };
    dom.textInput.value = "";
    dom.textSizeInput.value = String(state.fontSize);
    dom.textColorInput.value = state.colors.text;
    dom.textOpacity.value = "100";
    dom.textOpacityValue.textContent = "100%";
    dom.textStrokeWidth.value = "0";
    dom.textStrokeColor.value = "#111111";
    updateFontLabels();
    dom.textDialog.showModal();
    window.setTimeout(() => dom.textInput.focus(), 60);
  }

  function closeTextDialog() {
    activeTextTarget = null;
    if (dom.textDialog.open) dom.textDialog.close();
  }

  function commitTextAnnotation(event) {
    event.preventDefault();
    if (!activeTextTarget) return;
    const text = dom.textInput.value.trim();
    if (!text) {
      dom.textInput.focus();
      return;
    }

    const item = getPageItem(activeTextTarget.pageId);
    if (!item) {
      closeTextDialog();
      return;
    }

    const fontSize = clamp(Number.parseInt(dom.textSizeInput.value, 10) || 16, 8, 96);
    const color = dom.textColorInput.value.toUpperCase();
    state.colors.text = color;
    state.fontSize = fontSize;

    pushHistory();
    if (!state.annotations[item.id]) state.annotations[item.id] = [];
    state.annotations[item.id].push({
      type: "text",
      x: activeTextTarget.x,
      y: activeTextTarget.y,
      text,
      fontSize,
      fontFamily: fontSelections.text.family,
      fontPostscriptName: fontSelections.text.postscriptName || null,
      color,
      strokeColor: dom.textStrokeColor.value.toUpperCase(),
      strokeWidth: clamp(Number.parseFloat(dom.textStrokeWidth.value) || 0, 0, 16),
      opacity: clamp(Number(dom.textOpacity.value) / 100, 0, 1),
    });

    markDirty();
    drawAnnotationsFor(item.id);
    closeTextDialog();
    updateToolOptions();
  }

  /* ------------------------------------------------------------
     Font browser
     ------------------------------------------------------------ */

  function fontKey(font) {
    return font.postscriptName || `${font.family}::${font.fullName}::${font.style || "Regular"}`;
  }

  function getFontCatalog() {
    const catalog = [...BUILTIN_FONTS];
    const seen = new Set(catalog.map((font) => fontKey(font)));
    for (const font of installedFontData) {
      const entry = {
        family: font.family,
        fullName: font.fullName,
        postscriptName: font.postscriptName,
        style: font.style,
        builtin: false,
      };
      const key = fontKey(entry);
      if (seen.has(key)) continue;
      seen.add(key);
      catalog.push(entry);
    }
    return catalog;
  }

  function updateFontLabels() {
    dom.textFontLabel.textContent = fontSelections.text.fullName;
    dom.editFontLabel.textContent = fontSelections.editText.fullName;
  }

  function openFontPicker(target) {
    fontPickerTarget = target;
    dom.fontSearch.value = "";
    renderFontList();
    dom.fontDialog.showModal();
    if (!localFontsLoaded && !localFontsLoading) void loadInstalledFonts();
  }

  function closeFontPicker() {
    if (dom.fontDialog.open) dom.fontDialog.close();
  }

  async function loadInstalledFonts() {
    if (localFontsLoading) return;
    if (!("queryLocalFonts" in window)) {
      dom.fontPermissionNote.textContent = "Installed fonts aren’t available in this browser.";
      dom.fontLoadBtn.hidden = true;
      return;
    }

    localFontsLoading = true;
    dom.fontLoadBtn.disabled = true;
    dom.fontLoadBtn.textContent = "Loading…";
    dom.fontPermissionNote.textContent = "Waiting for permission…";

    try {
      const fonts = await window.queryLocalFonts();
      installedFontData = fonts;
      localFontsLoaded = true;
      dom.fontPermissionNote.textContent = fonts.length
        ? `${fonts.length} installed font${fonts.length === 1 ? "" : "s"} available.`
        : "The browser returned no installed fonts.";
      dom.fontLoadBtn.textContent = "Refresh fonts";
      renderFontList();
    } catch (error) {
      console.warn("Local font access failed", error);
      dom.fontPermissionNote.textContent =
        error?.name === "NotAllowedError" ? "Font access was not granted." : "Could not read installed fonts.";
      dom.fontLoadBtn.textContent = "Try again";
    } finally {
      localFontsLoading = false;
      dom.fontLoadBtn.disabled = false;
    }
  }

  function renderFontList() {
    const query = dom.fontSearch.value.trim().toLowerCase();
    const catalog = getFontCatalog().filter((font) => {
      if (!query) return true;
      return (
        font.family.toLowerCase().includes(query) ||
        font.fullName.toLowerCase().includes(query) ||
        String(font.style || "").toLowerCase().includes(query)
      );
    });

    dom.fontList.innerHTML = "";
    if (!catalog.length) {
      dom.fontList.innerHTML = '<div class="font-empty">No fonts match that search.</div>';
      dom.fontListCount.textContent = "0 fonts";
      return;
    }

    const fragment = document.createDocumentFragment();
    for (const font of catalog) {
      const key = fontKey(font);
      const button = document.createElement("button");
      button.type = "button";
      button.className = "font-row";
      button.dataset.fontKey = key;

      const preview = document.createElement("span");
      preview.className = "font-row-preview";
      preview.textContent = font.fullName;
      preview.style.fontFamily = `"${String(font.family).replaceAll('"', "")}", sans-serif`;

      const meta = document.createElement("span");
      meta.className = "font-row-meta";
      meta.textContent = font.builtin ? "Built-in" : font.style || font.family;

      const check = document.createElement("span");
      check.className = "font-row-check";
      check.innerHTML = '<svg class="icon"><use href="#i-check"></use></svg>';

      const selected = fontPickerTarget ? fontSelections[fontPickerTarget] : null;
      if (selected && fontKey(selected) === key) button.classList.add("active");

      button.append(preview, meta, check);
      fragment.append(button);
    }

    dom.fontList.append(fragment);
    dom.fontListCount.textContent = `${catalog.length} font${catalog.length === 1 ? "" : "s"}`;
  }

  function chooseFont(key) {
    if (!fontPickerTarget) return;
    const font = getFontCatalog().find((entry) => fontKey(entry) === key);
    if (!font) return;
    fontSelections[fontPickerTarget] = {
      family: font.family,
      fullName: font.fullName,
      postscriptName: font.postscriptName,
      style: font.style,
      builtin: Boolean(font.builtin),
    };
    updateFontLabels();
    closeFontPicker();
  }

  /* ------------------------------------------------------------
     Content-aware fill
     ------------------------------------------------------------ */

  function loadDataUrlImage(dataUrl) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error("Could not load the reconstructed patch."));
      image.src = dataUrl;
    });
  }

  async function cachePatchImage(dataUrl) {
    if (!dataUrl) return null;
    if (patchImageCache.has(dataUrl)) return patchImageCache.get(dataUrl);
    const image = await loadDataUrlImage(dataUrl);
    patchImageCache.set(dataUrl, image);
    return image;
  }

  function drawContentImage(context, item, rect, image) {
    if (!image) return;
    const anchor = contentToScreen(item, rect.x, rect.y);
    const width = rect.w * item.rawWidth * state.scale;
    const height = rect.h * item.rawHeight * state.scale;
    context.save();
    context.translate(anchor.x, anchor.y);
    context.rotate((effectiveRotation(item) * Math.PI) / 180);
    context.drawImage(image, 0, 0, width, height);
    context.restore();
  }

  async function createContentPatch(item, rect, options = {}) {
    if (!state.pdfDoc || !item?.sourcePage) throw new Error("Content-aware fill needs a rendered PDF page.");

    const holeWidthPoints = Math.max(1, rect.w * item.rawWidth);
    const holeHeightPoints = Math.max(1, rect.h * item.rawHeight);
    const maxHolePoints = Math.max(holeWidthPoints, holeHeightPoints);
    let renderScale = clamp(720 / maxHolePoints, 1, 4);

    const page = await state.pdfDoc.getPage(item.sourcePage);
    const baseViewport = page.getViewport({ scale: renderScale, rotation: 0 });
    const largestSide = Math.max(baseViewport.width, baseViewport.height);
    if (largestSide > 5000) {
      renderScale *= 5000 / largestSide;
    }

    const viewport = page.getViewport({ scale: renderScale, rotation: 0 });
    const renderCanvas = document.createElement("canvas");
    renderCanvas.width = Math.max(1, Math.floor(viewport.width));
    renderCanvas.height = Math.max(1, Math.floor(viewport.height));
    const renderContext = renderCanvas.getContext("2d", { willReadFrequently: true });
    renderContext.fillStyle = "#FFFFFF";
    renderContext.fillRect(0, 0, renderCanvas.width, renderCanvas.height);
    await page.render({ canvasContext: renderContext, viewport }).promise;

    const holeX = rect.x * viewport.width;
    const holeY = rect.y * viewport.height;
    const holeW = Math.max(1, rect.w * viewport.width);
    const holeH = Math.max(1, rect.h * viewport.height);
    const padding = Math.max(12, Math.round(Math.max(holeW, holeH) * 0.4));
    const cropX = clamp(Math.floor(holeX - padding), 0, renderCanvas.width - 1);
    const cropY = clamp(Math.floor(holeY - padding), 0, renderCanvas.height - 1);
    const cropRight = clamp(Math.ceil(holeX + holeW + padding), cropX + 1, renderCanvas.width);
    const cropBottom = clamp(Math.ceil(holeY + holeH + padding), cropY + 1, renderCanvas.height);
    const cropWidth = cropRight - cropX;
    const cropHeight = cropBottom - cropY;

    const cropCanvas = document.createElement("canvas");
    cropCanvas.width = cropWidth;
    cropCanvas.height = cropHeight;
    cropCanvas.getContext("2d").drawImage(renderCanvas, cropX, cropY, cropWidth, cropHeight, 0, 0, cropWidth, cropHeight);

    const workScale = Math.min(1, 900 / Math.max(cropWidth, cropHeight));
    const workCanvas = document.createElement("canvas");
    workCanvas.width = Math.max(1, Math.round(cropWidth * workScale));
    workCanvas.height = Math.max(1, Math.round(cropHeight * workScale));
    const workContext = workCanvas.getContext("2d", { willReadFrequently: true });
    workContext.drawImage(cropCanvas, 0, 0, workCanvas.width, workCanvas.height);

    const hole = {
      x: (holeX - cropX) * workScale,
      y: (holeY - cropY) * workScale,
      w: Math.max(1, holeW * workScale),
      h: Math.max(1, holeH * workScale),
    };

    const imageData = workContext.getImageData(0, 0, workCanvas.width, workCanvas.height);
    inpaintImageData(imageData, hole, options);
    workContext.putImageData(imageData, 0, 0);

    const patchX = clamp(Math.floor(hole.x), 0, workCanvas.width - 1);
    const patchY = clamp(Math.floor(hole.y), 0, workCanvas.height - 1);
    const patchW = clamp(Math.ceil(hole.w), 1, workCanvas.width - patchX);
    const patchH = clamp(Math.ceil(hole.h), 1, workCanvas.height - patchY);

    const patchCanvas = document.createElement("canvas");
    patchCanvas.width = Math.max(1, Math.round(patchW));
    patchCanvas.height = Math.max(1, Math.round(patchH));
    patchCanvas
      .getContext("2d")
      .drawImage(workCanvas, patchX, patchY, patchW, patchH, 0, 0, patchCanvas.width, patchCanvas.height);

    return patchCanvas.toDataURL("image/png");
  }

  function otsuThreshold(histogram, total) {
    let sum = 0;
    for (let index = 0; index < histogram.length; index += 1) sum += index * histogram[index];
    let sumBackground = 0;
    let weightBackground = 0;
    let best = 0;
    let threshold = 0;

    for (let index = 0; index < histogram.length; index += 1) {
      weightBackground += histogram[index];
      if (!weightBackground) continue;
      const weightForeground = total - weightBackground;
      if (!weightForeground) break;
      sumBackground += index * histogram[index];
      const meanBackground = sumBackground / weightBackground;
      const meanForeground = (sum - sumBackground) / weightForeground;
      const between = weightBackground * weightForeground * (meanBackground - meanForeground) ** 2;
      if (between > best) {
        best = between;
        threshold = index;
      }
    }

    return threshold;
  }

  function dilateMask(mask, width, height, radius) {
    const output = new Uint8Array(mask.length);
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        if (!mask[y * width + x]) continue;
        const minY = Math.max(0, y - radius);
        const maxY = Math.min(height - 1, y + radius);
        const minX = Math.max(0, x - radius);
        const maxX = Math.min(width - 1, x + radius);
        for (let sy = minY; sy <= maxY; sy += 1) {
          for (let sx = minX; sx <= maxX; sx += 1) output[sy * width + sx] = 1;
        }
      }
    }
    return output;
  }

  function fillMaskHoles(mask, width, height, x0, y0, x1, y1) {
    const visited = new Uint8Array(mask.length);
    const stack = [];
    for (let x = x0; x < x1; x += 1) {
      if (!mask[y0 * width + x]) stack.push(y0 * width + x);
      if (!mask[(y1 - 1) * width + x]) stack.push((y1 - 1) * width + x);
    }
    for (let y = y0; y < y1; y += 1) {
      if (!mask[y * width + x0]) stack.push(y * width + x0);
      if (!mask[y * width + x1 - 1]) stack.push(y * width + x1 - 1);
    }

    while (stack.length) {
      const pixel = stack.pop();
      if (visited[pixel] || mask[pixel]) continue;
      visited[pixel] = 1;
      const x = pixel % width;
      const y = Math.floor(pixel / width);
      if (x > x0) stack.push(pixel - 1);
      if (x < x1 - 1) stack.push(pixel + 1);
      if (y > y0) stack.push(pixel - width);
      if (y < y1 - 1) stack.push(pixel + width);
    }

    for (let y = y0; y < y1; y += 1) {
      for (let x = x0; x < x1; x += 1) {
        const pixel = y * width + x;
        if (!mask[pixel] && !visited[pixel]) mask[pixel] = 1;
      }
    }
  }

  function buildInpaintMask(data, width, height, hole, options = {}) {
    const x0 = clamp(Math.floor(hole.x), 1, width - 2);
    const y0 = clamp(Math.floor(hole.y), 1, height - 2);
    const x1 = clamp(Math.ceil(hole.x + hole.w), x0 + 1, width - 1);
    const y1 = clamp(Math.ceil(hole.y + hole.h), y0 + 1, height - 1);
    const pixelCount = width * height;
    const rectangleMask = new Uint8Array(pixelCount);
    for (let y = y0; y < y1; y += 1) {
      for (let x = x0; x < x1; x += 1) rectangleMask[y * width + x] = 1;
    }

    // Text is removed as a complete block so no glyph fragments survive.
    if (options.textMode) return rectangleMask;

    const estimate = new Float32Array(pixelCount * 3);
    let averageR = 0;
    let averageG = 0;
    let averageB = 0;
    let averageCount = 0;
    for (let y = Math.max(0, y0 - 3); y < Math.min(height, y1 + 3); y += 1) {
      for (let x = Math.max(0, x0 - 3); x < Math.min(width, x1 + 3); x += 1) {
        if (rectangleMask[y * width + x]) continue;
        const offset = (y * width + x) * 4;
        averageR += data[offset];
        averageG += data[offset + 1];
        averageB += data[offset + 2];
        averageCount += 1;
      }
    }
    if (averageCount) {
      averageR /= averageCount;
      averageG /= averageCount;
      averageB /= averageCount;
    } else {
      averageR = averageG = averageB = 255;
    }

    for (let y = y0; y < y1; y += 1) {
      for (let x = x0; x < x1; x += 1) {
        const index = (y * width + x) * 3;
        estimate[index] = averageR;
        estimate[index + 1] = averageG;
        estimate[index + 2] = averageB;
      }
    }

    for (let pass = 0; pass < 65; pass += 1) {
      for (let y = y0; y < y1; y += 1) {
        for (let x = x0; x < x1; x += 1) {
          const index = (y * width + x) * 3;
          const left = x > 0 ? index - 3 : index;
          const right = x < width - 1 ? index + 3 : index;
          const up = y > 0 ? index - width * 3 : index;
          const down = y < height - 1 ? index + width * 3 : index;
          estimate[index] = (estimate[left] + estimate[right] + estimate[up] + estimate[down]) * 0.25;
          estimate[index + 1] = (estimate[left + 1] + estimate[right + 1] + estimate[up + 1] + estimate[down + 1]) * 0.25;
          estimate[index + 2] = (estimate[left + 2] + estimate[right + 2] + estimate[up + 2] + estimate[down + 2]) * 0.25;
        }
      }
    }

    const histogram = new Array(256).fill(0);
    const distances = new Map();
    let total = 0;
    let maxDistance = 0;
    for (let y = y0; y < y1; y += 1) {
      for (let x = x0; x < x1; x += 1) {
        const pixel = y * width + x;
        const offset = pixel * 4;
        const est = pixel * 3;
        const dr = data[offset] - estimate[est];
        const dg = data[offset + 1] - estimate[est + 1];
        const db = data[offset + 2] - estimate[est + 2];
        const distance = Math.sqrt(dr * dr + dg * dg + db * db);
        distances.set(pixel, distance);
        histogram[Math.min(255, Math.round(distance))] += 1;
        maxDistance = Math.max(maxDistance, distance);
        total += 1;
      }
    }

    if (!total || maxDistance < 8) return rectangleMask;
    const threshold = Math.max(24, otsuThreshold(histogram, total));
    const smartMask = new Uint8Array(pixelCount);
    for (const [pixel, distance] of distances) {
      if (distance > threshold) smartMask[pixel] = 1;
    }
    fillMaskHoles(smartMask, width, height, x0, y0, x1, y1);

    let foreground = 0;
    for (let y = y0; y < y1; y += 1) {
      for (let x = x0; x < x1; x += 1) {
        if (smartMask[y * width + x]) foreground += 1;
      }
    }

    const fraction = foreground / total;
    if (fraction < 0.003 || fraction > 0.82) return rectangleMask;
    return dilateMask(smartMask, width, height, fraction < 0.28 ? 2 : 1);
  }

  function blendMaskEdges(data, width, height, mask, maxDistance = 5, strength = 0.6) {
    const pixelCount = width * height;
    const distance = new Uint8Array(pixelCount);
    const sourcePixel = new Int32Array(pixelCount);
    const queue = new Int32Array(pixelCount);
    let head = 0;
    let tail = 0;

    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        const pixel = y * width + x;
        if (!mask[pixel]) continue;
        let source = -1;
        if (x > 0 && !mask[pixel - 1]) source = pixel - 1;
        else if (x < width - 1 && !mask[pixel + 1]) source = pixel + 1;
        else if (y > 0 && !mask[pixel - width]) source = pixel - width;
        else if (y < height - 1 && !mask[pixel + width]) source = pixel + width;
        if (source !== -1) {
          distance[pixel] = 1;
          sourcePixel[pixel] = source;
          queue[tail++] = pixel;
        }
      }
    }

    while (head < tail) {
      const pixel = queue[head++];
      const currentDistance = distance[pixel];
      if (currentDistance >= maxDistance) continue;
      const x = pixel % width;
      const y = Math.floor(pixel / width);
      const neighbors = [
        x > 0 ? pixel - 1 : -1,
        x < width - 1 ? pixel + 1 : -1,
        y > 0 ? pixel - width : -1,
        y < height - 1 ? pixel + width : -1,
      ];
      for (const neighbor of neighbors) {
        if (neighbor < 0 || !mask[neighbor] || distance[neighbor]) continue;
        distance[neighbor] = currentDistance + 1;
        sourcePixel[neighbor] = sourcePixel[pixel];
        queue[tail++] = neighbor;
      }
    }

    for (let pixel = 0; pixel < pixelCount; pixel += 1) {
      const dist = distance[pixel];
      if (!mask[pixel] || !dist) continue;
      const weight = (1 - dist / maxDistance) * strength;
      if (weight <= 0) continue;
      const source = sourcePixel[pixel];
      for (let channel = 0; channel < 3; channel += 1) {
        data[pixel * 4 + channel] =
          data[pixel * 4 + channel] * (1 - weight) + data[source * 4 + channel] * weight;
      }
    }
  }

  function inpaintImageData(imageData, hole, options = {}) {
    const { width, height, data } = imageData;
    const pixelCount = width * height;
    const mask = buildInpaintMask(data, width, height, hole, options);

    let x0 = width;
    let y0 = height;
    let x1 = 0;
    let y1 = 0;
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        if (!mask[y * width + x]) continue;
        x0 = Math.min(x0, x);
        y0 = Math.min(y0, y);
        x1 = Math.max(x1, x + 1);
        y1 = Math.max(y1, y + 1);
      }
    }
    if (x1 <= x0 || y1 <= y0) return imageData;
    const holeW = x1 - x0;
    const holeH = y1 - y0;

    const field = new Float32Array(pixelCount * 3);
    for (let index = 0; index < pixelCount; index += 1) {
      field[index * 3] = data[index * 4];
      field[index * 3 + 1] = data[index * 4 + 1];
      field[index * 3 + 2] = data[index * 4 + 2];
    }

    let averageR = 0;
    let averageG = 0;
    let averageB = 0;
    let averageCount = 0;
    for (let y = Math.max(0, y0 - 2); y < Math.min(height, y1 + 2); y += 1) {
      for (let x = Math.max(0, x0 - 2); x < Math.min(width, x1 + 2); x += 1) {
        if (mask[y * width + x]) continue;
        const offset = (y * width + x) * 4;
        averageR += data[offset];
        averageG += data[offset + 1];
        averageB += data[offset + 2];
        averageCount += 1;
      }
    }
    if (averageCount) {
      averageR /= averageCount;
      averageG /= averageCount;
      averageB /= averageCount;
    } else {
      averageR = averageG = averageB = 255;
    }

    for (let y = y0; y < y1; y += 1) {
      for (let x = x0; x < x1; x += 1) {
        const index = (y * width + x) * 3;
        field[index] = averageR;
        field[index + 1] = averageG;
        field[index + 2] = averageB;
      }
    }

    const area = holeW * holeH;
    const diffusionPasses = area > 120000 ? 130 : 230;
    for (let pass = 0; pass < diffusionPasses; pass += 1) {
      for (let y = y0; y < y1; y += 1) {
        for (let x = x0; x < x1; x += 1) {
          if (!mask[y * width + x]) continue;
          const index = (y * width + x) * 3;
          const left = x > 0 ? index - 3 : index;
          const right = x < width - 1 ? index + 3 : index;
          const up = y > 0 ? index - width * 3 : index;
          const down = y < height - 1 ? index + width * 3 : index;
          field[index] = (field[left] + field[right] + field[up] + field[down]) * 0.25;
          field[index + 1] = (field[left + 1] + field[right + 1] + field[up + 1] + field[down + 1]) * 0.25;
          field[index + 2] = (field[left + 2] + field[right + 2] + field[up + 2] + field[down + 2]) * 0.25;
        }
      }
    }

    // Ring-only reconstruction: never copy a patch from outside the local 5 px band.
    // This avoids duplicating nearby text or objects into the repaired area.
    const offsets = [];

    const ring = 2;
    let bestOffset = null;
    let bestScore = Number.POSITIVE_INFINITY;

    for (const [dx, dy] of offsets) {
      if (x0 + dx < 0 || x1 + dx > width || y0 + dy < 0 || y1 + dy > height) continue;
      let score = 0;
      let samples = 0;

      for (let y = Math.max(0, y0 - ring); y < Math.min(height, y1 + ring); y += 1) {
        for (let x = Math.max(0, x0 - ring); x < Math.min(width, x1 + ring); x += 1) {
          if (mask[y * width + x]) continue;
          const sourceX = x + dx;
          const sourceY = y + dy;
          if (sourceX < 0 || sourceX >= width || sourceY < 0 || sourceY >= height) continue;
          if (mask[sourceY * width + sourceX]) continue;
          const targetOffset = (y * width + x) * 4;
          const sourceOffset = (sourceY * width + sourceX) * 4;
          const dr = data[targetOffset] - data[sourceOffset];
          const dg = data[targetOffset + 1] - data[sourceOffset + 1];
          const db = data[targetOffset + 2] - data[sourceOffset + 2];
          score += dr * dr + dg * dg + db * db;
          samples += 1;
        }
      }

      if (samples > 120) {
        const normalized = score / samples;
        if (normalized < bestScore) {
          bestScore = normalized;
          bestOffset = [dx, dy];
        }
      }
    }

    if (bestOffset) {
      const [dx, dy] = bestOffset;
      const correction = new Float32Array(pixelCount * 3);

      for (let y = Math.max(1, y0 - 1); y < Math.min(height - 1, y1 + 1); y += 1) {
        for (let x = Math.max(1, x0 - 1); x < Math.min(width - 1, x1 + 1); x += 1) {
          const pixel = y * width + x;
          if (mask[pixel]) continue;
          const adjacent =
            mask[pixel - 1] || mask[pixel + 1] || mask[pixel - width] || mask[pixel + width];
          if (!adjacent) continue;
          const sourceX = x + dx;
          const sourceY = y + dy;
          if (sourceX < 0 || sourceX >= width || sourceY < 0 || sourceY >= height) continue;
          if (mask[sourceY * width + sourceX]) continue;
          const targetOffset = pixel * 4;
          const sourceOffset = (sourceY * width + sourceX) * 4;
          correction[pixel * 3] = data[targetOffset] - data[sourceOffset];
          correction[pixel * 3 + 1] = data[targetOffset + 1] - data[sourceOffset + 1];
          correction[pixel * 3 + 2] = data[targetOffset + 2] - data[sourceOffset + 2];
        }
      }

      const correctionPasses = area > 120000 ? 150 : 260;
      for (let pass = 0; pass < correctionPasses; pass += 1) {
        for (let y = y0; y < y1; y += 1) {
          for (let x = x0; x < x1; x += 1) {
            const pixel = y * width + x;
            if (!mask[pixel]) continue;
            const index = pixel * 3;
            const left = x > 0 ? index - 3 : index;
            const right = x < width - 1 ? index + 3 : index;
            const up = y > 0 ? index - width * 3 : index;
            const down = y < height - 1 ? index + width * 3 : index;
            for (let channel = 0; channel < 3; channel += 1) {
              correction[index + channel] =
                (correction[left + channel] +
                  correction[right + channel] +
                  correction[up + channel] +
                  correction[down + channel]) *
                0.25;
            }
          }
        }
      }

      for (let y = y0; y < y1; y += 1) {
        for (let x = x0; x < x1; x += 1) {
          const pixel = y * width + x;
          if (!mask[pixel]) continue;
          const sourcePixel = (y + dy) * width + (x + dx);
          for (let channel = 0; channel < 3; channel += 1) {
            const value = data[sourcePixel * 4 + channel] + correction[pixel * 3 + channel];
            data[pixel * 4 + channel] = clamp(Math.round(value), 0, 255);
          }
          data[pixel * 4 + 3] = 255;
        }
      }
    } else {
      for (let y = y0; y < y1; y += 1) {
        for (let x = x0; x < x1; x += 1) {
          const pixel = y * width + x;
          if (!mask[pixel]) continue;
          for (let channel = 0; channel < 3; channel += 1) {
            data[pixel * 4 + channel] = clamp(Math.round(field[pixel * 3 + channel]), 0, 255);
          }
          data[pixel * 4 + 3] = 255;
        }
      }
    }

    blendMaskEdges(data, width, height, mask, 2, 0.65);
    return imageData;
  }

  function findTextRectAtScreen(pageId, point) {
    const item = getPageItem(pageId);
    const entry = runtime.get(pageId);
    if (!item || !entry) return null;
    const pageRect = entry.annotationCanvas.getBoundingClientRect();
    const absoluteX = pageRect.left + point.x;
    const absoluteY = pageRect.top + point.y;

    for (const span of entry.shell.querySelectorAll(".textLayer span")) {
      if (!span.textContent.trim()) continue;
      const rect = span.getBoundingClientRect();
      if (absoluteX >= rect.left - 2 && absoluteX <= rect.right + 2 && absoluteY >= rect.top - 2 && absoluteY <= rect.bottom + 2) {
        return contentRectFromSpan(item, span, 3);
      }
    }
    return null;
  }

  function selectionHasText(pageId, rect) {
    const item = getPageItem(pageId);
    const entry = runtime.get(pageId);
    if (!item || !entry) return false;
    const a = contentToScreen(item, rect.x, rect.y);
    const b = contentToScreen(item, rect.x + rect.w, rect.y + rect.h);
    const left = Math.min(a.x, b.x);
    const top = Math.min(a.y, b.y);
    const right = Math.max(a.x, b.x);
    const bottom = Math.max(a.y, b.y);

    return Array.from(entry.shell.querySelectorAll(".textLayer span")).some((span) => {
      if (!span.textContent.trim()) return false;
      const spanRect = span.getBoundingClientRect();
      const pageRect = entry.annotationCanvas.getBoundingClientRect();
      const spanLeft = spanRect.left - pageRect.left;
      const spanTop = spanRect.top - pageRect.top;
      const spanRight = spanRect.right - pageRect.left;
      const spanBottom = spanRect.bottom - pageRect.top;
      return spanLeft < right && spanRight > left && spanTop < bottom && spanBottom > top;
    });
  }

  async function applyContentFill(pageId, rect) {
    const item = getPageItem(pageId);
    if (!item) return;
    setBusy(true, "Reconstructing the background…");
    try {
      const fillImage = await createContentPatch(item, rect, { textMode: selectionHasText(pageId, rect) });
      await cachePatchImage(fillImage);
      pushHistory();
      if (!state.annotations[pageId]) state.annotations[pageId] = [];
      state.annotations[pageId].push({
        type: "contentFill",
        ...rect,
        fillImage,
      });
      markDirty();
      drawAnnotationsFor(pageId);
      toast("Content-aware fill applied", "success", 2000);
    } catch (error) {
      console.error(error);
      toast(error?.message || "Could not reconstruct that area.", "error", 5000);
    } finally {
      setBusy(false);
    }
  }

  /* ------------------------------------------------------------
     PDF text editing
     ------------------------------------------------------------ */

  function contentRectFromSpan(item, span, padding = 2) {
    const shell = span.closest(".page-shell");
    const annotationCanvas = shell?.querySelector(".annotation-canvas");
    if (!item || !annotationCanvas) return null;

    const pageRect = annotationCanvas.getBoundingClientRect();
    const spanRect = span.getBoundingClientRect();
    if (!spanRect.width || !spanRect.height) return null;

    const first = screenToContent(
      item,
      spanRect.left - pageRect.left - padding,
      spanRect.top - pageRect.top - padding
    );
    const second = screenToContent(
      item,
      spanRect.right - pageRect.left + padding,
      spanRect.bottom - pageRect.top + padding
    );

    const rect = {
      x: Math.min(first.x, second.x),
      y: Math.min(first.y, second.y),
      w: Math.abs(second.x - first.x),
      h: Math.abs(second.y - first.y),
    };
    return rect.w > 0 && rect.h > 0 ? rect : null;
  }

  function openTextEditDialog(span, pageId) {
    const item = getPageItem(pageId);
    if (!item) return;
    const rect = contentRectFromSpan(item, span, 2);
    if (!rect) return;

    const computed = window.getComputedStyle(span);
    const fontSize = clamp((Number.parseFloat(computed.fontSize) || 12) / state.scale, 4, 144);
    const original = span.textContent || "";

    activeTextEditTarget = { pageId, rect };
    dom.editOriginalText.textContent = original;
    dom.editTextInput.value = original;
    fontSelections.editText = { ...BUILTIN_FONTS[0] };
    updateFontLabels();
    dom.editFontSize.value = fontSize.toFixed(1);
    dom.editTextColor.value = "#111111";
    dom.editStrokeColor.value = "#111111";
    dom.editOpacity.value = "100";
    dom.editOpacityValue.textContent = "100%";
    dom.editStrokeWidth.value = "0";
    dom.editBackgroundMode.value = "color";
    dom.editBackgroundColor.value = "#FFFFFF";
    updateBackgroundModeUi();
    dom.editTextDialog.showModal();
    window.setTimeout(() => {
      dom.editTextInput.focus();
      dom.editTextInput.select();
    }, 60);
  }

  function closeTextEditDialog() {
    activeTextEditTarget = null;
    if (dom.editTextDialog.open) dom.editTextDialog.close();
  }

  function updateBackgroundModeUi() {
    const contentAware = dom.editBackgroundMode.value === "contentAware";
    dom.editBackgroundColorField.classList.toggle("hidden", contentAware);
    dom.contentAwareHint.classList.toggle("hidden", !contentAware);
  }

  async function commitTextEdit(event) {
    event.preventDefault();
    if (!activeTextEditTarget) return;
    const item = getPageItem(activeTextEditTarget.pageId);
    if (!item) {
      closeTextEditDialog();
      return;
    }

    const rect = activeTextEditTarget.rect;
    const text = dom.editTextInput.value;
    const fontSize = clamp(Number.parseFloat(dom.editFontSize.value) || 12, 4, 144);
    const font = fontSelections.editText;
    const color = dom.editTextColor.value.toUpperCase();
    const strokeColor = dom.editStrokeColor.value.toUpperCase();
    const strokeWidth = clamp(Number.parseFloat(dom.editStrokeWidth.value) || 0, 0, 16);
    const opacity = clamp(Number(dom.editOpacity.value) / 100, 0, 1);
    let background = dom.editBackgroundColor.value.toUpperCase();
    let fillImage = null;

    if (dom.editBackgroundMode.value === "contentAware") {
      setBusy(true, "Reconstructing the background…");
      dom.editApplyBtn.disabled = true;
      dom.editApplyBtn.querySelector("span").textContent = "Reconstructing…";
      try {
        fillImage = await createContentPatch(item, rect, { textMode: true });
        if (fillImage) await cachePatchImage(fillImage);
      } catch (error) {
        console.error(error);
        toast("Content-aware fill failed; using the background color instead.", "warning", 5000);
        fillImage = null;
      } finally {
        dom.editApplyBtn.disabled = false;
        dom.editApplyBtn.querySelector("span").textContent = "Apply edit";
        setBusy(false);
      }
    }

    if (fillImage) background = "contentAware";

    pushHistory();
    if (!state.annotations[item.id]) state.annotations[item.id] = [];
    state.annotations[item.id].push({
      type: "textEdit",
      ...rect,
      text,
      fontSize,
      fontFamily: font.family,
      fontPostscriptName: font.postscriptName || null,
      color,
      strokeColor,
      strokeWidth,
      opacity,
      background,
      fillImage,
    });

    markDirty();
    drawAnnotationsFor(item.id);
    closeTextEditDialog();
    toast(fillImage ? "Text removed with content-aware fill" : "Text edit applied", "success", 1800);
  }

  function handleTextLayerClick(event) {
    if (state.tool !== "editText") return;
    const shell = event.target.closest(".page-shell");
    if (!shell) return;
    const span = event.target.closest(".textLayer span");
    if (!span || !span.textContent.trim()) {
      const entry = runtime.get(shell.dataset.pageId);
      if (entry?.renderedKey && !shell.querySelector(".textLayer span")) {
        toast("No selectable text was found on this page. It may be scanned or image-only.", "warning", 4200);
      }
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    window.getSelection()?.removeAllRanges();
    openTextEditDialog(span, shell.dataset.pageId);
  }

  /* ------------------------------------------------------------
     Tool controls
     ------------------------------------------------------------ */

  function setTool(tool) {
    state.tool = tool;
    $$(".tool", dom.toolGroup).forEach((button) => {
      const active = button.dataset.tool === tool;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    const canvasTools = ["highlight", "pen", "text", "shape", "contentFill", "eraser"];
    dom.pages.dataset.tool = tool;
    dom.pages.classList.toggle("drawing-tool", canvasTools.includes(tool));
    dom.pages.classList.toggle("editing-text", tool === "editText");
    if (tool !== "select" && tool !== "editText") window.getSelection()?.removeAllRanges();
    updateToolOptions();
  }

  function updateToolOptions() {
    const showColors = !["select", "eraser", "editText", "contentFill"].includes(state.tool);
    dom.swatches.hidden = !showColors;
    dom.customColorInput.parentElement.hidden = !showColors;
    dom.strokeControl.hidden = !["pen", "shape"].includes(state.tool);

    const activeColor = state.colors[state.tool];
    if (showColors && activeColor) dom.customColorInput.value = activeColor;
    $$(".swatch", dom.swatches).forEach((swatch) => {
      swatch.classList.toggle("active", swatch.dataset.color.toUpperCase() === String(activeColor).toUpperCase());
    });
    dom.strokeValue.textContent = String(state.strokeWidth);

    const shapeMode = state.tool === "shape";
    dom.shapeOptions.hidden = !shapeMode;
    if (shapeMode) {
      $$("[data-shape-kind]", dom.shapeOptions).forEach((button) => {
        button.classList.toggle("active", button.dataset.shapeKind === state.shapeKind);
      });
      dom.shapeFillToggle.checked = state.shapeFill;
      dom.shapeFillColor.value = state.shapeFillColor;
      dom.shapeFillOpacity.value = String(Math.round(state.shapeFillOpacity * 100));
      dom.shapeFillOpacityValue.textContent = `${Math.round(state.shapeFillOpacity * 100)}%`;
      dom.fillOpacityControl.classList.toggle("disabled", !state.shapeFill);
      dom.shapeOptions.querySelector(".fill-color").classList.toggle("disabled", !state.shapeFill);
    }
  }

  /* ------------------------------------------------------------
     Page operations
     ------------------------------------------------------------ */

  async function addBlankPage() {
    if (!state.pdfDoc) return;
    pushHistory();
    const current = getCurrentItem();
    const width = current?.rawWidth || 612;
    const height = current?.rawHeight || 792;
    const item = {
      id: `page-${state.itemCounter++}`,
      sourcePage: null,
      baseRotation: 0,
      rotation: 0,
      rawWidth: width,
      rawHeight: height,
      viewBox: [0, 0, width, height],
    };
    state.pageItems.splice(state.currentPage, 0, item);
    state.currentPage += 1;
    markDirty();
    await refreshDocumentViews({ scroll: true, rerunSearch: true });
    toast("Blank page inserted", "success");
  }

  async function deleteCurrentPage() {
    if (state.pageItems.length <= 1) {
      toast("A document needs at least one page.", "warning");
      return;
    }
    pushHistory();
    const [removed] = state.pageItems.splice(state.currentPage - 1, 1);
    if (removed) delete state.annotations[removed.id];
    state.currentPage = clamp(state.currentPage, 1, state.pageItems.length);
    markDirty();
    await refreshDocumentViews({ scroll: true, rerunSearch: true });
    toast("Page deleted", "success");
  }

  async function rotateCurrentPage() {
    const item = getCurrentItem();
    if (!item) return;
    pushHistory();
    item.rotation = (item.rotation + 90) % 360;
    markDirty();
    await refreshDocumentViews({ scroll: true, rerunSearch: false });
    toast("Page rotated", "success");
  }

  async function movePage(sourceId, targetId) {
    if (sourceId === targetId) return;
    const from = state.pageItems.findIndex((item) => item.id === sourceId);
    const to = state.pageItems.findIndex((item) => item.id === targetId);
    if (from < 0 || to < 0) return;

    pushHistory();
    const [moved] = state.pageItems.splice(from, 1);
    const insertIndex = clamp(to, 0, state.pageItems.length);
    state.pageItems.splice(insertIndex, 0, moved);
    state.currentPage = insertIndex + 1;
    markDirty();
    await refreshDocumentViews({ scroll: true, rerunSearch: true });
    toast("Page moved", "success");
  }

  async function refreshDocumentViews({ scroll = true, rerunSearch = false } = {}) {
    const page = state.currentPage;
    updateDocumentChrome();
    updateControls();
    await rebuildPages();
    rebuildThumbnails();
    void loadOutline();
    if (scroll) goToPage(page, false);
    if (rerunSearch && !dom.searchPanel.classList.contains("hidden") && dom.searchInput.value.trim()) {
      window.clearTimeout(searchTimer);
      searchTimer = window.setTimeout(() => void runSearch(dom.searchInput.value), 180);
    }
  }

  /* ------------------------------------------------------------
     Thumbnails
     ------------------------------------------------------------ */

  function rebuildThumbnails() {
    if (thumbObserver) {
      thumbObserver.disconnect();
      thumbObserver = null;
    }
    dom.thumbnailsPane.innerHTML = "";

    if (!state.pageItems.length) {
      dom.thumbnailsPane.innerHTML = `
        <div class="sidebar-empty">
          <svg class="icon"><use href="#i-file"></use></svg>
          <span>Pages will appear here once you open a PDF.</span>
        </div>`;
      return;
    }

    state.pageItems.forEach((item, index) => {
      const button = document.createElement("button");
      button.className = "thumb";
      button.type = "button";
      button.dataset.pageId = item.id;
      button.dataset.index = String(index + 1);
      button.draggable = true;
      button.title = "Click to open · Drag to reorder";
      button.setAttribute("aria-label", `Go to page ${index + 1}`);
      const paper = document.createElement("span");
      paper.className = "thumb-paper";
      const canvas = document.createElement("canvas");
      const number = document.createElement("span");
      number.className = "thumb-number";
      number.textContent = String(index + 1);
      paper.append(canvas);
      button.append(paper, number);
      dom.thumbnailsPane.append(button);
    });

    thumbObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            thumbObserver.unobserve(entry.target);
            void renderThumbnail(entry.target);
          }
        });
      },
      { root: dom.sidebarScroll, rootMargin: "220px 0px" }
    );

    $$(".thumb", dom.thumbnailsPane).forEach((thumb) => thumbObserver.observe(thumb));
    updateActiveThumb();
  }

  async function renderThumbnail(button) {
    if (button.dataset.rendered === "true") return;
    button.dataset.rendered = "true";
    const item = getPageItem(button.dataset.pageId);
    const canvas = button.querySelector("canvas");
    if (!item || !canvas) return;

    const targetWidth = Math.max(96, Math.min(186, dom.thumbnailsPane.clientWidth - 30));
    const sizeAtOne = pageSizeAtScale(item, 1);
    const scale = targetWidth / sizeAtOne.width;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const height = sizeAtOne.height * scale;

    canvas.width = Math.max(1, Math.round(targetWidth * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));
    canvas.style.width = `${targetWidth}px`;
    canvas.style.height = `${height}px`;

    const context = canvas.getContext("2d");
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, targetWidth, height);

    if (!item.sourcePage) {
      context.fillStyle = "#a7b1c2";
      context.font = '500 9px "Segoe UI", sans-serif';
      context.textAlign = "center";
      context.fillText("Blank page", targetWidth / 2, height / 2);
      return;
    }

    try {
      const page = await state.pdfDoc.getPage(item.sourcePage);
      if (!button.isConnected) return;
      const viewport = page.getViewport({ scale, rotation: effectiveRotation(item) });
      canvas.width = Math.max(1, Math.round(viewport.width * dpr));
      canvas.height = Math.max(1, Math.round(viewport.height * dpr));
      canvas.style.width = `${viewport.width}px`;
      canvas.style.height = `${viewport.height}px`;
      const ctx = canvas.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, viewport.width, viewport.height);
      await page.render({ canvasContext: ctx, viewport }).promise;
    } catch (error) {
      console.warn("Thumbnail failed", error);
    }
  }

  /* ------------------------------------------------------------
     Outline
     ------------------------------------------------------------ */

  async function loadOutline() {
    const pdf = state.pdfDoc;
    dom.outlinePane.innerHTML = "";
    if (!pdf) {
      dom.outlinePane.innerHTML = `
        <div class="sidebar-empty">
          <svg class="icon"><use href="#i-layers"></use></svg>
          <span>Open a PDF to see its outline.</span>
        </div>`;
      return;
    }

    let outline = null;
    try {
      outline = await pdf.getOutline();
    } catch {
      outline = null;
    }
    if (pdf !== state.pdfDoc) return;

    if (!outline || !outline.length) {
      dom.outlinePane.innerHTML = `
        <div class="sidebar-empty">
          <svg class="icon"><use href="#i-layers"></use></svg>
          <span>This document has no outline.</span>
        </div>`;
      return;
    }

    const fragment = document.createDocumentFragment();

    async function resolvePageNumber(dest) {
      let destination = dest;
      if (typeof destination === "string") {
        try {
          destination = await pdf.getDestination(destination);
        } catch {
          return null;
        }
      }
      if (!Array.isArray(destination) || !destination.length) return null;
      const ref = destination[0];
      if (typeof ref === "number") return ref + 1;
      try {
        return (await pdf.getPageIndex(ref)) + 1;
      } catch {
        return null;
      }
    }

    async function walk(entries, depth) {
      for (const entry of entries) {
        const sourcePage = await resolvePageNumber(entry.dest);
        if (pdf !== state.pdfDoc) return;

        let targetIndex = -1;
        if (sourcePage) {
          targetIndex = state.pageItems.findIndex((item) => item.sourcePage === sourcePage);
          if (targetIndex === -1) targetIndex = state.pageItems.findIndex((item) => item.sourcePage > sourcePage);
          if (targetIndex === -1) targetIndex = state.pageItems.length - 1;
        }

        const button = document.createElement("button");
        button.className = "outline-item";
        button.type = "button";
        button.style.paddingLeft = `${9 + Math.min(depth, 8) * 13}px`;
        if (targetIndex >= 0) button.dataset.page = String(targetIndex + 1);
        else button.disabled = true;
        const dot = document.createElement("span");
        dot.className = "outline-dot";
        const label = document.createElement("span");
        label.textContent = entry.title || "Untitled section";
        button.append(dot, label);
        fragment.append(button);

        if (entry.items?.length) await walk(entry.items, depth + 1);
      }
    }

    await walk(outline, 0);
    if (pdf === state.pdfDoc) dom.outlinePane.append(fragment);
  }

  /* ------------------------------------------------------------
     Search
     ------------------------------------------------------------ */

  async function getPageText(item) {
    if (!item.sourcePage || !state.pdfDoc) return "";
    if (textCache.has(item.sourcePage)) return textCache.get(item.sourcePage);
    const page = await state.pdfDoc.getPage(item.sourcePage);
    const content = await page.getTextContent();
    const text = content.items.map((part) => part.str || "").join(" ").replace(/\s+/g, " ").trim();
    textCache.set(item.sourcePage, text);
    return text;
  }

  function makeSearchSnippet(text, index, length) {
    const start = Math.max(0, index - 40);
    const end = Math.min(text.length, index + length + 68);
    const before = text.slice(start, index);
    const match = text.slice(index, index + length);
    const after = text.slice(index + length, end);
    return `${start > 0 ? "…" : ""}${escapeHtml(before)}<mark>${escapeHtml(match)}</mark>${escapeHtml(after)}${end < text.length ? "…" : ""}`;
  }

  async function runSearch(query) {
    const token = ++searchToken;
    const trimmed = String(query || "").trim();
    state.search.query = trimmed;

    if (!trimmed) {
      state.search.results = [];
      state.search.index = -1;
      dom.searchCount.textContent = "Type to search";
      dom.searchResults.innerHTML = "";
      dom.searchPrevBtn.disabled = true;
      dom.searchNextBtn.disabled = true;
      return;
    }

    if (!state.pdfDoc) return;

    dom.searchCount.textContent = "Searching…";
    dom.searchPrevBtn.disabled = true;
    dom.searchNextBtn.disabled = true;

    const results = [];
    const needle = trimmed.toLocaleLowerCase();

    for (let index = 0; index < state.pageItems.length; index += 1) {
      const item = state.pageItems[index];
      if (!item.sourcePage) continue;

      let text = "";
      try {
        text = await getPageText(item);
      } catch {
        continue;
      }
      if (token !== searchToken) return;

      const haystack = text.toLocaleLowerCase();
      let position = 0;
      while (position < haystack.length && results.length < 300) {
        const found = haystack.indexOf(needle, position);
        if (found === -1) break;
        results.push({
          itemId: item.id,
          pageIndex: index + 1,
          snippet: makeSearchSnippet(text, found, trimmed.length),
        });
        position = found + Math.max(1, needle.length);
      }
    }

    if (token !== searchToken) return;

    state.search.results = results;
    state.search.index = results.length ? 0 : -1;
    renderSearchResults();
    if (results.length) goToSearchResult(0, true);
  }

  function renderSearchResults() {
    const results = state.search.results;
    const index = state.search.index;

    if (!state.search.query) {
      dom.searchCount.textContent = "Type to search";
      dom.searchResults.innerHTML = "";
      dom.searchPrevBtn.disabled = true;
      dom.searchNextBtn.disabled = true;
      return;
    }

    if (!results.length) {
      dom.searchCount.textContent = "No results";
      dom.searchResults.innerHTML = '<div class="sidebar-empty search-empty"><span>No matches in this document.</span></div>';
      dom.searchPrevBtn.disabled = true;
      dom.searchNextBtn.disabled = true;
      return;
    }

    dom.searchCount.textContent = `${index + 1} of ${results.length} result${results.length === 1 ? "" : "s"}`;
    dom.searchPrevBtn.disabled = results.length < 2;
    dom.searchNextBtn.disabled = results.length < 2;
    dom.searchResults.innerHTML = results
      .map(
        (result, resultIndex) => `
          <button class="search-result ${resultIndex === index ? "active" : ""}" type="button" data-index="${resultIndex}">
            <span class="result-page">Page ${result.pageIndex}</span>
            <span class="result-snippet">${result.snippet}</span>
          </button>`
      )
      .join("");
  }

  function goToSearchResult(index, scroll = true) {
    const results = state.search.results;
    if (!results.length) return;
    const next = ((index % results.length) + results.length) % results.length;
    state.search.index = next;
    renderSearchResults();
    const result = results[next];
    if (scroll) goToPage(result.pageIndex, true);

    const shell = dom.pages.children[result.pageIndex - 1];
    if (shell) {
      shell.classList.remove("search-flash");
      void shell.offsetWidth;
      shell.classList.add("search-flash");
      window.setTimeout(() => shell.classList.remove("search-flash"), 1500);
    }
  }

  function openSearch() {
    if (!state.pdfDoc) return;
    dom.searchPanel.classList.remove("hidden");
    window.setTimeout(() => dom.searchInput.focus(), 30);
    if (dom.searchInput.value.trim()) void runSearch(dom.searchInput.value);
  }

  function closeSearch() {
    dom.searchPanel.classList.add("hidden");
  }

  function toggleSearch() {
    if (dom.searchPanel.classList.contains("hidden")) openSearch();
    else closeSearch();
  }

  /* ------------------------------------------------------------
     Sidebar
     ------------------------------------------------------------ */

  function isCompact() {
    return window.matchMedia("(max-width: 900px)").matches;
  }

  function setSidebarOpen(open) {
    if (isCompact()) {
      dom.appWindow.classList.toggle("sidebar-forced-open", open);
    } else {
      dom.appWindow.classList.toggle("sidebar-collapsed", !open);
    }
  }

  function switchSidebarTab(tab) {
    $$("[data-sidebar-tab]").forEach((button) => {
      const active = button.dataset.sidebarTab === tab;
      button.classList.toggle("active", active);
      button.setAttribute("aria-selected", active ? "true" : "false");
    });
    dom.thumbnailsPane.classList.toggle("hidden", tab !== "thumbs");
    dom.outlinePane.classList.toggle("hidden", tab !== "outline");
  }

  /* ------------------------------------------------------------
     Export / print
     ------------------------------------------------------------ */

  function dataUrlToBytes(dataUrl) {
    const base64 = String(dataUrl).split(",")[1] || "";
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
    return bytes;
  }

  function resolvePdfFont(fonts, annotation) {
    if (annotation.fontPostscriptName && fonts[annotation.fontPostscriptName]) {
      return fonts[annotation.fontPostscriptName];
    }
    if (annotation.fontFamily && fonts[annotation.fontFamily]) return fonts[annotation.fontFamily];
    return fonts[standardFontKey(annotation.fontFamily)] || fonts.Helvetica;
  }

  function drawPdfTextLine(page, line, options) {
    const { x, y, size, font, color, opacity = 1, strokeColor, strokeWidth = 0 } = options;
    if (strokeWidth > 0 && strokeColor) {
      const stroke = hexToRgb(strokeColor);
      const radius = Math.max(0.2, strokeWidth);
      const directions = [
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1],
        [-0.7, -0.7],
        [0.7, -0.7],
        [-0.7, 0.7],
        [0.7, 0.7],
      ];
      for (const [dx, dy] of directions) {
        page.drawText(line, {
          x: x + dx * radius,
          y: y + dy * radius,
          size,
          font,
          color: stroke,
          opacity,
        });
      }
    }
    page.drawText(line, { x, y, size, font, color, opacity });
  }

  async function drawAnnotationsOnPdfPage(page, annotations, fonts, imageCache, outputDocument) {
    const width = page.getWidth();
    const height = page.getHeight();

    for (const annotation of annotations) {
      const color = hexToRgb(annotation.color);
      if (annotation.type === "highlight") {
        page.drawRectangle({
          x: annotation.x * width,
          y: (1 - annotation.y - annotation.h) * height,
          width: annotation.w * width,
          height: annotation.h * height,
          color,
          opacity: annotation.opacity ?? 0.32,
        });
      } else if (annotation.type === "shape") {
        const shapeKey = `shape:${JSON.stringify(annotation)}:${width}x${height}`;
        let shapeImage = imageCache.get(shapeKey);
        if (!shapeImage && outputDocument && !annotation.dashed) {
          const dataUrl = shapeAnnotationToDataUrl(annotation, width, height);
          shapeImage = await outputDocument.embedPng(dataUrlToBytes(dataUrl));
          imageCache.set(shapeKey, shapeImage);
        }

        if (shapeImage) {
          page.drawImage(shapeImage, {
            x: annotation.x * width,
            y: (1 - annotation.y - annotation.h) * height,
            width: annotation.w * width,
            height: annotation.h * height,
          });
        } else {
          page.drawRectangle({
            x: annotation.x * width,
            y: (1 - annotation.y - annotation.h) * height,
            width: annotation.w * width,
            height: annotation.h * height,
            borderColor: color,
            borderWidth: Math.max(0.5, annotation.width || 1),
          });
        }
      } else if (annotation.type === "ink" && annotation.points.length > 1) {
        for (let index = 1; index < annotation.points.length; index += 1) {
          const start = annotation.points[index - 1];
          const end = annotation.points[index];
          page.drawLine({
            start: { x: start.x * width, y: (1 - start.y) * height },
            end: { x: end.x * width, y: (1 - end.y) * height },
            thickness: Math.max(0.5, annotation.width || 1),
            color,
          });
        }
      } else if (annotation.type === "text") {
        const lines = annotation.text.split(/\r?\n/);
        const lineHeight = annotation.fontSize * 1.25;
        const font = resolvePdfFont(fonts, annotation);
        lines.forEach((line, index) => {
          if (!line) return;
          try {
            drawPdfTextLine(page, line, {
              x: annotation.x * width,
              y: (1 - annotation.y) * height - annotation.fontSize - index * lineHeight,
              size: annotation.fontSize,
              font,
              color,
              opacity: annotation.opacity ?? 1,
              strokeColor: annotation.strokeColor,
              strokeWidth: annotation.strokeWidth || 0,
            });
          } catch {
            if (!exportWarnings.includes("text")) {
              exportWarnings.push("text");
            }
          }
        });
      } else if (annotation.type === "textEdit") {
        const patch = annotation.fillImage ? imageCache.get(annotation.fillImage) : null;
        if (annotation.background === "contentAware" && patch) {
          page.drawImage(patch, {
            x: annotation.x * width,
            y: (1 - annotation.y - annotation.h) * height,
            width: annotation.w * width,
            height: annotation.h * height,
          });
        } else {
          page.drawRectangle({
            x: annotation.x * width,
            y: (1 - annotation.y - annotation.h) * height,
            width: annotation.w * width,
            height: annotation.h * height,
            color: hexToRgb(annotation.background === "contentAware" ? "#FFFFFF" : annotation.background || "#FFFFFF"),
          });
        }

        const lines = annotation.text.split(/\r?\n/);
        const lineHeight = annotation.fontSize * 1.2;
        const font = resolvePdfFont(fonts, annotation);
        lines.forEach((line, index) => {
          if (!line) return;
          try {
            drawPdfTextLine(page, line, {
              x: annotation.x * width,
              y: (1 - annotation.y) * height - annotation.fontSize - index * lineHeight,
              size: annotation.fontSize,
              font,
              color,
              opacity: annotation.opacity ?? 1,
              strokeColor: annotation.strokeColor,
              strokeWidth: annotation.strokeWidth || 0,
            });
          } catch {
            if (!exportWarnings.includes("text")) {
              exportWarnings.push("text");
            }
          }
        });
      } else if (annotation.type === "contentFill") {
        const patch = annotation.fillImage ? imageCache.get(annotation.fillImage) : null;
        if (patch) {
          page.drawImage(patch, {
            x: annotation.x * width,
            y: (1 - annotation.y - annotation.h) * height,
            width: annotation.w * width,
            height: annotation.h * height,
          });
        }
      }
    }
  }

  async function buildEditedPdf() {
    if (!state.pdfBytes) throw new Error("No PDF is open.");
    exportWarnings = [];
    const sourceDocument = await PDFDocument.load(state.pdfBytes, {
      ignoreEncryption: true,
      updateMetadata: false,
    });
    const outputDocument = await PDFDocument.create();
    if (window.fontkit) outputDocument.registerFontkit(window.fontkit);
    const fonts = {
      Helvetica: await outputDocument.embedFont(StandardFonts.Helvetica),
      Times: await outputDocument.embedFont(StandardFonts.TimesRoman),
      Courier: await outputDocument.embedFont(StandardFonts.Courier),
    };

    const requestedFonts = new Set();
    const imageCache = new Map();
    for (const item of state.pageItems) {
      for (const annotation of state.annotations[item.id] || []) {
        if (annotation.fontPostscriptName) requestedFonts.add(annotation.fontPostscriptName);
      }
    }

    if (window.fontkit) {
      for (const postscriptName of requestedFonts) {
        const fontData = installedFontData.find((font) => font.postscriptName === postscriptName);
        if (!fontData || fonts[postscriptName]) continue;
        try {
          const blob = await fontData.blob();
          const bytes = new Uint8Array(await blob.arrayBuffer());
          fonts[postscriptName] = await outputDocument.embedFont(bytes, { subset: true });
        } catch (error) {
          console.warn(`Could not embed font ${postscriptName}`, error);
        }
      }
    }

    for (const item of state.pageItems) {
      for (const annotation of state.annotations[item.id] || []) {
        if (!annotation.fillImage || imageCache.has(annotation.fillImage)) continue;
        try {
          imageCache.set(annotation.fillImage, await outputDocument.embedPng(dataUrlToBytes(annotation.fillImage)));
        } catch (error) {
          console.warn("Could not embed a reconstructed patch", error);
        }
      }
    }

    for (const item of state.pageItems) {
      let page;
      if (item.sourcePage) {
        const [copied] = await outputDocument.copyPages(sourceDocument, [item.sourcePage - 1]);
        outputDocument.addPage(copied);
        page = copied;
      } else {
        page = outputDocument.addPage([item.rawWidth, item.rawHeight]);
      }

      page.setRotation(degrees(((item.baseRotation || 0) + (item.rotation || 0)) % 360));
      await drawAnnotationsOnPdfPage(page, state.annotations[item.id] || [], fonts, imageCache, outputDocument);
    }

    const title = baseFileName(state.fileName);
    outputDocument.setTitle(`${title} — Docify`);
    outputDocument.setAuthor("Docify");
    outputDocument.setCreator("Docify PDF Studio");
    outputDocument.setProducer("Docify PDF Studio");
    outputDocument.setModificationDate(new Date());

    return outputDocument.save({ useObjectStreams: true });
  }

  async function blobToBase64(blob) {
    const bytes = new Uint8Array(await blob.arrayBuffer());
    let binary = "";
    const chunkSize = 0x8000;
    for (let index = 0; index < bytes.length; index += chunkSize) {
      binary += String.fromCharCode(...bytes.subarray(index, index + chunkSize));
    }
    return btoa(binary);
  }

  async function saveWithDesktopBridge(blob, fileName) {
    try {
      const base64 = await blobToBase64(blob);
      const savedPath = await window.pywebview.api.save_file(fileName, base64);
      if (savedPath) toast(`Saved to ${savedPath}`, "success", 4200);
      else toast("Save cancelled.", "info", 2200);
    } catch (error) {
      console.error(error);
      toast(error?.message || "Could not save the file.", "error", 5000);
    }
  }

  function downloadBlob(blob, fileName) {
    if (window.pywebview?.api?.save_file) {
      void saveWithDesktopBridge(blob, fileName);
      return;
    }

    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = fileName;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 10000);
  }

  function downloadBytes(bytes, fileName) {
    downloadBlob(new Blob([bytes], { type: "application/pdf" }), fileName);
  }

  async function saveDocument() {
    if (!state.pdfBytes) return;
    setBusy(true, "Preparing PDF…");
    try {
      const bytes = await buildEditedPdf();
      downloadBytes(bytes, `${baseFileName(state.fileName)} — Docify.pdf`);
      markClean();
      toast("Saved a copy.", "success");
      if (exportWarnings.includes("text")) {
        toast("Some text used characters the built-in PDF font can’t encode and was skipped.", "warning", 5200);
      }
    } catch (error) {
      console.error(error);
      toast(error?.message || "Could not save the PDF.", "error", 5000);
    } finally {
      setBusy(false);
    }
  }

  async function printDocument() {
    if (!state.pdfBytes) return;
    setBusy(true, "Preparing print…");
    try {
      const bytes = await buildEditedPdf();
      const blob = new Blob([bytes], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const frame = document.createElement("iframe");
      frame.style.cssText = "position:fixed;width:0;height:0;border:0;opacity:0;pointer-events:none";
      frame.src = url;
      frame.onload = () => {
        window.setTimeout(() => {
          try {
            frame.contentWindow.focus();
            frame.contentWindow.print();
          } catch {
            window.open(url, "_blank");
          }
        }, 500);
      };
      document.body.append(frame);
      window.setTimeout(() => {
        frame.remove();
        URL.revokeObjectURL(url);
      }, 60000);
      toast("Opening the print view…", "info");
      if (exportWarnings.includes("text")) {
        toast("Some text used characters the built-in PDF font can’t encode and was skipped.", "warning", 5200);
      }
    } catch (error) {
      console.error(error);
      toast(error?.message || "Could not prepare printing.", "error", 5000);
    } finally {
      setBusy(false);
    }
  }

  /* ------------------------------------------------------------
     Image ⇄ PDF conversion
     ------------------------------------------------------------ */

  function switchConvertTab(tab) {
    $$("[data-convert-tab]").forEach((button) => {
      const active = button.dataset.convertTab === tab;
      button.classList.toggle("active", active);
      button.setAttribute("aria-selected", active ? "true" : "false");
    });
    dom.imageToPdfPane.classList.toggle("hidden", tab !== "imagePdf");
    dom.pdfToImagePane.classList.toggle("hidden", tab !== "pdfImage");
    dom.trueTextPane.classList.toggle("hidden", tab !== "trueText");
    dom.convertDialog.classList.toggle("true-text-active", tab === "trueText");
    updateConvertUi();
    if (tab === "trueText") updateTrueTextUi();
  }

  function openConvertDialog(tab = "imagePdf") {
    switchConvertTab(tab);
    dom.convertDialog.showModal();
  }

  function updatePdfImageMeta() {
    const count = state.pageItems.length;
    const scale = Number(dom.pdfImageScale.value) || 2;
    const format = dom.pdfImageFormat.value.toUpperCase();
    const dpi = Math.round(72 * scale);
    if (!count) {
      dom.pdfImageSummary.textContent = "No PDF open.";
      dom.pdfImageStatus.textContent = "Open a PDF to export images.";
      return;
    }
    dom.pdfImageSummary.textContent = `${count} page${count === 1 ? "" : "s"} in the current document · ${format} · approximately ${dpi} DPI.`;
    dom.pdfImageStatus.textContent = `${format} images at ${scale}× (≈ ${dpi} DPI). Multiple pages download as a ZIP.`;
  }

  function updateConvertUi() {
    const hasPdf = Boolean(state.pdfDoc) && state.pageItems.length > 0;
    dom.pdfToImageUnavailable.hidden = hasPdf;
    dom.pdfToImageControls.hidden = !hasPdf;
    dom.exportImagesBtn.disabled = !hasPdf || convertBusy;
    dom.exportCurrentImageBtn.disabled = !hasPdf || convertBusy;
    dom.convertImagesBtn.disabled = convertBusy || pendingImages.length === 0;

    if (!convertBusy) {
      dom.imageConvertHint.textContent = pendingImages.length
        ? `${pendingImages.length} image${pendingImages.length === 1 ? "" : "s"} ready.`
        : "Add images to begin.";
    }

    if (hasPdf) {
      updatePdfImageMeta();
    } else {
      dom.pdfImageSummary.textContent = "No PDF open.";
      dom.pdfImageStatus.textContent = "Open a PDF to export images.";
    }
  }

  function setConvertBusy(busy, label = "", target = "pdf") {
    convertBusy = busy;
    updateConvertUi();
    if (label) {
      if (target === "image") dom.imageConvertHint.textContent = label;
      else dom.pdfImageStatus.textContent = label;
    }
  }

  function handleImageFiles(fileList) {
    const files = Array.from(fileList || []).filter(
      (file) => file.type.startsWith("image/") || /\.(png|jpe?g|webp|gif)$/i.test(file.name)
    );
    if (!files.length) {
      toast("Choose PNG, JPG, WEBP or GIF images.", "warning");
      return;
    }

    const room = Math.max(0, 40 - pendingImages.length);
    files.slice(0, room).forEach((file) => {
      pendingImages.push({
        id: `image-${imageIdCounter++}`,
        file,
        url: URL.createObjectURL(file),
      });
    });

    if (files.length > room) toast("Up to 40 images can be added at once.", "warning");
    renderPendingImages();
    updateConvertUi();
  }

  function renderPendingImages() {
    dom.imageFileList.innerHTML = pendingImages
      .map(
        (entry) => `
          <div class="convert-file">
            <img src="${entry.url}" alt="">
            <span class="convert-file-copy">
              <strong>${escapeHtml(entry.file.name)}</strong>
              <small>${formatBytes(entry.file.size)}</small>
            </span>
            <button class="icon-btn tiny" type="button" data-remove-image="${entry.id}" title="Remove image" aria-label="Remove ${escapeHtml(entry.file.name)}">
              <svg class="icon"><use href="#i-x"></use></svg>
            </button>
          </div>`
      )
      .join("");
  }

  function removePendingImage(id) {
    const index = pendingImages.findIndex((entry) => entry.id === id);
    if (index === -1) return;
    URL.revokeObjectURL(pendingImages[index].url);
    pendingImages.splice(index, 1);
    renderPendingImages();
    updateConvertUi();
  }

  async function imageToPdfAsset(file) {
    const url = URL.createObjectURL(file);
    try {
      const image = new Image();
      await new Promise((resolve, reject) => {
        image.onload = resolve;
        image.onerror = () => reject(new Error(`Could not read ${file.name}.`));
        image.src = url;
      });

      const width = image.naturalWidth || image.width;
      const height = image.naturalHeight || image.height;
      if (!width || !height) throw new Error(`Could not read ${file.name}.`);

      const shrink = Math.min(1, 4096 / Math.max(width, height));
      const outputWidth = Math.max(1, Math.round(width * shrink));
      const outputHeight = Math.max(1, Math.round(height * shrink));

      const canvas = document.createElement("canvas");
      canvas.width = outputWidth;
      canvas.height = outputHeight;
      const context = canvas.getContext("2d");
      const jpeg = file.type === "image/jpeg";
      if (jpeg) {
        context.fillStyle = "#FFFFFF";
        context.fillRect(0, 0, outputWidth, outputHeight);
      }
      context.drawImage(image, 0, 0, outputWidth, outputHeight);

      const blob = await new Promise((resolve) => canvas.toBlob(resolve, jpeg ? "image/jpeg" : "image/png", 0.92));
      if (!blob) throw new Error(`Could not convert ${file.name}.`);
      return {
        bytes: new Uint8Array(await blob.arrayBuffer()),
        kind: jpeg ? "jpg" : "png",
        width: outputWidth,
        height: outputHeight,
      };
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  function layoutImagePage(imageWidth, imageHeight, pageSize, margin) {
    if (pageSize === "match") {
      let width = imageWidth * 0.75;
      let height = imageHeight * 0.75;
      const cap = Math.min(1, 1000 / Math.max(width, height));
      width *= cap;
      height *= cap;
      return { pageWidth: width, pageHeight: height, x: 0, y: 0, width, height };
    }

    const base = pageSize === "letter" ? [612, 792] : [595.28, 841.89];
    const landscape = imageWidth > imageHeight;
    const pageWidth = landscape ? base[1] : base[0];
    const pageHeight = landscape ? base[0] : base[1];
    const availableWidth = Math.max(1, pageWidth - margin * 2);
    const availableHeight = Math.max(1, pageHeight - margin * 2);
    const fit = Math.min(availableWidth / imageWidth, availableHeight / imageHeight);
    const width = imageWidth * fit;
    const height = imageHeight * fit;
    return {
      pageWidth,
      pageHeight,
      x: (pageWidth - width) / 2,
      y: (pageHeight - height) / 2,
      width,
      height,
    };
  }

  async function convertImagesToPdf() {
    if (!pendingImages.length) return;
    const entries = [...pendingImages];
    setConvertBusy(true, "Creating PDF…", "image");

    try {
      const pdf = await PDFDocument.create();
      for (const entry of entries) {
        const asset = await imageToPdfAsset(entry.file);
        const image = asset.kind === "jpg" ? await pdf.embedJpg(asset.bytes) : await pdf.embedPng(asset.bytes);
        const layout = layoutImagePage(
          asset.width,
          asset.height,
          dom.imagePageSize.value,
          Number(dom.imageMargin.value) || 0
        );
        const page = pdf.addPage([layout.pageWidth, layout.pageHeight]);
        page.drawImage(image, {
          x: layout.x,
          y: layout.y,
          width: layout.width,
          height: layout.height,
        });
      }

      pdf.setTitle("Images converted with Docify");
      pdf.setAuthor("Docify");
      pdf.setCreator("Docify PDF Studio");
      pdf.setProducer("Docify PDF Studio");
      const bytes = await pdf.save();
      downloadBytes(bytes, `Docify Images ${timestampForFile()}.pdf`);
      toast(`${entries.length} image${entries.length === 1 ? "" : "s"} converted to PDF.`, "success");
      setConvertBusy(false);
      dom.imageConvertHint.textContent = "PDF downloaded.";
    } catch (error) {
      console.error(error);
      setConvertBusy(false);
      toast(error?.message || "Could not convert those images.", "error", 5000);
    }
  }

  function parsePageRange(value, total) {
    const raw = String(value || "").trim();
    if (!raw || raw.toLowerCase() === "all") {
      return Array.from({ length: total }, (_, index) => index + 1);
    }

    const pages = new Set();
    for (const part of raw.split(",")) {
      const token = part.trim();
      if (!token) continue;
      const match = token.match(/^(\d+)\s*(?:-\s*(\d+))?$/);
      if (!match) throw new Error(`Invalid page range: “${token}”.`);
      let start = Number(match[1]);
      let end = match[2] ? Number(match[2]) : start;
      if (start > end) [start, end] = [end, start];
      if (start < 1 || end > total) throw new Error(`Pages must be between 1 and ${total}.`);
      for (let page = start; page <= end; page += 1) pages.add(page);
    }

    if (!pages.size) throw new Error("Enter at least one page.");
    return Array.from(pages).sort((a, b) => a - b);
  }

  function canvasToBlob(canvas, type, quality) {
    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error("Could not create the image."));
      }, type, quality);
    });
  }

  async function exportPdfImages(onlyCurrent = false) {
    if (!state.pdfDoc) {
      toast("Open a PDF first.", "warning");
      return;
    }

    let pages;
    try {
      pages = onlyCurrent
        ? [state.currentPage]
        : parsePageRange(dom.pdfImageRange.value, state.pageItems.length);
    } catch (error) {
      toast(error.message, "error");
      return;
    }

    const format = dom.pdfImageFormat.value;
    const mime = format === "jpeg" ? "image/jpeg" : "image/png";
    const extension = format === "jpeg" ? "jpg" : "png";
    const requestedScale = Number(dom.pdfImageScale.value) || 2;
    let temporaryDocument = null;

    setConvertBusy(true, "Preparing the document…", "pdf");

    try {
      const editedBytes = await buildEditedPdf();
      temporaryDocument = await pdfjsLib.getDocument({ data: editedBytes.slice(0) }).promise;
      const files = [];

      for (let index = 0; index < pages.length; index += 1) {
        const pageNumber = pages[index];
        dom.pdfImageStatus.textContent = `Rendering page ${pageNumber} · ${index + 1} of ${pages.length}…`;
        const page = await temporaryDocument.getPage(pageNumber);
        let viewport = page.getViewport({ scale: requestedScale });
        const maxSide = Math.max(viewport.width, viewport.height);
        if (maxSide > 7000) {
          viewport = page.getViewport({ scale: requestedScale * (7000 / maxSide) });
        }

        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.floor(viewport.width));
        canvas.height = Math.max(1, Math.floor(viewport.height));
        const context = canvas.getContext("2d");
        context.fillStyle = "#FFFFFF";
        context.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: context, viewport }).promise;

        const blob = await canvasToBlob(canvas, mime, 0.92);
        files.push({
          name: `${baseFileName(state.fileName)}-page-${String(pageNumber).padStart(3, "0")}.${extension}`,
          blob,
        });
        canvas.width = 0;
        canvas.height = 0;
      }

      if (files.length === 1) {
        downloadBlob(files[0].blob, files[0].name);
      } else if (window.JSZip) {
        const zip = new window.JSZip();
        files.forEach((file) => zip.file(file.name, file.blob));
        const zipBlob = await zip.generateAsync({ type: "blob" });
        downloadBlob(zipBlob, `${baseFileName(state.fileName)} images ${timestampForFile()}.zip`);
      } else {
        files.forEach((file) => downloadBlob(file.blob, file.name));
      }

      toast(`${files.length} page${files.length === 1 ? "" : "s"} exported as ${format.toUpperCase()}.`, "success");
    } catch (error) {
      console.error(error);
      toast(error?.message || "Could not export those pages as images.", "error", 5000);
    } finally {
      if (temporaryDocument) {
        try {
          await temporaryDocument.destroy();
        } catch {
          /* ignore */
        }
      }
      setConvertBusy(false);
    }
  }

  /* ------------------------------------------------------------
     True Text · PDF/image text extraction
     ------------------------------------------------------------ */

  function updateTrueTextUi() {
    const hasFile = Boolean(trueTextFile);
    const hasOutput = Boolean(dom.trueTextOutput.value.trim());
    dom.trueTextFileInfo.hidden = !hasFile;
    dom.extractTrueTextBtn.disabled = !hasFile || trueTextBusy;
    dom.clearTrueTextBtn.disabled = trueTextBusy;
    dom.copyTrueTextBtn.disabled = !hasOutput || trueTextBusy;
    dom.saveTrueTextBtn.disabled = !hasOutput || trueTextBusy;
    dom.trueTextChars.textContent = `${dom.trueTextOutput.value.length.toLocaleString()} character${
      dom.trueTextOutput.value.length === 1 ? "" : "s"
    }`;
    if (!trueTextBusy) {
      dom.trueTextStatus.textContent = hasOutput
        ? "Text ready to copy."
        : hasFile
          ? `${trueTextFile.name} ready.`
          : "Add a PDF or image to begin.";
    }
  }

  function setTrueTextFile(file) {
    if (!file) return;
    const isPdf = file.type === "application/pdf" || /\.pdf$/i.test(file.name);
    const isImage = file.type.startsWith("image/") || /\.(png|jpe?g|webp|gif|bmp)$/i.test(file.name);
    if (!isPdf && !isImage) {
      toast("Choose a PDF or image file.", "warning");
      return;
    }
    trueTextFile = file;
    dom.trueTextFileName.textContent = file.name;
    dom.trueTextFileMeta.textContent = `${isPdf ? "PDF" : "Image"} · ${formatBytes(file.size)}`;
    dom.trueTextOutput.value = "";
    dom.trueTextProgress.textContent = "Ready.";
    updateTrueTextUi();
  }

  function clearTrueTextFile() {
    if (trueTextBusy) return;
    trueTextFile = null;
    dom.trueTextInput.value = "";
    dom.trueTextOutput.value = "";
    dom.trueTextProgress.textContent = "Ready.";
    updateTrueTextUi();
  }

  async function getOcrWorker() {
    if (!window.Tesseract) throw new Error("The OCR engine is not available.");
    if (!ocrWorkerPromise) {
      const base = document.baseURI;
      ocrWorkerPromise = window.Tesseract
        .createWorker("eng", 1, {
          workerPath: new URL("vendor/tesseract/worker.min.js", base).href,
          corePath: new URL("vendor/tesseract/tesseract-core-lstm.wasm.js", base).href,
          langPath: new URL("vendor/tessdata", base).href.replace(/\/$/, ""),
          logger: (message) => {
            if (message?.status) {
              const percent =
                typeof message.progress === "number" ? ` · ${Math.round(message.progress * 100)}%` : "";
              dom.trueTextProgress.textContent = `${message.status}${percent}`;
            }
          },
        })
        .then(async (worker) => {
          await worker.setParameters({
            preserve_interword_spaces: "1",
            tessedit_pageseg_mode: "3",
          });
          return worker;
        })
        .catch((error) => {
          ocrWorkerPromise = null;
          throw error;
        });
    }
    return ocrWorkerPromise;
  }

  function grayscaleForOcr(canvas) {
    const context = canvas.getContext("2d", { willReadFrequently: true });
    const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
    const { data } = imageData;
    for (let index = 0; index < data.length; index += 4) {
      const gray = data[index] * 0.299 + data[index + 1] * 0.587 + data[index + 2] * 0.114;
      const contrasted = clamp((gray - 128) * 1.18 + 128, 0, 255);
      data[index] = contrasted;
      data[index + 1] = contrasted;
      data[index + 2] = contrasted;
      data[index + 3] = 255;
    }
    context.putImageData(imageData, 0, 0);
    return canvas;
  }

  async function recognizeCanvas(canvas) {
    const worker = await getOcrWorker();
    const prepared = grayscaleForOcr(canvas);
    const result = await worker.recognize(prepared.toDataURL("image/png"), {}, { text: true });
    return (result?.data?.text || "").trim();
  }

  function textContentToPlainText(content) {
    const lines = new Map();
    for (const item of content.items || []) {
      if (!item.str || !item.transform) continue;
      const x = item.transform[4];
      const y = Math.round(item.transform[5] / 2) * 2;
      if (!lines.has(y)) lines.set(y, []);
      lines.get(y).push({ x, text: item.str });
    }

    return Array.from(lines.entries())
      .sort((a, b) => b[0] - a[0])
      .map(([, items]) =>
        items
          .sort((a, b) => a.x - b.x)
          .map((item) => item.text)
          .join(" ")
          .replace(/\s+/g, " ")
          .trim()
      )
      .filter(Boolean)
      .join("\n");
  }

  async function renderPdfPageForOcr(page, quality) {
    const requestedScale = quality === "best" ? 3 : 2.2;
    let viewport = page.getViewport({ scale: requestedScale });
    const maxSide = Math.max(viewport.width, viewport.height);
    if (maxSide > 4200) viewport = page.getViewport({ scale: requestedScale * (4200 / maxSide) });
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.floor(viewport.width));
    canvas.height = Math.max(1, Math.floor(viewport.height));
    const context = canvas.getContext("2d", { willReadFrequently: true });
    context.fillStyle = "#FFFFFF";
    context.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: context, viewport }).promise;
    return canvas;
  }

  async function imageFileToOcrCanvas(file) {
    const url = URL.createObjectURL(file);
    try {
      const image = new Image();
      await new Promise((resolve, reject) => {
        image.onload = resolve;
        image.onerror = () => reject(new Error("Could not read that image."));
        image.src = url;
      });
      const naturalWidth = image.naturalWidth || image.width;
      const naturalHeight = image.naturalHeight || image.height;
      const scale = Math.min(3, Math.max(1, 1800 / Math.max(naturalWidth, naturalHeight)));
      const maxScale = Math.min(scale, 3600 / Math.max(naturalWidth, naturalHeight));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(naturalWidth * maxScale));
      canvas.height = Math.max(1, Math.round(naturalHeight * maxScale));
      const context = canvas.getContext("2d", { willReadFrequently: true });
      context.fillStyle = "#FFFFFF";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      return canvas;
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  function appendTrueText(section) {
    const current = dom.trueTextOutput.value;
    dom.trueTextOutput.value = current ? `${current}\n\n${section}` : section;
    dom.trueTextOutput.scrollTop = dom.trueTextOutput.scrollHeight;
    updateTrueTextUi();
  }

  async function extractTrueText() {
    if (!trueTextFile || trueTextBusy) return;
    const file = trueTextFile;
    const quality = dom.trueTextQuality.value;
    const mode = dom.trueTextMode.value;
    trueTextBusy = true;
    dom.trueTextOutput.value = "";
    dom.trueTextStatus.textContent = "Preparing…";
    dom.trueTextProgress.textContent = "Preparing…";
    updateTrueTextUi();

    try {
      const isPdf = file.type === "application/pdf" || /\.pdf$/i.test(file.name);
      if (isPdf) {
        const buffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: new Uint8Array(buffer.slice(0)) }).promise;
        try {
          for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
            dom.trueTextStatus.textContent = `Reading page ${pageNumber} of ${pdf.numPages}…`;
            dom.trueTextProgress.textContent = `Page ${pageNumber} of ${pdf.numPages}`;
            const page = await pdf.getPage(pageNumber);
            let pageText = "";
            if (mode !== "ocr") {
              const content = await page.getTextContent();
              pageText = textContentToPlainText(content);
            }

            if (pageText.replace(/\s/g, "").length < 8 || mode === "ocr") {
              dom.trueTextStatus.textContent = `Recognizing page ${pageNumber} of ${pdf.numPages}…`;
              const canvas = await renderPdfPageForOcr(page, quality);
              pageText = await recognizeCanvas(canvas);
              canvas.width = 0;
              canvas.height = 0;
            }

            appendTrueText(`--- Page ${pageNumber} ---\n${pageText || "[No English text detected]"}`);
          }
        } finally {
          await pdf.destroy();
        }
      } else {
        dom.trueTextStatus.textContent = "Recognizing image…";
        const canvas = await imageFileToOcrCanvas(file);
        const text = await recognizeCanvas(canvas);
        canvas.width = 0;
        canvas.height = 0;
        appendTrueText(text || "[No English text detected]");
      }

      dom.trueTextProgress.textContent = `Done · ${dom.trueTextOutput.value.length.toLocaleString()} characters`;
      dom.trueTextStatus.textContent = "Text ready to copy.";
    } catch (error) {
      console.error(error);
      dom.trueTextProgress.textContent = "Extraction failed.";
      dom.trueTextStatus.textContent = error?.message || "Could not extract text.";
      toast(error?.message || "Could not extract text.", "error", 5000);
    } finally {
      trueTextBusy = false;
      updateTrueTextUi();
    }
  }

  async function copyTrueText() {
    const text = dom.trueTextOutput.value;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      toast("Detected text copied.", "success", 1800);
    } catch {
      dom.trueTextOutput.focus();
      dom.trueTextOutput.select();
      document.execCommand("copy");
      toast("Detected text copied.", "success", 1800);
    }
  }

  function saveTrueText() {
    const text = dom.trueTextOutput.value;
    if (!text || !trueTextFile) return;
    const name = trueTextFile.name.replace(/\.[^.]+$/, "") || "docify-text";
    downloadBlob(new Blob([text], { type: "text/plain;charset=utf-8" }), `${name} — text.txt`);
  }

  /* ------------------------------------------------------------
     Event wiring
     ------------------------------------------------------------ */

  function bindEvents() {
    dom.openBtn.addEventListener("click", openFilePicker);
    dom.emptyOpenBtn.addEventListener("click", openFilePicker);
    dom.fileInput.addEventListener("change", () => {
      const file = dom.fileInput.files?.[0];
      if (file) void openFile(file);
    });

    ["dragenter", "dragover"].forEach((eventName) => {
      window.addEventListener(eventName, (event) => {
        const hasFiles = Array.from(event.dataTransfer?.types || []).includes("Files");
        if (!hasFiles) return;
        event.preventDefault();
        if (dom.convertDialog.open) return;
        if (event.dataTransfer) event.dataTransfer.dropEffect = "copy";
        dom.dropOverlay.hidden = false;
      });
    });

    window.addEventListener("dragleave", (event) => {
      if (event.relatedTarget === null) dom.dropOverlay.hidden = true;
    });

    window.addEventListener("drop", (event) => {
      event.preventDefault();
      dom.dropOverlay.hidden = true;
      if (dom.convertDialog.open) return;
      const file = event.dataTransfer?.files?.[0];
      if (file) void openFile(file);
    });

    dom.saveBtn.addEventListener("click", () => void saveDocument());
    dom.printBtn.addEventListener("click", () => void printDocument());
    dom.convertBtn.addEventListener("click", () => openConvertDialog());
    dom.editModeBtn.addEventListener("click", () => setEditMode(!state.editMode));

    dom.prevPageBtn.addEventListener("click", () => goToPage(state.currentPage - 1));
    dom.nextPageBtn.addEventListener("click", () => goToPage(state.currentPage + 1));
    dom.pageInput.addEventListener("change", () => goToPage(Number(dom.pageInput.value), false));
    dom.pageInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        goToPage(Number(dom.pageInput.value), false);
        dom.pageInput.blur();
      }
    });

    dom.zoomOutBtn.addEventListener("click", () => setScale(state.scale / 1.15));
    dom.zoomInBtn.addEventListener("click", () => setScale(state.scale * 1.15));
    dom.fitWidthBtn.addEventListener("click", () => fitWidth(true));

    dom.searchToggleBtn.addEventListener("click", toggleSearch);
    dom.searchCloseBtn.addEventListener("click", closeSearch);
    dom.searchInput.addEventListener("input", () => {
      window.clearTimeout(searchTimer);
      searchTimer = window.setTimeout(() => void runSearch(dom.searchInput.value), 220);
    });
    dom.searchInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        goToSearchResult(state.search.index + (event.shiftKey ? -1 : 1));
      }
      if (event.key === "Escape") closeSearch();
    });
    dom.searchPrevBtn.addEventListener("click", () => goToSearchResult(state.search.index - 1));
    dom.searchNextBtn.addEventListener("click", () => goToSearchResult(state.search.index + 1));
    dom.searchResults.addEventListener("click", (event) => {
      const button = event.target.closest(".search-result");
      if (button) goToSearchResult(Number(button.dataset.index));
    });

    dom.rotatePageBtn.addEventListener("click", () => void rotateCurrentPage());
    dom.addPageBtn.addEventListener("click", () => void addBlankPage());
    dom.deletePageBtn.addEventListener("click", () => void deleteCurrentPage());

    dom.toolGroup.addEventListener("click", (event) => {
      const button = event.target.closest(".tool");
      if (button?.dataset.tool) setTool(button.dataset.tool);
    });

    dom.swatches.addEventListener("click", (event) => {
      const swatch = event.target.closest(".swatch");
      if (!swatch) return;
      state.colors[state.tool] = swatch.dataset.color.toUpperCase();
      if (state.tool === "text") dom.textColorInput.value = state.colors.text;
      updateToolOptions();
    });

    dom.customColorInput.addEventListener("input", () => {
      state.colors[state.tool] = dom.customColorInput.value.toUpperCase();
      if (state.tool === "text") dom.textColorInput.value = state.colors.text;
      updateToolOptions();
    });

    dom.strokeRange.addEventListener("input", () => {
      state.strokeWidth = Number(dom.strokeRange.value);
      dom.strokeValue.textContent = String(state.strokeWidth);
    });

    dom.shapeOptions.addEventListener("click", (event) => {
      const kind = event.target.closest("[data-shape-kind]");
      if (!kind) return;
      state.shapeKind = kind.dataset.shapeKind;
      updateToolOptions();
    });
    dom.shapeFillToggle.addEventListener("change", () => {
      state.shapeFill = dom.shapeFillToggle.checked;
      updateToolOptions();
    });
    dom.shapeFillColor.addEventListener("input", () => {
      state.shapeFillColor = dom.shapeFillColor.value.toUpperCase();
    });
    dom.shapeFillOpacity.addEventListener("input", () => {
      state.shapeFillOpacity = Number(dom.shapeFillOpacity.value) / 100;
      dom.shapeFillOpacityValue.textContent = `${dom.shapeFillOpacity.value}%`;
    });

    dom.textOpacity.addEventListener("input", () => {
      dom.textOpacityValue.textContent = `${dom.textOpacity.value}%`;
    });
    dom.editOpacity.addEventListener("input", () => {
      dom.editOpacityValue.textContent = `${dom.editOpacity.value}%`;
    });
    dom.editBackgroundMode.addEventListener("change", updateBackgroundModeUi);

    dom.textFontBtn.addEventListener("click", () => openFontPicker("text"));
    dom.editFontBtn.addEventListener("click", () => openFontPicker("editText"));
    dom.fontSearch.addEventListener("input", renderFontList);
    dom.fontList.addEventListener("click", (event) => {
      const row = event.target.closest(".font-row");
      if (row) chooseFont(row.dataset.fontKey);
    });
    dom.fontLoadBtn.addEventListener("click", () => void loadInstalledFonts());
    dom.fontCloseBtn.addEventListener("click", closeFontPicker);
    dom.fontCancelBtn.addEventListener("click", closeFontPicker);
    dom.fontDialog.addEventListener("close", () => {
      fontPickerTarget = null;
    });

    dom.undoBtn.addEventListener("click", undo);
    dom.redoBtn.addEventListener("click", redo);

    dom.sidebarOpenBtn.addEventListener("click", () => setSidebarOpen(true));
    dom.sidebarCloseBtn.addEventListener("click", () => setSidebarOpen(false));

    $$("[data-sidebar-tab]").forEach((button) => {
      button.addEventListener("click", () => switchSidebarTab(button.dataset.sidebarTab));
    });

    dom.thumbnailsPane.addEventListener("click", (event) => {
      const thumb = event.target.closest(".thumb");
      if (!thumb) return;
      goToPage(Number(thumb.dataset.index), true);
      if (isCompact()) setSidebarOpen(false);
    });

    dom.thumbnailsPane.addEventListener("dragstart", (event) => {
      const thumb = event.target.closest(".thumb");
      if (!thumb) return;
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", thumb.dataset.pageId);
      thumb.classList.add("dragging");
    });
    dom.thumbnailsPane.addEventListener("dragover", (event) => {
      const thumb = event.target.closest(".thumb");
      if (!thumb) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = "move";
      $$(".thumb.drag-over", dom.thumbnailsPane).forEach((item) => item.classList.remove("drag-over"));
      thumb.classList.add("drag-over");
    });
    dom.thumbnailsPane.addEventListener("dragleave", (event) => {
      const thumb = event.target.closest(".thumb");
      if (thumb) thumb.classList.remove("drag-over");
    });
    dom.thumbnailsPane.addEventListener("drop", (event) => {
      const thumb = event.target.closest(".thumb");
      if (!thumb) return;
      event.preventDefault();
      const sourceId = event.dataTransfer.getData("text/plain");
      thumb.classList.remove("drag-over");
      if (sourceId) void movePage(sourceId, thumb.dataset.pageId);
    });
    dom.thumbnailsPane.addEventListener("dragend", () => {
      $$(".thumb.dragging, .thumb.drag-over", dom.thumbnailsPane).forEach((thumb) => {
        thumb.classList.remove("dragging", "drag-over");
      });
    });

    dom.outlinePane.addEventListener("click", (event) => {
      const button = event.target.closest(".outline-item");
      if (!button || button.disabled) return;
      goToPage(Number(button.dataset.page), true);
      if (isCompact()) setSidebarOpen(false);
    });

    dom.viewer.addEventListener("scroll", onViewerScroll, { passive: true });
    dom.backToTopBtn.addEventListener("click", () => dom.viewer.scrollTo({ top: 0, behavior: "smooth" }));

    dom.themeToggle.addEventListener("click", () => {
      const resolved = document.documentElement.dataset.theme;
      applyTheme(resolved === "dark" ? "light" : "dark");
    });
    dom.settingsBtn.addEventListener("click", () => dom.settingsDialog.showModal());
    dom.onboardingStart.addEventListener("click", dismissTour);
    dom.themeCards.addEventListener("click", (event) => {
      const card = event.target.closest("[data-theme-choice]");
      if (card) applyTheme(card.dataset.themeChoice);
    });
    dom.accentSwatches.addEventListener("click", (event) => {
      const swatch = event.target.closest("[data-accent]");
      if (swatch) applyAccent(swatch.dataset.accent);
    });
    dom.reduceTransparency.addEventListener("change", () => {
      applyTransparency(dom.reduceTransparency.checked ? "reduced" : "full");
    });

    dom.pages.addEventListener("pointerdown", handleTextLayerClick);

    dom.textForm.addEventListener("submit", commitTextAnnotation);
    [dom.textCancelBtn, dom.textCancelBtn2].forEach((button) => button.addEventListener("click", closeTextDialog));

    dom.editTextForm.addEventListener("submit", commitTextEdit);
    [dom.editTextCancelBtn, dom.editTextCancelBtn2].forEach((button) =>
      button.addEventListener("click", closeTextEditDialog)
    );

    dom.convertCloseBtn.addEventListener("click", () => dom.convertDialog.close());
    $$("[data-convert-tab]").forEach((button) => {
      button.addEventListener("click", () => switchConvertTab(button.dataset.convertTab));
    });
    dom.chooseImagesBtn.addEventListener("click", () => dom.imageInput.click());
    dom.imageInput.addEventListener("change", () => {
      handleImageFiles(dom.imageInput.files);
      dom.imageInput.value = "";
    });
    ["dragenter", "dragover"].forEach((eventName) => {
      dom.imageDropZone.addEventListener(eventName, (event) => {
        event.preventDefault();
        event.stopPropagation();
        dom.imageDropZone.classList.add("over");
      });
    });
    ["dragleave", "drop"].forEach((eventName) => {
      dom.imageDropZone.addEventListener(eventName, (event) => {
        event.preventDefault();
        event.stopPropagation();
        dom.imageDropZone.classList.remove("over");
      });
    });
    dom.imageDropZone.addEventListener("drop", (event) => {
      if (event.dataTransfer?.files?.length) handleImageFiles(event.dataTransfer.files);
    });
    dom.imageFileList.addEventListener("click", (event) => {
      const button = event.target.closest("[data-remove-image]");
      if (button) removePendingImage(button.dataset.removeImage);
    });
    dom.convertImagesBtn.addEventListener("click", () => void convertImagesToPdf());
    dom.exportImagesBtn.addEventListener("click", () => void exportPdfImages(false));
    dom.exportCurrentImageBtn.addEventListener("click", () => void exportPdfImages(true));
    [dom.pdfImageFormat, dom.pdfImageScale].forEach((control) => {
      control.addEventListener("change", updatePdfImageMeta);
    });

    dom.chooseTrueTextBtn.addEventListener("click", () => dom.trueTextInput.click());
    dom.trueTextInput.addEventListener("change", () => {
      setTrueTextFile(dom.trueTextInput.files?.[0]);
      dom.trueTextInput.value = "";
    });
    dom.clearTrueTextBtn.addEventListener("click", clearTrueTextFile);
    dom.extractTrueTextBtn.addEventListener("click", () => void extractTrueText());
    dom.copyTrueTextBtn.addEventListener("click", () => void copyTrueText());
    dom.saveTrueTextBtn.addEventListener("click", saveTrueText);
    ["dragenter", "dragover"].forEach((eventName) => {
      dom.trueTextDropZone.addEventListener(eventName, (event) => {
        event.preventDefault();
        event.stopPropagation();
        dom.trueTextDropZone.classList.add("over");
      });
    });
    ["dragleave", "drop"].forEach((eventName) => {
      dom.trueTextDropZone.addEventListener(eventName, (event) => {
        event.preventDefault();
        event.stopPropagation();
        dom.trueTextDropZone.classList.remove("over");
      });
    });
    dom.trueTextDropZone.addEventListener("drop", (event) => {
      setTrueTextFile(event.dataTransfer?.files?.[0]);
    });

    [dom.textDialog, dom.editTextDialog, dom.fontDialog, dom.convertDialog, dom.settingsDialog, dom.confirmDialog].forEach((dialog) => {
      dialog.addEventListener("click", (event) => {
        if (event.target === dialog) dialog.close();
      });
    });
    dom.textDialog.addEventListener("close", () => {
      activeTextTarget = null;
    });
    dom.editTextDialog.addEventListener("close", () => {
      activeTextEditTarget = null;
    });

    dom.viewer.addEventListener("keydown", (event) => {
      if (event.key === "PageDown") {
        event.preventDefault();
        goToPage(state.currentPage + 1);
      } else if (event.key === "PageUp") {
        event.preventDefault();
        goToPage(state.currentPage - 1);
      }
    });

    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (state.fitMode === "width" && state.pageItems.length) fitWidth(true);
      }, 160);
    });

    window.addEventListener("keydown", handleKeyboard);
    window.addEventListener("beforeunload", (event) => {
      if (!state.dirty) return;
      event.preventDefault();
      event.returnValue = "";
    });
  }

  function handleKeyboard(event) {
    if (
      document.documentElement.dataset.firstRun === "true" &&
      !dom.onboarding.hidden &&
      event.key === "Escape"
    ) {
      event.preventDefault();
      dismissTour();
      return;
    }

    const modifier = event.metaKey || event.ctrlKey;
    const key = event.key.toLowerCase();
    const typing = isTypingTarget();
    const dialogOpen = Boolean(document.querySelector("dialog[open]"));

    if (modifier && key === "o") {
      event.preventDefault();
      openFilePicker();
      return;
    }
    if (modifier && key === "s") {
      event.preventDefault();
      void saveDocument();
      return;
    }
    if (modifier && key === "p") {
      event.preventDefault();
      void printDocument();
      return;
    }
    if (modifier && key === "e" && !typing) {
      event.preventDefault();
      setEditMode(!state.editMode);
      return;
    }
    if (modifier && key === "z" && !typing) {
      event.preventDefault();
      if (event.shiftKey) redo();
      else undo();
      return;
    }
    if (modifier && key === "y" && !typing) {
      event.preventDefault();
      redo();
      return;
    }
    if (modifier && (key === "+" || key === "=")) {
      event.preventDefault();
      setScale(state.scale * 1.15);
      return;
    }
    if (modifier && key === "-") {
      event.preventDefault();
      setScale(state.scale / 1.15);
      return;
    }

    if (typing || dialogOpen || modifier || event.altKey) return;

    const editing = state.editMode;
    if (editing && key === "v") setTool("select");
    else if (editing && key === "x") setTool("editText");
    else if (editing && key === "h") setTool("highlight");
    else if (editing && key === "p") setTool("pen");
    else if (editing && key === "t") setTool("text");
    else if (editing && key === "r") setTool("shape");
    else if (editing && key === "c") setTool("contentFill");
    else if (editing && key === "e") setTool("eraser");
    else if (key === "arrowleft") {
      event.preventDefault();
      goToPage(state.currentPage - 1);
    } else if (key === "arrowright") {
      event.preventDefault();
      goToPage(state.currentPage + 1);
    } else if (key === "escape") {
      if (!dom.searchPanel.classList.contains("hidden")) closeSearch();
      else if (isCompact()) setSidebarOpen(false);
    }
  }

  /* ------------------------------------------------------------
     Boot
     ------------------------------------------------------------ */

  function init() {
    applyTheme(state.theme, false);
    applyAccent(state.accent, false);
    applyTransparency(localStorage.getItem("docify-transparency") || "full", false);
    if (!/Mac|iPhone|iPad/.test(navigator.platform)) {
      $$(".shortcut-grid kbd").forEach((key) => {
        if (key.textContent === "⌘") key.textContent = "Ctrl";
      });
    }
    bindEvents();
    setupDesktopWindowChrome();
    setupInstallPrompt();
    setTool("select");
    updateFontLabels();
    updateControls();
    updateDocumentChrome();
    updateToolOptions();
    updateTrueTextUi();
    switchSidebarTab("thumbs");
    rebuildThumbnails();
    void loadOutline();
    if (document.documentElement.dataset.firstRun === "true") dom.appWindow.inert = true;
    startTour();
    void openIncomingDesktopPdf();
    themeMedia.addEventListener?.("change", () => {
      if (state.theme === "system") applyTheme("system", false);
    });

    if (
      "serviceWorker" in navigator &&
      location.protocol.startsWith("http") &&
      !new URLSearchParams(location.search).has("desktop")
    ) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("sw.js").catch((error) => console.warn("Service worker failed", error));
      });
    }
  }

  init();
})();
