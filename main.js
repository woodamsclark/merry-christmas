const { Plugin } = require("obsidian");

module.exports = class MerryChristmas extends Plugin {
    onload() {
        const ownerDocument = this.app.workspace.containerEl.ownerDocument;
        const update = () => this.updateSnow(ownerDocument, new Date());
        this.registerInterval(window.setInterval(update, 1000));
        this.registerDomEvent(ownerDocument, "visibilitychange", update);
        update();
    }

    updateSnow(ownerDocument, date) {
        if (date.getMonth() !== 11 || date.getDate() !== 25) {
            this.snow?.remove();
            this.snow = null;
            return;
        }
        if (this.snow) return;

        this.snow = ownerDocument.createElement("div");
        this.snow.className = "merry-christmas-snow";
        this.snow.setAttribute("aria-hidden", "true");

        for (let i = 0; i < 60; i++) {
            const flake = ownerDocument.createElement("span");
            const duration = 9 + Math.random() * 12;
            flake.style.left = `${Math.random() * 100}%`;
            flake.style.opacity = 0.3 + Math.random() * 0.6;
            flake.style.setProperty("--flake-size", `${2 + Math.random() * 4}px`);
            flake.style.setProperty("--flake-drift", `${Math.random() * 100 - 50}px`);
            flake.style.animationDuration = `${duration}s`;
            flake.style.animationDelay = `-${Math.random() * duration}s`;
            this.snow.appendChild(flake);
        }

        ownerDocument.body.appendChild(this.snow);
    }

    onunload() {
        this.snow?.remove();
        this.snow = null;
    }
};
