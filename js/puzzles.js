
const PUZZLES = {

    justinien: {
        title: "De origine maledictionis",

        question:
            "Identifiez le souverain à l'origine de la Couronne.",

        answers: [
            "Justinien II",
            "Justinien 2",
            "Justinian II",
            "Justinian 2",
            "Justinien II Rhinotmète"
        ],

        success:
            "Identité confirmée. Les archives impériales sont désormais accessibles.",

        unlock: ["archives"],

        hints: [
            "Cet empereur régna à deux reprises.",
            "Il fut mutilé avant son exil.",
            "Il était le fils de Constantin IV."
        ]
    },

    baudouin: {
        title: "De usurpatore latino",

        question:
            "Inscrivez les trois numéros de règne du souverain recherché, dans l'ordre indiqué par la correspondance.",

        answers: [
            "691",
            "VI IX I"
        ],

        success:
            "Identité confirmée. Baudouin VI de Hainaut, IX de Flandre et Ier de Constantinople.",

        unlock: ["conseil"],

        hints: [
            "Il fut le premier empereur latin de Constantinople.",
            "Il était également comte de Flandre.",
            "Les trois nombres recherchés sont VI, IX et I."
        ]
    },

    conseil: {
        title: "De secreto quattuor",

        question: 
            "Inscrivez la clef secrète du Conseil des Quatre.",

        answers: ["3655"],

        success: 
            "Le secret du Conseil a été révélé. Les fragments mémoriels sont désormais accessibles.",

        unlock: [
    "fragments",
    "raphael",
    "simon",
    "charlotte"
],

        hints: [
            "Chacun des quatre témoignages contient une clef.",
            "Chaque clef correspond à un chiffre.",
            "Respectez l'ordre des quatre membres indiqué dans les archives."
    ]
},
    raphael: {
         title: "Memoria itinerum",

         question: "Inscrivez la clef finale du fragment de Raphaël.",

        answers: ["73924"],

        success: "Le fragment mémoriel de Raphaël a été restauré.",

        unlock: [],

        gem: 0,

        hints: [
            "Avez-vous retrouvé le testament du Grand Sensei ?",
            "Reconstituez correctement les liens familiaux.",
            "Lisez les chiffres de haut en bas et de gauche à droite."
    ]
},
    simon: {
        title: "Memoria concordiae",

        question: "Inscrivez la clef finale du fragment de Simon.",

        answers: ["3100"],

        success: "Le fragment mémoriel de Simon a été restauré.",

        unlock: [],

        gem: 1,

        hints: [
            "Avez-vous retrouvé le rapport de mission interdimensionnelle ?",
            "Prenez en compte les bugs affectant chaque récompense.",
            "Additionnez les trois récompenses effectivement obtenues."
    ]
},
adele: {
    title: "Memoria absentium",
    question: "Inscrivez la clef finale du fragment des absentes.",
    answers: ["26065826"],
    success: "Le fragment mémoriel de Camille et Adèle a été restauré.",
    unlock: [],
    gem: 2,
    hints: [
        "Avez-vous retrouvé le dernier parchemin ?",
        "Toutes les informations recueillies sont importantes.",
        "Respectez les opérations indiquées dans le parchemin."
    ]
},
    charlotte: {
        title: "Memoria sapientiae",

        question: "Inscrivez la clef finale du fragment de Charlotte.",

        answers: ["09052024"],

        success: "Le fragment mémoriel de Charlotte a été restauré.",

        unlock: [],

        gem: 3,

        hints: [
        "Avez-vous retrouvé le parchemin Pactum Aeternum ?",
        "Souvenez-vous du jour de fondation du Pacte.",
        "C'était un 9 mai"
    ]
}
};

function normalizeAnswer(value) {
    return String(value)
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]/g, "");
}

function checkAnswer(puzzleId, answer) {

    const puzzle = PUZZLES[puzzleId];

    if (!puzzle) {
        return false;
    }

    return puzzle.answers.some(
        accepted =>
            normalizeAnswer(accepted) ===
            normalizeAnswer(answer)
    );
}
