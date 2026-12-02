class Rectangle {
    constructor(
        public largeur: number,
        public longueur: number
    ) {}

    getSurface(): number {
        return this.largeur * this.longueur;
    }

    getPerimetre(): number {
        return 2 * (this.largeur + this.longueur);
    }
}

const r = new Rectangle(3, 5);
console.log(r.getSurface());   // 15
console.log(r.getPerimetre()); // 16