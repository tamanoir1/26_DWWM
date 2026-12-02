abstract class Piece {
    constructor(
        public superficie: number,
        public etage: number // 0 = RDC, 1 = 1er étage...
    ) {}
}

class Chambre extends Piece {}
class Cuisine extends Piece {}
class Salon extends Piece {}
class SalleDeBain extends Piece {}
class WC extends Piece {}

class Maison {
    private pieces: Piece[] = [];

    ajouterPiece(piece: Piece): void {
        this.pieces.push(piece);
    }

    getSuperficieTotale(): number {
        return this.pieces.reduce((total, p) => total + p.superficie, 0);
    }

    getSuperficieParEtage(etage: number): number {
        return this.pieces
            .filter(p => p.etage === etage)
            .reduce((total, p) => total + p.superficie, 0);
    }

    // Bonus (présent dans le diagramme de classes)
    getNbPiecesParType(type: new (...args: any[]) => Piece): number {
        return this.pieces.filter(p => p instanceof type).length;
    }
}

const maison = new Maison();
maison.ajouterPiece(new Salon(30, 0));
maison.ajouterPiece(new Cuisine(15, 0));
maison.ajouterPiece(new WC(2, 0));
maison.ajouterPiece(new Chambre(12, 1));
maison.ajouterPiece(new Chambre(10, 1));
maison.ajouterPiece(new SalleDeBain(6, 1));

console.log(maison.getSuperficieTotale());       // 75
console.log(maison.getSuperficieParEtage(0));    // 47
console.log(maison.getSuperficieParEtage(1));    // 28
console.log(maison.getNbPiecesParType(Chambre)); // 2