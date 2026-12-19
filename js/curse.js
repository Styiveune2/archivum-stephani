/* ==================================
   ARCHIVVM STEPHANI
   Manifestations de la malédiction
   ================================== */

const Curse = {

    enabled: true,

    timer: null,

    effectTimer: null,

    messages: [
        "CORONA MALEDICTA",
        "NON ESTIS SOLI",
        "ANIMA DIVISA",
        "MEMORIA NON MORITVR",
        "MEMENTO MORI",
        "ANIMA IN TENEBRIS",
        "TEMPVS FVGIT",
        "STEPHANVS VOS EXSPECTAT"
    ],

    intensity() {

        const restored = state.gems.filter(Boolean).length;

        return (4 - restored) / 4;
    },

    start() {

        clearTimeout(this.timer);

        if (!this.enabled || this.intensity() === 0) {
            return;
        }

        const restored = state.gems.filter(Boolean).length;

        const delay =
            (10000 + Math.random() * 10000)
            * Math.pow(2, restored);

        this.timer = setTimeout(() => {

            this.trigger();

            this.start();

        }, delay);
    },

    trigger(type = null, force = false) {

        if (!force && (!this.enabled || this.intensity() === 0)) {
            return;
        }

        const activeEffect =
            document.getElementById("effect-overlay");

        if (activeEffect?.classList.contains("visible")) {
            return;
        }

        let overlay = document.getElementById("curse-overlay");

        if (!overlay) {

            overlay = document.createElement("div");

            overlay.id = "curse-overlay";

            overlay.setAttribute("aria-hidden", "true");

            document.body.appendChild(overlay);
        }

        clearTimeout(this.effectTimer);

        overlay.className = "";
        overlay.textContent = "";

        overlay.style.setProperty(
            "--curse-intensity",
            force ? 1 : this.intensity()
        );

        void overlay.offsetWidth;

        const effects = [
            "pulse",
            "darkness",
            "whisper"
        ];

        const selected = type ||
            effects[Math.floor(Math.random() * effects.length)];

        if (selected === "whisper") {

            overlay.textContent =
                this.messages[
                    Math.floor(Math.random() * this.messages.length)
                ];
        }

        overlay.classList.add(selected);

        this.effectTimer = setTimeout(() => {

            overlay.className = "";
            overlay.textContent = "";

        }, 4000);
    },

    stop() {

        clearTimeout(this.timer);

        clearTimeout(this.effectTimer);

        const overlay =
            document.getElementById("curse-overlay");

        if (overlay) {

            overlay.className = "";
            overlay.textContent = "";
        }
    },

    refresh() {

        this.stop();

        this.start();
    }
};

document.addEventListener("DOMContentLoaded", () => {

    Curse.start();

});