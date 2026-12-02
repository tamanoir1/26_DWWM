abstract class Forme {
    abstract getPerimetre(): number;
    abstract getSurface(): number;
}

class Rectangle extends Forme {
    constructor(
        public largeur: number,
        public longueur: number
    ) {
        super();
    }

    getSurface(): number {
        return this.largeur * this.longueur;
    }

    getPerimetre(): number {
        return 2 * (this.largeur + this.longueur);
    }
}

class Cercle extends Forme {
    constructor(public rayon: number) {
        super();
    }

    getSurface(): number {
        return Math.PI * this.rayon ** 2;
    }

    getPerimetre(): number {
        return 2 * Math.PI * this.rayon;
    }
}

const formes: Forme[] = [new Rectangle(3, 5), new Cercle(2)];
formes.forEach(f => {
    console.log(`Surface : ${f.getSurface().toFixed(2)} | Périmètre : ${f.getPerimetre().toFixed(2)}`);
});