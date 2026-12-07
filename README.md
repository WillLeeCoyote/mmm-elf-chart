# MMM-ElfChart

A simple MagicMirror² module that displays an ElfChart share link in an Electron `<webview>`.

## Highlights
- Uses the viewer-specific link copied from ElfChart
- Displays one selected ElfChart card, fitted to the configured view dimensions
- Defaults to dark mode and supports an optional refresh interval
- Optional hiding of the theme toggle, sound toggle, banner, footer, and snow effect
- Uses Electron `insertCSS()` to leave only the chart visible

## Requirements
- MagicMirror² running in Electron
- Electron `webviewTag` enabled in MagicMirror's `electronOptions`
- An ElfChart share link

## Installation
Clone this repo into MagicMirror's `modules` directory as `MMM-ElfChart`:

```bash
cd ~/MagicMirror/modules
git clone https://github.com/WillLeeCoyote/mmm-elf-chart MMM-ElfChart
```

## Config
Add the module to `config/config.js`. Enable `webviewTag` in the Electron options and add the module:

```js
electronOptions: {
  webPreferences: {
    contextIsolation: true,
    nodeIntegration: false,
    webviewTag: true
  }
},

modules: [
  {
    module: "MMM-ElfChart",
    position: "fullscreen_below",
    config: {
      shareLink: "https://elfchart.com/your-share-link",
      width: "800px",
      height: "600px",
      cardIndex: 0,
      darkMode: true,
      opacity: 1,
      refreshInterval: 0,
      hideControls: true,
      hideBanner: true,
      hideFooter: true,
      hideSnow: false
    }
  }
]
```

Keep any other existing `electronOptions` and `modules` entries in your MagicMirror config.
The default selectors are guesses based on common page markup. If they do not match the live
site, override them with selectors for the relevant controls.

## Options
| Option | Default | Description |
| --- | --- | --- |
| `shareLink` | `https://elfchart.com` | ElfChart viewer share link |
| `width` | `800px` | Webview width |
| `height` | `600px` | Webview height |
| `cardIndex` | `0` | Zero-based index of the `.elf-card` to display |
| `darkMode` | `true` | Apply ElfChart's dark theme |
| `refreshInterval` | `0` | Reload interval in milliseconds; `0` leaves refreshing to ElfChart |
| `opacity` | `1` | Webview opacity from `0` (transparent) to `1` (opaque) |
| `hideControls` | `true` | Hide the sound and theme controls in `.app-topbar` |
| `hideBanner` | `true` | Hide the chart banner |
| `hideFooter` | `true` | Hide the footer |
| `hideSnow` | `false` | Hide the snow effect |
| `selectors` | See module defaults | CSS selectors used for each hide option (`.app-topbar`, `.command-strip`, and `footer` by default) |
| `extraCSS` | `""` | Additional CSS to inject into the page |

## Local testing with Docker
The Compose setup runs MagicMirror in Electron inside a virtual display and exposes that display
through noVNC. This exercises the `<webview>` and injected CSS; opening MagicMirror's server-only
page in a regular browser will not support Electron's `<webview>`.

1. Copy `.env.example` to `.env` and set `ELFCHART_SHARE_LINK` to a viewer share link.
2. From this repository, build and start the test mirror:

   ```bash
   docker compose up --build
   ```

3. Open <http://localhost:6080/vnc.html>, click **Connect**, and inspect the running mirror.
4. Stop the container with `Ctrl+C` (or run `docker compose down`).

The local module directory is mounted into the container, so changes are available after restarting
the app. This test setup is for local development and does not add a production Docker deployment.

## Troubleshooting
- Confirm the module folder is named `MMM-ElfChart`.
- Confirm MagicMirror is running in Electron and `webviewTag: true` is enabled.
- Confirm `shareLink` is the viewer link copied from ElfChart.
- If an element remains visible or the wrong content is hidden, override the matching entry in
  `selectors`.
- If the app does not load, confirm the mirror has internet access to `elfchart.com`.
- If emojis appear as boxes on the host, install an emoji font such as Noto Color Emoji and restart
  MagicMirror. The Docker test image includes Noto Color Emoji.
