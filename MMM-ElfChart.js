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
		hideControls: true,
		hideBanner: true,
		hideFooter: true,
		hideSnow: false,
		selectors: {
			controls: ".app-topbar",
			banner: ".command-strip",
			footer: "footer",
			snow: "[class*='snow' i], canvas[id*='snow' i]"
		},
		scale: 100,
		opacity: 1,
		extraCSS: ""
	},

	// Builds the CSS to inject, from the hide* options.
	buildCSS () {
		const c = this.config;
		const rules = [];
		const map = {
			hideControls: "controls",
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
		const opacity = Number(this.config.opacity);
		view.style.opacity = Number.isFinite(opacity) ? Math.min(1, Math.max(0, opacity)) : 1;
		const scale = Number(this.config.scale);
		const zoomFactor = Number.isFinite(scale) ? Math.min(5, Math.max(0.1, scale / 100)) : 1;
		const css = this.buildCSS();
		view.addEventListener("dom-ready", () => {
			view.setZoomFactor(zoomFactor);
			view.insertCSS(css);
		});
		wrapper.appendChild(view);

		if (this.config.refreshInterval > 0) {
			clearInterval(this.timer);
			this.timer = setInterval(() => view.reload(), this.config.refreshInterval);
		}
		return wrapper;
	}
});
