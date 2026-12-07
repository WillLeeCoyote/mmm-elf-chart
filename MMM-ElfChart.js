/* MagicMirror² module: shows elfchart.com using an Electron <webview>.
 * Page chrome is hidden with webview.insertCSS() so only the site output shows. */
Module.register("MMM-ElfChart", {
	defaults: {
		// Copy Share Link URL from elfchart.com; works for any viewer.
		shareLink: "https://elfchart.com",
		width: "800px",
		height: "600px",
		cardIndex: 0,
		darkMode: true,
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

	buildScript () {
		const configuredIndex = Number(this.config.cardIndex);
		const cardIndex = Number.isInteger(configuredIndex) && configuredIndex >= 0 ? configuredIndex : 0;
		const darkMode = Boolean(this.config.darkMode);
		return `(() => {
			const cardIndex = ${JSON.stringify(cardIndex)};
			const darkMode = ${JSON.stringify(darkMode)};
			const displayCard = () => {
				const card = document.querySelectorAll(".elf-card")[cardIndex];
				if (!card || !document.body) return false;

				if (document.body.classList.contains("dark-mode") !== darkMode) {
					if (typeof window.toggleTheme === "function") window.toggleTheme();
					document.body.classList.toggle("dark-mode", darkMode);
				}

				document.body.replaceChildren(card);
				document.documentElement.style.setProperty("width", "100%", "important");
				document.documentElement.style.setProperty("height", "100%", "important");
				document.body.style.setProperty("width", "100%", "important");
				document.body.style.setProperty("height", "100%", "important");
				document.body.style.setProperty("margin", "0", "important");
				document.body.style.setProperty("overflow", "hidden", "important");
				for (const [property, value] of Object.entries({
					position: "fixed",
					inset: "0",
					width: "100vw",
					height: "100vh",
					"min-width": "0",
					"min-height": "0",
					"max-width": "none",
					"max-height": "none",
					margin: "0",
					"box-sizing": "border-box"
				})) {
					card.style.setProperty(property, value, "important");
				}
				return true;
			};

			if (!displayCard()) {
				const observer = new MutationObserver(() => {
					if (displayCard()) {
						observer.disconnect();
						clearTimeout(timeout);
					}
				});
				observer.observe(document.documentElement, { childList: true, subtree: true });
				const timeout = setTimeout(() => observer.disconnect(), 60000);
			}
		})();`;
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
		const css = this.buildCSS();
		const script = this.buildScript();
		view.addEventListener("dom-ready", () => {
			view.insertCSS(css);
			view.executeJavaScript(script);
		});
		wrapper.appendChild(view);

		if (this.config.refreshInterval > 0) {
			clearInterval(this.timer);
			this.timer = setInterval(() => view.reload(), this.config.refreshInterval);
		}
		return wrapper;
	}
});
