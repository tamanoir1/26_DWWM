"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CompteBancaire {
    _numero;
    _solde;
    constructor(_numero, _solde) {
        this._numero = _numero;
        this._solde = _solde;
    }
    getNumero() {
        return this._numero;
    }
    setNumero(numero) {
        this._numero = numero;
    }
    getSolde() {
        return this._solde;
    }
    setSolde(solde) {
        this._solde = solde;
    }
}
class CompteTaux extends CompteBancaire {
    taux;
    constructor(numero, solde, taux) {
        super(numero, solde);
        this.taux = taux;
    }
    getTaux() {
        return this.taux;
    }
}
const ca = new CompteBancaire('a', 5);
const ta = new CompteTaux('a', 5, 2);
const cb = new CompteBancaire('b', 10);
const tb = new CompteTaux('b', 10, 3);
const comptes = [ca, ta, cb, tb];
for (const c of comptes) {
    if (c instanceof CompteTaux) {
        console.log(c.getNumero(), c.getSolde(), c.getTaux());
    }
    else {
        console.log(c.getNumero(), c.getSolde());
    }
}
//# sourceMappingURL=tp09.js.map