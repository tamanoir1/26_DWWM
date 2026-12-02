class departements {
    constructor(
        public nom: string,
        public code: string
    ) {}

    upper(): void{
        console.log(this.nom.toUpperCase())
    }
    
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
//h.upper();