const config = {
	address: "localhost",
	port: 8080,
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
				shareLink: process.env.ELFCHART_SHARE_LINK || "https://elfchart.com",
				width: "1280px",
				height: "800px"
			}
		}
	]
};

if (typeof module !== "undefined") {
	module.exports = config;
}
