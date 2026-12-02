class CompteBancaire {
    constructor(
        private _numero: string,
        private _solde: number
    ) {}

    get numero(): string {
        return this._numero;
    }

    set numero(numero: string) {
        this._numero = numero;
    }

    get solde(): number {
        return this._solde;
    }

    set solde(solde: number) {
        this._solde = solde;
    }
}

// Instanciation
const compte = new CompteBancaire('FR001', 500);

// Modification avec les setters
compte.numero = 'FR002';
compte.solde = 1200;

// Affichage avec les getters
console.log(`Numéro : ${compte.numero}`);   // Numéro : FR002
console.log(`Solde : ${compte.solde} €`);   // Solde : 1200 €