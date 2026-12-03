/* MagicMirror² module: shows elfchart.com using an Electron <webview>.
 * Page chrome is hidden with webview.insertCSS() so only the site output shows. */
Module.register("MMM-ElfChart", {
	defaults: {
		// Copy Share Link URL from elfchart.com; works for any viewer.
		shareLink: "https://elfchart.com",
		width: "800px",
		height: "600px",
		// Reload interval in ms; 0 leaves refreshing to the Firebase app.
		refreshInterval: 0,
		hideThemeToggle: true,
		hideSoundToggle: true,
		hideBanner: true,
		hideFooter: true,
		hideSnow: false,
		// Selectors are best guesses; override to match the live site.
		selectors: {
			themeToggle: "[aria-label*='theme' i], [aria-label*='dark' i], [class*='theme-toggle' i]",
			soundToggle: "[aria-label*='sound' i], [aria-label*='mute' i], [class*='sound' i]",
			banner: "header, [class*='banner' i]",
			footer: "footer, [class*='footer' i]",
			snow: "[class*='snow' i], canvas[id*='snow' i]"
		},
		extraCSS: ""
	},

	// Builds the CSS to inject, from the hide* options.
	buildCSS () {
		const c = this.config;
		const rules = [];
		const map = {
			hideThemeToggle: "themeToggle",
			hideSoundToggle: "soundToggle",
			hideBanner: "banner",
			hideFooter: "footer",
			hideSnow: "snow"
		};
		for (const opt in map) {
			if (c[opt] && c.selectors[map[opt]]) {
				rules.push(`${c.selectors[map[opt]]} { display: none !important; }`);
			}
		}
		rules.push("html, body { overflow: hidden !important; background: transparent !important; }");
		if (c.extraCSS) rules.push(c.extraCSS);
		return rules.join("\n");
	},

	getDom () {
		const wrapper = document.createElement("div");
		wrapper.style.width = this.config.width;
		wrapper.style.height = this.config.height;

		const view = document.createElement("webview");
		view.src = this.config.shareLink;
		view.style.width = "100%";
		view.style.height = "100%";
		view.style.border = "none";
		const css = this.buildCSS();
		view.addEventListener("dom-ready", () => view.insertCSS(css));
		wrapper.appendChild(view);

		if (this.config.refreshInterval > 0) {
			clearInterval(this.timer);
			this.timer = setInterval(() => view.reload(), this.config.refreshInterval);
		}
		return wrapper;
	}
});
