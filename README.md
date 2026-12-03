# mmm-elf-chart
A simple integration to elfchart.com

MagicMirror² module (`MMM-ElfChart`) that renders elfchart.com in an Electron `<webview>`
and hides page chrome with `insertCSS()`. Requires `webviewTag: true` in the Electron
`webPreferences` of MagicMirror.

```js
{
  module: "MMM-ElfChart",
  position: "fullscreen_below",
  config: {
    shareLink: "https://elfchart.com/...", // 'Copy Share Link' URL
    width: "800px", height: "600px",
    refreshInterval: 0,                    // ms; 0 = rely on the site
    hideThemeToggle: true, hideSoundToggle: true,
    hideBanner: true, hideFooter: true, hideSnow: false,
    selectors: {},                         // override CSS selectors
    extraCSS: ""
  }
}
```
