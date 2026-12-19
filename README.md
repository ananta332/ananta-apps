# Ananta — Lightweight Windows Apps

Clean portfolio and download hub for free, low-CPU Windows utilities built by **Ananta**, hosted via **GitHub Pages** and distributed through **GitHub Releases**.

## Included Apps
| App | Version | Installer | Highlights |
| --- | --- | --- | --- |
| **Potato Minecraft Launcher** | `v5.0.0` | `34.4 MB` | Multi-loader, Modrinth browser, FPS Boost Pack, 3D skin/cape viewer |
| **ADM Pro** | `v7.0` | `53.2 MB` | 8-connection downloads, yt-dlp + FFmpeg, browser extension capture |
| **ABS Studio** | `v1.0` | `100.8 MB` | QuickSync GPU H.264 recording, DXGI capture, WASAPI audio mixing |
| **LiteDroid** | Prototype | Source only | Paused low-CPU Android emulator research project |

## Quick Configuration
Open `assets/js/config.js` and update `githubUsername` (and `repoName` if renamed):

```js
window.SITE_CONFIG = {
  githubUsername: "your-username",
  repoName: "ananta-apps",
  ...
};
```

Every GitHub link, Issues link, Releases link, and installer download URL updates automatically.

## Hosting
1. Push this folder to a public GitHub repository (do **not** commit `.exe` files — `.gitignore` already excludes them).
2. Enable **Settings → Pages → Deploy from a branch (`main` / root)**.
3. Upload each installer `.exe` under **Releases** using the matching tag in `assets/js/config.js`.

See [GITHUB_SETUP.md](GITHUB_SETUP.md) for the complete step-by-step guide.
