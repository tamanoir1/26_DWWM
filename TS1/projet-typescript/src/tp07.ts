class Commande {
    constructor(
        public article: string,
        public nombre: number,
        public prixUnitaire: number
    ) {}

    coutTotal(): number {
        return this.nombre * this.prixUnitaire;
    }
}

const c1 = new Commande('Stylo', 10, 1.5);
const c2 = new Commande('Cahier', 4, 3.2);

console.log(`${c1.article} : ${c1.coutTotal()} €`);   // Stylo : 15 €
console.log(`${c2.article} : ${c2.coutTotal()} €`);   // Cahier : 12.8 €

class Facture {
    constructor(
        public consommation: number, // en kWh
        public coutKwh: number
    ) {}

    montant(): number {
        return this.consommation * this.coutKwh;
    }
}

const f1 = new Facture(250, 0.2516);
const f2 = new Facture(480, 0.2516);

console.log(`Facture 1 : ${f1.montant().toFixed(2)} €`);
console.log(`Facture 2 : ${f2.montant().toFixed(2)} €`);

class CalculMoyenne {
    private nombres: number[] = [];

    ajout(n: number): void {
        this.nombres.push(n);
    }

    calcul(): number {
        if (this.nombres.length === 0) {
            return 0; // évite une division par zéro
        }
        let somme = 0;
        for (const n of this.nombres) {
            somme += n;
        }
        return somme / this.nombres.length;
    }
}

const moy = new CalculMoyenne();
moy.ajout(10);
moy.ajout(15);
moy.ajout(5);
console.log(moy.calcul()); // 10