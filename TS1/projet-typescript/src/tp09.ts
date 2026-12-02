class CompteBancaire {
    constructor(
        private _numero: string,
        private _solde: number
    ) {}

    getNumero(): string {
        return this._numero;
    }

    setNumero(numero: string) {
        this._numero = numero;
    }

    getSolde(): number {
        return this._solde;
    }

    setSolde(solde: number) {
        this._solde = solde;
    }
}

class CompteTaux extends CompteBancaire {
    constructor(
        numero: string,
        solde: number,
        private taux: number
    ) {
        super(numero, solde);
    }

    getTaux():number{
        return this.taux;
    }
}

const ca = new CompteBancaire('a',5);
const ta = new CompteTaux('a',5,2);
const cb = new CompteBancaire('b',10);
const tb = new CompteTaux('b',10,3);

const comptes:CompteBancaire[]=[ca,ta,cb,tb]

for (const c of comptes) {
    if (c instanceof CompteTaux) {
        console.log(c.getNumero(), c.getSolde(), c.getTaux());
    } else {
        console.log(c.getNumero(), c.getSolde());
    }
}