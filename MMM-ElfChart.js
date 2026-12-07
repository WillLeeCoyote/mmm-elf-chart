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
		rules.push(".elf-container { grid-template-columns: repeat(1, minmax(0, 1fr)) !important; }");
		rules.push(`
			#app-view { padding: 16px 20px 48px !important; }
			.pill-btn { font-size: 0.85rem !important; }
			.cmd-title { font-size: 2rem !important; }
			.cmd-pill { font-size: 0.84rem !important; }
			.dispatch-text { font-size: 1rem !important; }
			.elf-container { gap: 20px !important; }
			.elf-card {
				border-radius: 22px !important;
				padding: 20px 18px !important;
				border-top-width: 8px !important;
			}
			.holly { font-size: 1.3rem !important; }
			.av-frame { width: 92px !important; height: 92px !important; }
			.av-letter { font-size: 3.6rem !important; }
			.name { font-size: 2rem !important; }
			.g-wrap { width: 200px !important; height: 100px !important; }
			.g-score-readout { font-size: 0.9rem !important; }
			.stat { font-size: 1.1rem !important; }
			.streak-badge { font-size: 0.74rem !important; }
			.letter-box { padding: 10px !important; }
			.letter-sub { font-size: 0.68rem !important; }
			.letter-stat { font-size: 0.92rem !important; }
			.postal-stamp { font-size: 0.7rem !important; }
			.elf-assign-box { padding: 10px !important; }
			.elf-label { font-size: 0.7rem !important; }
			.elf-badge { font-size: 0.82rem !important; }
			.ev-box { padding: 12px !important; }
			.ev-head { font-size: 0.74rem !important; }
			.ev-bubble { padding: 9px !important; font-size: 0.86rem !important; }
		`);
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
