class departements {
    constructor(
        public nom: string,
        public code: string
    ) {}
}

class villes {
    constructor(
        public nom: string,
        public pop: number,
        public departement: departements
    ) {}
}

let h = new departements('Hérault','34000')
let m = new villes('montpellier',300000,h)

// test
//console.log(m.nom,m.pop,m.departement.nom,m.departement.code)