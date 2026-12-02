class Theatre {
    private totalClients: number = 0;
    private recetteTotale: number = 0;

    constructor(
        public nom: string,
        public capaciteMax: number
    ) {}

    inscrire(nbClients: number, prixPlace: number): void {
        if (this.totalClients + nbClients <= this.capaciteMax) {
            this.totalClients += nbClients;
            this.recetteTotale += nbClients * prixPlace;
        } else {
            console.log(`Erreur : capacité max (${this.capaciteMax}) dépassée, inscription refusée.`);
        }
    }

    getTotalClients(): number {
        return this.totalClients;
    }

    getRecetteTotale(): number {
        return this.recetteTotale;
    }
}

const theatre = new Theatre('Théâtre de Montpellier', 100);
theatre.inscrire(40, 15);
theatre.inscrire(40, 15);
theatre.inscrire(30, 15); // 110 > 100 → message d'erreur

console.log(`Total clients : ${theatre.getTotalClients()}`);   // 80
console.log(`Recette totale : ${theatre.getRecetteTotale()} €`); // 1200 €