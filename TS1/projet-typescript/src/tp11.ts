interface Forme {
    surface(): number;
    perimetre(): number;
}

class Cercle implements Forme {
    constructor(public rayon: number) {}

    surface(): number {
        return Math.PI * this.rayon ** 2;
    }

    perimetre(): number {
        return 2 * Math.PI * this.rayon;
    }
}

class Rectangle implements Forme {
    constructor(
        public longueur: number,
        public largeur: number
    ) {}

    surface(): number {
        return this.longueur * this.largeur;
    }

    perimetre(): number {
        return 2 * (this.longueur + this.largeur);
    }
}

class Carre extends Rectangle {
    constructor(cote: number) {
        super(cote, cote);
    }
}

const formes: Forme[] = [new Cercle(2), new Carre(4), new Rectangle(3, 5)];

formes.forEach(forme => {
    console.log(`Périmètre : ${forme.perimetre().toFixed(2)} | Surface : ${forme.surface().toFixed(2)}`);
});
// Périmètre : 12.57 | Surface : 12.57
// Périmètre : 16.00 | Surface : 16.00
// Périmètre : 16.00 | Surface : 15.00