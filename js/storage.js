
const GameStorage = {

    key: "archivum-stephani-v1",

    defaultState() {
        return {
            unlocked: ["home", "journal"],
            solved: [],
            gems: [false, false, false, false],
            completed: false
        };
    },

    load() {
        try {
            const saved = localStorage.getItem(this.key);

            if (!saved) {
                return this.defaultState();
            }

            return {
                ...this.defaultState(),
                ...JSON.parse(saved)
            };

        } catch (error) {
            console.error("Erreur de sauvegarde :", error);
            return this.defaultState();
        }
    },

    save(state) {
        try {
            localStorage.setItem(
                this.key,
                JSON.stringify(state)
            );
        } catch (error) {
            console.error("Sauvegarde impossible :", error);
        }
    },

    reset() {
        localStorage.removeItem(this.key);
        return this.defaultState();
    }
};
