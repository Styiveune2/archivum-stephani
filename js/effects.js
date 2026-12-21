
// ==================================
// ARCHIVVM STEPHANI
// Animations et effets sonores
// ==================================

const Effects = {

    muted: localStorage.getItem("stephani-muted") === "true",

    audioContext: null,

    timer: null,

    play(type) {

        if (this.muted) return;

        try {

            const AudioContext =
                window.AudioContext ||
                window.webkitAudioContext;

            if (!AudioContext) return;

            if (!this.audioContext) {
                this.audioContext = new AudioContext();
            }

            const ctx = this.audioContext;

            if (ctx.state === "suspended") {
                ctx.resume().catch(() => {});
            }

            const sounds = {

                success: [
                    130.81, 196, 261.63
                ],

                error: [
                    130, 110
                ],

                gem: [
                    261.63, 392, 523.25, 659.25
                ],

                complete: [
                    130.81, 196, 261.63,
                    329.63, 392, 523.25
                ]
            };

            const notes = sounds[type] || sounds.success;

            notes.forEach((frequency, index) => {

                const oscillator = ctx.createOscillator();
                const gain = ctx.createGain();

                const start =
                    ctx.currentTime + index * 0.15;

                oscillator.type = "sine";
                oscillator.frequency.value = frequency;

                gain.gain.setValueAtTime(0.001, start);

                gain.gain.exponentialRampToValueAtTime(
                    0.12, start + 0.04
                );

                gain.gain.exponentialRampToValueAtTime(
                    0.001, start + 1.3
                );

                oscillator.connect(gain);
                gain.connect(ctx.destination);

                oscillator.start(start);
                oscillator.stop(start + 1.4);
            });

        } catch (error) {
            console.error("Erreur audio :", error);
        }
    },

    show(type) {

        const messages = {

            success: {
                symbol: "✦",
                title: "ACCESSVS CONCESSVS",
                message: "Une nouvelle archive vous est désormais accessible."
            },

            gem: {
                symbol: "◆",
                title: "FRAGMENTVM RESTITVTVM",
                message: "Un fragment de l'âme a été restauré."
            },

            complete: {
                symbol: "✠",
                title: "ANIMA RESTITVTA",
                message: "Les quatre fragments sont désormais réunis."
            }
        };

        const data = messages[type];

        if (!data) return;

        this.play(type);

        let overlay = document.getElementById("effect-overlay");

        if (!overlay) {

            overlay = document.createElement("div");
            overlay.id = "effect-overlay";

            document.body.appendChild(overlay);
        }

        clearTimeout(this.timer);

        overlay.classList.remove("visible");

        overlay.innerHTML = `
            <div class="effect-symbol">
                ${data.symbol}
            </div>

            <div class="effect-title">
                ${data.title}
            </div>

            <div class="effect-line"></div>

            <p class="effect-message">
                ${data.message}
            </p>
        `;

        void overlay.offsetWidth;

        overlay.classList.add("visible");

        this.timer = setTimeout(() => {
            overlay.classList.remove("visible");
        }, 2800);
    },

    error(form) {

        this.play("error");

        form.classList.remove("shake");

        void form.offsetWidth;

        form.classList.add("shake");

        setTimeout(() => {
            form.classList.remove("shake");
        }, 450);
    },

    toggleSound() {

        this.muted = !this.muted;

        localStorage.setItem(
            "stephani-muted",
            String(this.muted)
        );

        this.updateSoundButton();
    },

    updateSoundButton() {

        const button =
            document.getElementById("sound-button");

        if (!button) return;

        button.textContent = this.muted ? "♪̸" : "♫";

        button.title = this.muted
            ? "Activer le son"
            : "Couper le son";

        button.setAttribute("aria-label", button.title);
    }
};

document.addEventListener("DOMContentLoaded", () => {

    const button = document.getElementById("sound-button");

    if (button) {

        button.addEventListener("click", () => {
            Effects.toggleSound();
        });

        Effects.updateSoundButton();
    }
});
Effects.finale = function () {

    if (document.getElementById("final-overlay")) return;

    const overlay = document.createElement("div");

    overlay.id = "final-overlay";

    overlay.innerHTML = `
        <div class="final-sequence">

            <div class="final-gems">
                <span>◆</span>
                <span>◆</span>
                <span>◆</span>
                <span>◆</span>
            </div>

            <div class="final-emblem">♛</div>

            <div class="final-heading">
                CORONA LIBERATA
            </div>

            <div class="final-motto">
                AMICITIA AETERNA
            </div>

            <div class="final-message">
                Étienne est libre.
            </div>

            <button id="final-return">
                Revenir aux archives
            </button>

        </div>
    `;

    document.body.appendChild(overlay);

    document.getElementById("final-return")
        .addEventListener("click", () => {

            overlay.remove();

            openSection("restauration");

        });

    setTimeout(() => this.play("gem"), 1000);

    setTimeout(() => this.play("gem"), 2500);

    setTimeout(() => this.play("complete"), 4500);

};