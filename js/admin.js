/* MAGISTER LVDI — Interface du maître du jeu */

const Admin = {

    panel: null,

    labels: {
        home: "Accueil",
        journal: "Journal de recherches",
        archives: "Archives impériales",
        conseil: "Conseil des Quatre",
        fragments: "Fragments mémoriels",
        raphael: "Fragment de Raphaël",
        simon: "Fragment de Simon",
        adele: "Fragment de Camille et Adèle",
        charlotte: "Fragment de Charlotte",
        restauration: "Restauration de la Couronne"
    },

    gems: [
        "Raphaël — Joie",
        "Simon — Foi",
        "Camille et Adèle — Bienveillance",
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
                ${state.completed
                    ? "BRISÉE"
                    : state.gems.every(Boolean)
                        ? "EN ATTENTE DE LIBÉRATION"
                        : Curse.enabled
                            ? "ACTIVE"
                            : "SUSPENDUE"}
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

            <h3>LIBERATIO STEPHANI</h3>

            <p>
                État de la quête :
                <strong>
                    ${state.completed
                        ? "CORONA LIBERATA"
                        : "EN COURS"}
                </strong>
            </p>

            <div class="admin-actions">

                ${button(
                    "test-finale",
                    "",
                    "Tester l'animation finale"
                )}

                ${button(
                    "force-finale",
                    "",
                    "Forcer la libération",
                    state.completed
                )}

                ${button(
                    "cancel-finale",
                    "",
                    "Annuler la victoire",
                    !state.completed
                )}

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

                    // Réinitialisation de l'énigme associée

                    state.solved = state.solved.filter(key =>
                        PUZZLES[key]?.gem !== index
                    );

                    // Verrouillage de la restauration finale

                    state.unlocked = state.unlocked.filter(
                        key => key !== "restauration"
                    );

                    // Vérification des prérequis du fragment collectif

                    if (
                        !state.gems[0] ||
                        !state.gems[1] ||
                        !state.gems[3]
                    ) {

                        state.gems[2] = false;

                        state.solved = state.solved.filter(
                            key => key !== "adele"
                        );

                        state.unlocked = state.unlocked.filter(
                            key => key !== "adele"
                        );

                    }

                    Curse.refresh();

                } else {

                    // Validation de l'énigme associée

                    Object.entries(PUZZLES).forEach(
                        ([key, puzzle]) => {

                            if (
                                puzzle.gem === index &&
                                !state.solved.includes(key)
                            ) {
                                state.solved.push(key);
                            }

                        }
                    );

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

                (puzzle.unlock || []).forEach(unlockSection);

                this.panel.close();

                if (Number.isInteger(puzzle.gem)) {

                    restoreGem(puzzle.gem);

                } else {

                    Effects.show("success");

                }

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

            case "test-finale": {

                if (typeof Effects.finale !== "function") {

                    alert("Animation finale indisponible.");
                    return;

                }

                this.panel.close();

                Effects.finale();

                return;

            }

            case "force-finale": {

                if (!confirm(
                    "Restaurer toutes les gemmes et briser définitivement la malédiction ?"
                )) {
                    return;
                }

                state.gems = [true, true, true, true];

                state.solved = Object.keys(PUZZLES);

                state.unlocked = Object.keys(SECTIONS);

                state.completed = true;

                GameStorage.save(state);

                Curse.stop();

                this.panel.close();

                openSection("restauration");

                if (typeof Effects.finale === "function") {

                    Effects.finale();

                }

                return;

            }

            case "cancel-finale":

                if (!confirm("Annuler la libération finale ?")) {
                    return;
                }

                state.completed = false;

                break;

            case "reset":

                this.panel.close();

                resetGame();

                return;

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