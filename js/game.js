
let state = GameStorage.load();
let currentSection = "home";

const content = document.getElementById("main-content");

const SECTIONS = {

    home: () => `
        <h2>Salvete, viatores.</h2>

        <p class="muted">XXII Decembris MMXXVI</p>

        <p>
            Bienvenue dans les archives privées de Stéphanos.
        </p>

        <p>
            Si vous consultez ces archives, c'est que les
            craintes de notre maître étaient fondées.
        </p>

        <p>
            Ses recherches constituent désormais votre
            seul espoir de comprendre le mal qui l'afflige.
        </p>

        <p>
            Certaines archives demeurent scellées.
            Il vous appartient de découvrir les secrets
            permettant leur ouverture.
        </p>

        <p>
            Conservez précieusement tous les documents
            et indices que vous découvrirez.
        </p>

        <button data-open="journal">
            Commencer les recherches
        </button>
    `,

    journal: () => `
        <h2>Journal de recherches</h2>

        <p class="muted">
            Dossier I — De origine maledictionis
        </p>

        <p>
            Le journal manuscrit de Stéphanos contient
            les informations nécessaires à l'ouverture
            de ce dossier.
        </p>

        ${renderPuzzle("justinien")}
    `,

    archives: () => `
        <h2>Archives impériales</h2>

        <article class="document">

            <h3>DÉCRET IMPÉRIAL</h3>

            <p class="document-date">
                Constantinople — Anno Domini 685
            </p>

            <p>
                Nous, Justinien, fidèle en Dieu,
                empereur et autocrate des Romains,
                ordonnons que soient réunis auprès
                de notre personne les quatre plus
                éminents dépositaires des sciences
                mystiques de l'Empire.
            </p>

            <p>
                Qu'ils confectionnent une relique dont
                la puissance surpassera celle des armes
                et des armées.
            </p>

            <p>
                Qu'elle revête la forme d'une couronne,
                symbole de notre autorité et de notre destinée.
            </p>

            <p>
                <strong>
                    Que son pouvoir appartienne à l'Empereur seul.
                </strong>
            </p>

            <p><i>Justinien, Basileus des Romains.</i></p>

        </article>

        <p>
            Une correspondance impériale complémentaire
            a été dissimulée parmi les ouvrages historiques
            de Stéphanos.
        </p>

        ${renderPuzzle("baudouin")}

        ${state.solved.includes("baudouin") ? `
            <article class="document">
                <h3>Dernière note de Stéphanos</h3>
                <p class="document-date">
                    18 décembre 2026
                </p>
                <p>
                    Tout concorde. La relique est arrivée
                    dans le Hainaut après le sac de
                    Constantinople.
                </p>
                <p>
                    J'ai rassemblé les fragments des
                    témoignages de ses créateurs.
                </p>
                <p>
                    Ils reposent désormais là où dorment
                    les paroles de Dieu.
                </p>
            </article>
        ` : ""}
    `,

    raphael: () => `
    <h2>Fragmentvm I — Memoria Itinervm</h2>

    <p class="muted">Dossier personnel — Raphaël</p>

    <article class="document">

        <h3>MEMORIA CORRVPTA — I</h3>

        <p>Raphaël,</p>

        <p>
            Parmi les souvenirs que la Couronne
            m'a dérobés subsistent des éclats étranges.
        </p>

        <p>
            Des chemins parcourus ensemble.
            Des aventures improbables.
            Des événements qui auraient dû nous
            accabler, mais dont nous avons préféré rire.
        </p>

        <p>
            La nuit était déjà tombée.
            Notre voyage aurait dû se poursuivre
            sans encombre.
        </p>

        <p>
            Pourtant, l'une des quatre roues
            du destin nous abandonna.
        </p>

        <p class="son-memory">SON 😭</p>

        <p>
            Retrouve le lieu où reposent les machines
            de nos aventures.
        </p>

        <p>
            C'est là que j'ai dissimulé
            la suite de mes souvenirs.
        </p>

        <p><i>Memoria non moritur.</i></p>

    </article>

    ${renderPuzzle("raphael")}

    <button data-open="fragments">
        Retour aux fragments
    </button>
`,

    conseil: () => `
        <h2>Le Conseil des Quatre</h2>

    <p class="muted">
        Dossier III — De secreto quattuor
    </p>

    <img
        src="assets/sceaux/conseil.png"
        class="council-emblem"
        alt="Sceau du Conseil des Quatre"
    >

    <article class="document">

        <h3>ΣΥΜΒΟΥΛΙΟΝ ΤΩΝ ΤΕΣΣΑΡΩΝ</h3>

        <p class="document-date">
            Constantinople — Anno Domini 685
        </p>

        <p>
            Quatre hommes furent réunis sur ordre
            de l'Empereur Justinien.
        </p>

        <p>
            Quatre témoignages subsistent de leur œuvre.
            Chacun renferme une part de leur secret.
        </p>

        <p>
            Aucun de ces témoignages ne saurait,
            à lui seul, révéler la vérité.
        </p>

        <blockquote class="council-inscription">
            Que celui qui cherche notre secret écoute
            d'abord celui qui prie, puis celui qui juge,
            ensuite celui qui guérit,
            et enfin celui qui façonne.
        </blockquote>

        <p>
            Réunissez leurs quatre clefs.
            Alors seulement les secrets de la Couronne
            vous seront révélés.
        </p>

    </article>

    ${renderPuzzle("conseil")}

    ${state.solved.includes("conseil") ? `
        <button data-open="fragments">
            Accéder aux fragments mémoriels
        </button>
    ` : ""}
`,

    fragments: () => `
    <h2>Fragments mémoriels</h2>

    <p class="muted">
        Dossier IV — Fragmenta memoriae
    </p>

    <p>
        Quatre fragments de l'âme de Stéphanos
        demeurent dispersés.
    </p>

    <p>
        Chacun d'entre vous possède les souvenirs
        nécessaires à la restauration de l'un d'eux.
    </p>

    <div class="fragment-grid">

        ${renderFragmentCard("raphael", "Raphaël", 0,
            "Memoria itinerum")}

        ${renderFragmentCard("simon", "Simon", 1,
            "Memoria concordiae")}

        ${renderFragmentCard("adele", "Camille et Adèle",2,
            "Memoria absentium")}

        ${renderFragmentCard("charlotte", "Charlotte", 3,
            "Memoria sapientiae")}

    </div>
`,
simon: () => `
    <h2>Fragmentvm II — Memoria Concordiae</h2>
    <p class="muted">Dossier personnel — Simon</p>

    <article class="document">
        <h3>MEMORIA CORRVPTA — II</h3>

        <p>Simon,</p>

        <p>Parmi les souvenirs que la Couronne m'a dérobés
        subsistent nos longues conversations.</p>

        <p>Nous avons interrogé ensemble les mystères de Dieu,
        les affaires des hommes et le destin des peuples.</p>

        <p>Nos chemins ne furent pas toujours identiques.
        Pourtant, bien souvent, ils nous conduisirent aux
        mêmes interrogations, aux mêmes espérances et
        aux mêmes convictions.</p>

        <p>Ce qui nous unit est parfois plus grand
        que ce qui nous distingue.</p>

        <p>Deux livres témoignent de cette mémoire.
        Retrouve, parmi mes ouvrages religieux, le document
        qui rassemble leurs paroles.</p>

        <p>Il te guidera vers le premier secret.</p>

        <p><i>In concordia, veritas.</i></p>
    </article>

    ${renderPuzzle("simon")}

    <button data-open="fragments">
        Retour aux fragments
    </button>
`,
adele: () => `
    <h2>Fragmentvm III — Memoria Absentivm</h2>

    <p class="muted">
        Dossier collectif — Camille et Adèle
    </p>

    <article class="document">

        <h3>MEMORIA CORRVPTA — III</h3>

        <p>Tous ceux qui nous sont chers ne peuvent
        être présents lorsque nous avons besoin d'eux.</p>

        <p>Pourtant, l'absence n'efface ni les souvenirs,
        ni les liens qui nous unissent.</p>

        <p>Camille et Adèle n'ont pu vous rejoindre
        aujourd'hui. Mais leur place parmi nous demeure.</p>

        <p>Souvenez-vous de cet été, de ces journées
        et de ces nuits passées ensemble sous
        l'hospitalité de Marie-Lau.</p>

        <p>Des déguisements improbables, des complots
        incessants, des crimes fictifs et d'un Killer
        auquel votre cher Stéphanos s'est révélé
        particulièrement incompétent.</p>

        <p>Souvenez-vous également des autres
        habitants de cette demeure.</p>

        <p><strong>Staline. Vador. Natacha.</strong></p>

        <p>Trois félins auxquels s'est récemment
        joint un quatrième compagnon.</p>

        <p>Celui-ci possède ici un homologue,
        gardien fidèle de ma demeure.</p>

        <p>Retrouvez-le. Il porte sur lui la clef
        de vos prochains souvenirs.</p>

        <p>Il vous appartient, à tous les trois,
        de restaurer ce fragment au nom des absentes.</p>

        <p><i>Memoria non moritur.</i></p>

    </article>

    ${renderPuzzle("adele")}

    <button data-open="fragments">
        Retour aux fragments
    </button>
`,
charlotte: () => `
    <h2>Fragmentvm IV — Memoria Sapientiae</h2>
    <p class="muted">Dossier personnel — Charlotte</p>

    <article class="document">
        <h3>MEMORIA CORRVPTA — IV</h3>

        <p>Charlotte,</p>

        <p>Parmi les souvenirs que la Couronne m'a dérobés
        subsistent nos premières réflexions sur la justice,
        nos débats interminables et nos désaccords parfois
        bien prévisibles.</p>

        <p>Nous avons appris ensemble que le droit ne se
        résume pas à des articles, que la justice ne se
        confond pas toujours avec la loi et que certaines
        convictions méritent d'être défendues.</p>

        <p>Mais il existe également des engagements
        qu'aucun législateur ne saurait imposer.</p>

        <p>Retrouve les traces de ces souvenirs.</p>

        <p>Pour commencer, le baccalauréat et ses revers inattendus...</p>

        <p>Une convocation t'attend dans le bureau,
        dans le gros tiroir à gauche avec mes anciens cours.</p>

        <p><i>Sapientia et fidelitas.</i></p>
    </article>

    ${renderPuzzle("charlotte")}

    <button data-open="fragments">
        Retour aux fragments
    </button>
`,
    restauration: () => state.completed ? `
    <div class="final-victory">
        <div class="final-symbol">✠</div>
        <h2>CORONA LIBERATA</h2>
        <p>AMICITIA AETERNA</p>
        <hr>
        <h1>Étienne est libre.</h1>
        <p>XXII DECEMBRIS MMXXVI</p>
    </div>
` : `
    <h2>Restitvtio Coronae</h2>

    <article class="document">

        <h3>ANIMA RESTITVTA</h3>

        <p>Les quatre fragments sont réunis.</p>

        <p>Après treize siècles de silence, les quatre
        gemmes de la Couronne ont retrouvé leur éclat originel.</p>

        <p>L'âme de Stéphanos est désormais entière.</p>

        <p><strong>Pourtant, la malédiction demeure.</strong></p>

        <p>Justinien avait voulu faire de la Couronne
        un instrument de puissance et de domination.
        Le Conseil des Quatre lui avait secrètement
        conféré une tout autre destinée.</p>

        <p>Chacune de ses gemmes renferme une vertu
        dont vous avez restauré l'essence sans même
        en connaître la véritable nature.</p>

        <p>L'heure est désormais venue de découvrir
        le véritable visage de la Couronne.</p>

        <p><strong>Stéphanos détient votre dernière clef.</strong></p>

        <p><i>Non potestas, sed amicitia.</i></p>

    </article>

    <div class="puzzle-box">

        <h3>FORMVLA LIBERATIONIS</h3>

        <p>Inscrivez la formule de libération.</p>

        <form id="liberation-form">

            <textarea
                name="formula"
                rows="4"
                placeholder="Formula liberationis..."
                required
                autocomplete="off"></textarea>

            <button type="submit">
                Briser la malédiction
            </button>

        </form>

        <p id="liberation-feedback" aria-live="polite"></p>

    </div>
`
};

function renderFragmentCard(id, name, index, subtitle) {

    const restored = state.gems[index];
    const available =
    Object.hasOwn(SECTIONS, id) &&
    state.unlocked.includes(id);

    return `
        <div class="fragment-card
                    fragment-${index}
                    ${restored ? "fragment-restored" : ""}">

            <div class="fragment-symbol">◆</div>

            <h3>${name}</h3>

            <p>${subtitle}</p>

            <p class="fragment-status">
                ${restored
                    ? "FRAGMENTVM RESTITVTVM"
                    : "ANIMA DISPERSA"}
            </p>

            <button data-open="${id}"
                    ${available ? "" : "disabled"}>
                ${restored
                    ? "Consulter le fragment"
                    : available
                       ? "Explorer les souvenirs"
                       : "Fragment scellé 🔒"}
            </button>

        </div>
    `;
}

function renderPuzzle(id) {

    const puzzle = PUZZLES[id];

    if (state.solved.includes(id)) {
        return `
            <div class="puzzle-box success">
                <strong>ACCESSVS CONCESSVS</strong>
                <p>${puzzle.success}</p>
            </div>
        `;
    }

    return `
        <div class="puzzle-box">

            <h3>${puzzle.title}</h3>

            <p>${puzzle.question}</p>

            <form data-puzzle="${id}">

                <input
                    name="answer"
                    type="text"
                    placeholder="Inscrivez votre réponse..."
                    autocomplete="off"
                    required
                >

                <button type="submit">
                    Ouvrir les archives
                </button>

            </form>

            <p id="feedback-${id}" aria-live="polite"></p>

            <details>
                <summary>Consulter les indices</summary>

                ${puzzle.hints.map((hint, index) => `
                    <details>
                        <summary>Indice ${index + 1}</summary>
                        <p>${hint}</p>
                    </details>
                `).join("")}

            </details>

        </div>
    `;
}

function unlockSection(section) {

    if (!state.unlocked.includes(section)) {
        state.unlocked.push(section);
    }

    GameStorage.save(state);
    updateInterface();
}

function restoreGem(index) {

    if (!Number.isInteger(index) || index < 0 || index > 3) return;
    if (state.gems[index]) return;

    state.gems[index] = true;

    // Déverrouillage du fragment collectif
    if (
        state.gems[0] &&
        state.gems[1] &&
        state.gems[3]
    ) {
        unlockSection("adele");
    }

    const allRestored = state.gems.every(Boolean);

    if (allRestored) {
        unlockSection("restauration");
    }

    GameStorage.save(state);

    // Actualisation du contenu et des cartes
    openSection(currentSection);
    updateInterface();

    if (allRestored) {
        Effects.show("complete");
    } else {
        Effects.show("gem");
    }

    Curse.refresh();
}

function openSection(section) {

    if (!state.unlocked.includes(section)) {
        return;
    }

    if (!Object.hasOwn(SECTIONS, section)) {
        return;
    }

    currentSection = section;

    content.innerHTML = SECTIONS[section]();

    updateInterface();
}

function updateInterface() {

    document.querySelectorAll("[data-section]")
        .forEach(button => {

            const section = button.dataset.section;

            const unlocked =
                state.unlocked.includes(section);

            if (!button.dataset.originalLabel) {
                button.dataset.originalLabel =
                    button.textContent.trim();
            }

            button.disabled = !unlocked;

            button.textContent =
                button.dataset.originalLabel +
                (unlocked ? "" : " 🔒");

            button.classList.toggle(
                "active",
                section === currentSection
            );
        });

    document.querySelectorAll("[data-gem]")
        .forEach(gem => {

            const index = Number(gem.dataset.gem);

            gem.classList.toggle(
                "restored",
                state.gems[index]
            );
        });

    const restored = state.gems.filter(Boolean).length;

    document.getElementById("gem-counter").textContent =
        `${restored} / 4 fragments restaurés`;
}

document.addEventListener("click", event => {

    const navigation =
        event.target.closest("[data-section]");

    const shortcut =
        event.target.closest("[data-open]");

    if (navigation) {
        openSection(navigation.dataset.section);
    }

    if (shortcut) {
        openSection(shortcut.dataset.open);
    }
});

document.addEventListener("submit", event => {

    const form = event.target;

    if (!form.matches("[data-puzzle]")) {
        return;
    }

    event.preventDefault();

    const id = form.dataset.puzzle;
    const answer = new FormData(form).get("answer");

    const feedback =
        document.getElementById(`feedback-${id}`);

    if (!checkAnswer(id, answer)) {

        feedback.textContent =
            "ACCESSVS NEGATVS — Réponse incorrecte.";

        feedback.className = "error";
        Effects.error(form);

        return;
    }

    if (!state.solved.includes(id)) {
        state.solved.push(id);
    }

    PUZZLES[id].unlock.forEach(unlockSection);

      GameStorage.save(state);
      openSection(currentSection);

      if (Number.isInteger(PUZZLES[id].gem)) {
      restoreGem(PUZZLES[id].gem);
      } else {
         Effects.show("success");
    }
});

function resetGame() {

    if (!confirm("Réinitialiser toute la quête ?")) {
        return;
    }

    state = GameStorage.reset();

    openSection("home");

    Curse.refresh();
}

openSection("home");
// ==================================
// MODE PLEIN ÉCRAN
// ==================================

const fullscreenButton =
    document.getElementById("fullscreen-button");

fullscreenButton.addEventListener("click", async () => {
    try {
        if (!document.fullscreenElement) {
            await document.documentElement.requestFullscreen();
        } else {
            await document.exitFullscreen();
        }
    } catch (error) {
        console.error("Plein écran indisponible :", error);
    }
});

document.addEventListener("fullscreenchange", () => {
    const label = document.fullscreenElement
        ? "Quitter le plein écran"
        : "Activer le plein écran";

    fullscreenButton.title = label;
    fullscreenButton.setAttribute("aria-label", label);
});
document.addEventListener("submit", event => {

    const form = event.target;

    if (form.id !== "liberation-form") return;

    event.preventDefault();

    if (!state.gems.every(Boolean) || state.completed) return;

    const formula = new FormData(form).get("formula");

    const normalizeFormula = value =>
        String(value)
            .toLowerCase()
            .replace(/v/g, "u")
            .replace(/[^a-z]/g, "");

    const expected =
        "Per gaudium, per fidem, per benevolentiam, per sapientiam";

    if (normalizeFormula(formula) !== normalizeFormula(expected)) {

        const feedback =
            document.getElementById("liberation-feedback");

        feedback.textContent =
            "La malédiction demeure. Vérifiez la formule.";

        feedback.className = "error";

        Effects.error(form);

        return;
    }

    state.completed = true;

    GameStorage.save(state);

    Curse.stop();

    Effects.finale();

});
