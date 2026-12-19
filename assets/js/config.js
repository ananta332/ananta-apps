/**
 * Central site configuration.
 * Replace `githubUsername` with your actual GitHub username once your repo is ready.
 * Every profile link, release link, issue link, and installer download URL updates automatically.
 */
window.SITE_CONFIG = {
  githubUsername: "ananta332",
  repoName: "ananta-apps",
  apps: [
    {
      id: "potato-mc-launcher",
      name: "Potato Minecraft Launcher",
      version: "v5.0.0",
      sizeLabel: "34.4 MB",
      platform: "Windows 10/11",
      updated: "Dec 2026",
      status: "ready",
      icon: "assets/icons/potato-mc-icon.png",
      releaseTag: "potato-mc-v5.0.0",
      // GitHub Releases replaces spaces with dots when uploading installers.
      assetName: "Potato.Minecraft.Launcher.Setup.exe",
      sha256: "53e6eaa5d2b39c19b536c0d521f99c8cb4e29c335a0a50cc956918637e03176d",
      shortDescription: "Modern low-spec Minecraft launcher with multi-loader support, built-in Modrinth browser, 1-click FPS boost pack, and 3D skin/cape preview.",
      fullDescription: "Pro Studio Edition built for smooth Minecraft gaming on potato PCs. Manage instances across multiple mod loaders, browse Modrinth mods and shaders inside the launcher, back up your worlds, and diagnose crashes automatically.",
      highlights: ["Multi-Loader", "Modrinth + FPS Pack", "3D Skin Viewer"],
      screenshots: [
        { src: "assets/screenshots/potato-home.webp", caption: "Play & Launch — Fabric, FPS Ultra Mode & 3D character preview" },
        { src: "assets/screenshots/potato-skins.webp", caption: "Account & 3D Skin Studio — Free / Ely.by accounts, capes & Elytra" },
        { src: "assets/screenshots/potato-versions.webp", caption: "Version & Java Runtime Manager — Java 8, 17 & 21 in one click" },
        { src: "assets/screenshots/potato-worlds.webp", caption: "Worlds & Gallery — 1-click .zip world backup & screenshot viewer" },
        { src: "assets/screenshots/potato-settings.webp", caption: "Settings & Themes — RAM slider, scenic themes & custom wallpaper" }
      ],
      features: [
        "Unified engine: Fabric, Vanilla, NeoForge, Forge, Quilt & OptiFine",
        "Built-in Modrinth browser (Mods, Shaders, Resource Packs)",
        "1-click Potato PC FPS Boost Pack & easy mod toggle",
        "360° interactive 3D skin & cape preview viewer",
        "Offline account + Ely.by login & local skin bridge",
        "World backup manager (.zip) & screenshot gallery",
        "Real hardware RAM auto-detection & hide-on-launch",
        "Live game console, news strip & auto crash analyzer",
        "Dark / Light / System UI + 5 scenic hero themes"
      ],
      note: "Supports offline accounts and Ely.by login. Official Microsoft account OAuth login is not currently included."
    },
    {
      id: "adm-pro",
      name: "ADM Pro",
      version: "v7.0",
      sizeLabel: "53.2 MB",
      platform: "Windows 10/11",
      updated: "Dec 2026",
      status: "ready",
      icon: "assets/icons/adm-icon.png",
      releaseTag: "adm-pro-v7.0",
      assetName: "ADM_Pro_Setup.exe",
      sha256: "78b619c0cd40c25d0cd5050bfb9677784c9540cda677c4a3a1b46f6062c9b86f",
      shortDescription: "Fast multi-connection download manager with browser extension capture, yt-dlp video/audio downloader, and automatic file categorization.",
      fullDescription: "ADM Pro (Ananta Download Manager) combines multi-threaded HTTP downloads with built-in yt-dlp + FFmpeg media downloading, smart browser extension capture, and clean automatic folder sorting for Programs, Video, Music, Compressed files, and Documents.",
      highlights: ["8-Thread Speed", "yt-dlp + FFmpeg", "Browser Capture"],
      screenshots: [
        { src: "assets/screenshots/adm-yt-menu.webp", caption: "Browser extension — 4K/2K/1080p video & MP3 320kbps quality picker" },
        { src: "assets/screenshots/adm-new-dl.webp", caption: "New Download dialog — auto category, 8 connections & subtitles" },
        { src: "assets/screenshots/adm-progress.webp", caption: "Live download progress — real-time speed graph & multi-connection view" },
        { src: "assets/screenshots/adm-complete.webp", caption: "Download Complete popup — open file or folder in one click" }
      ],
      features: [
        "Multi-connection downloads (up to 8 parallel threads)",
        "Built-in yt-dlp + FFmpeg video & audio extraction",
        "Browser extension integration with 4-layer filename detection",
        "Auto-sorted folders: Programs, Video, Music, Compressed, Docs",
        "Speed limiter, proxy settings & configurable retries",
        "Optional clipboard monitor & subtitle downloads",
        "System tray mode & optional start-with-Windows",
        "Completion popup notifications with sound toggle"
      ],
      note: "Websites protected by Cloudflare human verification (HTTP 403) should be downloaded directly through your browser by toggling the ADM extension OFF temporarily."
    },
    {
      id: "abs-studio",
      name: "ABS Studio",
      version: "v1.0",
      sizeLabel: "100.8 MB",
      platform: "Windows 10/11",
      updated: "Dec 2026",
      status: "ready",
      icon: "assets/icons/abs-icon.png",
      releaseTag: "abs-studio-v1.0",
      assetName: "ABS_Setup.exe",
      sha256: "7ff951881e0b403225e1d465aef1bc6d1564b358a63d0f61c56a1c85171de09c",
      shortDescription: "OBS-inspired screen recorder engineered for ultra-low CPU usage with Intel QuickSync GPU encoding and live desktop + mic audio mixing.",
      fullDescription: "ABS Studio keeps recording smooth even on older dual-core laptops. It uses DXGI Desktop Duplication with automatic GDI fallback and auto-pauses the live preview during recording to drop UI CPU usage near 0%.",
      highlights: ["QuickSync GPU", "DXGI Capture", "WASAPI Audio"],
      screenshots: [
        { src: "assets/screenshots/abs-studio.webp", caption: "ABS Studio main workspace — Scenes, Sources, Audio Mixer & QuickSync H.264 (CPU: 3.7%)" }
      ],
      features: [
        "Hardware GPU H.264 encoding via Intel QuickSync (h264_mf)",
        "DXGI Desktop Duplication (ddagrab) with GDI auto-fallback",
        "Auto-pause live preview while recording (~0% UI CPU)",
        "Real-time WASAPI Loopback desktop audio + mic mixing",
        "Instant PNG screenshots and pause/resume support",
        "Setup wizard with Desktop/Start Menu shortcuts & clean uninstaller"
      ],
      hotkeys: [
        { key: "F9", action: "Start / Stop Recording" },
        { key: "F10", action: "Pause / Resume" },
        { key: "F11", action: "Take Screenshot" },
        { key: "Ctrl + Shift + M", action: "Mute / Unmute Mic" }
      ],
      note: "Recorded videos are saved under Videos\\ABS and remain safely preserved even if you uninstall the app."
    },
    {
      id: "litedroid",
      name: "LiteDroid",
      version: "Prototype",
      sizeLabel: "Source only",
      platform: "Windows (Lab)",
      updated: "Dec 2026",
      status: "paused",
      icon: "",
      fallbackLetter: "L",
      releaseTag: "",
      assetName: "",
      sha256: "",
      shortDescription: "Experimental ultra-light Android emulator concept built to explore low-CPU virtualization. Currently paused with binaries cleaned up.",
      fullDescription: "LiteDroid started as an experiment to build a lighter Android emulator alternative for low-spec Windows laptops. Right now the project is intentionally paused and all heavy runtime dependencies (QEMU, ADB, disk images) have been cleaned up while keeping the source code archived for future exploration.",
      highlights: ["Low-CPU Research", "Paused"],
      features: [
        "Prototype architecture kept as archived source code",
        "Designed around minimal disk & RAM footprint",
        "Temporarily paused — no public installer available yet"
      ],
      note: "No downloadable build is published for LiteDroid right now."
    }
  ]
};
