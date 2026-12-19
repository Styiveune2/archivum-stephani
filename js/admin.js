/* MAGISTER LVDI — Interface du maître du jeu */

const Admin = {

    panel: null,

    labels: {
        home: "Accueil",
        journal: "Journal de recherches",
        archives: "Archives impériales",
        conseil: "Conseil des Quatre",
        fragments: "Fragments mémoriels",
        restauration: "Restauration"
    },

    gems: [
        "Raphaël — Joie",
        "Simon — Foi",
        "Adèle — Bienveillance",
        "Charlotte — Sagesse"
    ],

    toggle() {

        if (this.panel?.open) {
            this.panel.close();
            return;
        }

        if (!this.panel) {

            this.panel = document.createElement("dialog");
            this.panel.id = "magister-panel";

            this.panel.setAttribute(
                "aria-label",
                "Magister Ludi"
            );

            document.body.appendChild(this.panel);

            this.panel.addEventListener("click", event => {

                const button = event.target.closest(
                    "button[data-admin]"
                );

                if (button) {
                    this.act(
                        button.dataset.admin,
                        button.dataset.value
                    );
                }

            });

        }

        this.render();
        this.panel.showModal();

    },

    render() {

        const button = (
            action,
            value,
            label,
            disabled = false
        ) => `
            <button
                type="button"
                data-admin="${action}"
                data-value="${value}"
                ${disabled ? "disabled" : ""}
            >
                ${label}
            </button>
        `;

        this.panel.innerHTML = `

            <header>
                <h2>MAGISTER LVDI</h2>
                ${button("close", "", "Fermer ×")}
            </header>

            <p class="muted">
                ADMINISTRATIO ARCANA · MMXXVI
            </p>

            <div class="admin-stats">

                <div>
                    <strong>
                        ${state.gems.filter(Boolean).length}/4
                    </strong>
                    <span>Fragments</span>
                </div>

                <div>
                    <strong>
                        ${state.unlocked.length}/${Object.keys(SECTIONS).length}
                    </strong>
                    <span>Archives</span>
                </div>

                <div>
                    <strong>
                        ${state.solved.length}/${Object.keys(PUZZLES).length}
                    </strong>
                    <span>Énigmes</span>
                </div>

            </div>

            <h3>FRAGMENTA ANIMAE</h3>

            ${this.gems.map((name, i) => `

                <div class="admin-row">

                    <div class="admin-gem-info">

                        <span class="admin-gem admin-gem-${i}">
                            ◆
                        </span>

                        <div>
                            <strong>${name}</strong>

                            <small>
                                ${state.gems[i] ? "Restauré" : "Scellé"}
                            </small>
                        </div>

                    </div>

                    ${button(
                        "gem",
                        i,
                        state.gems[i] ? "Retirer" : "Restaurer"
                    )}

                </div>

            `).join("")}

            <h3>ARCHIVA IMPERIALIA</h3>

            ${Object.keys(SECTIONS)
                .filter(key => key !== "home")
                .map(key => `

                    <div class="admin-row">

                        <span>
                            ${state.unlocked.includes(key) ? "🔓" : "🔒"}
                            ${this.labels[key] || key}
                        </span>

                        ${button(
                            "archive",
                            key,
                            state.unlocked.includes(key)
                                ? "Verrouiller"
                                : "Déverrouiller"
                        )}

                    </div>

                `).join("")}

            <h3>AENIGMATA</h3>

            ${Object.entries(PUZZLES).map(([key, puzzle]) => `

                <div class="admin-row">

                    <div>

                        <strong>${puzzle.title}</strong>

                        <small>
                            ${state.solved.includes(key)
                                ? "Résolue"
                                : "En attente"}
                        </small>

                    </div>

                    ${button(
                        "solve",
                        key,
                        state.solved.includes(key)
                            ? "Validée"
                            : "Valider",
                        state.solved.includes(key)
                    )}

                </div>

            `).join("")}

            <h3>CORONA MALEDICTA</h3>

            <p class="admin-curse-status">
                Malédiction :
                ${Curse.enabled ? "ACTIVE" : "SUSPENDUE"}
            </p>

            <div class="admin-actions">

                ${button(
                    "curse",
                    "",
                    Curse.enabled
                        ? "Suspendre la malédiction"
                        : "Réactiver la malédiction"
                )}

                ${button("trigger", "pulse", "Pulsation")}

                ${button("trigger", "darkness", "Assombrissement")}

                ${button("trigger", "whisper", "Message")}

            </div>

            <h3>EFFECTVS</h3>

            <div class="admin-actions">

                ${button(
                    "sound",
                    "",
                    Effects.muted
                        ? "Activer le son"
                        : "Couper le son"
                )}

                ${button("effect", "success", "Tester succès")}

                ${button("effect", "gem", "Tester fragment")}

                ${button("effect", "complete", "Tester restauration")}

            </div>

            <h3>RESTITVTIO</h3>

            ${button(
                "reset",
                "",
                "Réinitialiser toute la quête"
            )}

            <p class="admin-footer">
                SUB SIGILLO MAGISTRI · ACCÈS CONFIDENTIEL
            </p>

        `;

    },

    act(action, value) {

        switch (action) {

            case "close":

                this.panel.close();
                return;

            case "gem": {

                const index = Number(value);

                if (state.gems[index]) {

                    state.gems[index] = false;
                    state.completed = false;

                    state.unlocked = state.unlocked.filter(
                        key => key !== "restauration"
                    );

                    Curse.refresh();

                } else {

                    this.panel.close();
                    restoreGem(index);

                }

                break;

            }

            case "archive":

                if (state.unlocked.includes(value)) {

                    state.unlocked = state.unlocked.filter(
                        key => key !== value
                    );

                } else {

                    unlockSection(value);

                }

                break;

            case "solve": {

                const puzzle = PUZZLES[value];

                if (!puzzle || state.solved.includes(value)) {
                    return;
                }

                state.solved.push(value);

                puzzle.unlock.forEach(unlockSection);

                this.panel.close();

                Effects.show("success");

                break;

            }

            case "curse":

                Curse.enabled = !Curse.enabled;

                Curse.refresh();

                break;

            case "trigger":

                this.panel.close();

                Curse.trigger(value, true);

                return;

            case "sound":

                Effects.toggleSound();

                break;

            case "effect":

                this.panel.close();

                Effects.show(value);

                return;

            case "reset":

                resetGame();

                break;

            default:

                return;

        }

        GameStorage.save(state);

        openSection(
            state.unlocked.includes(currentSection)
                ? currentSection
                : "home"
        );

        this.render();

    }

};


/* Raccourci secret : Ctrl + Alt + M */

document.addEventListener("keydown", event => {

    if (
        event.ctrlKey &&
        event.altKey &&
        event.key.toLowerCase() === "m" &&
        !event.repeat
    ) {

        event.preventDefault();

        Admin.toggle();

    }

});