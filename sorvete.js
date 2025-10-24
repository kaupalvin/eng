class MaquinaDeSorvete {
    constructor() {
        if (MaquinaDeSorvete.instance) {
            return MaquinaDeSorvete.instance;
        }
        this.sabores = [];
        MaquinaDeSorvete.instance = this;
    }
    adicionarSabor(sabor) {
        this.sabores.push(sabor);
    }
    mostrarSabores() {
        console.log("Sabores disponíveis:", this.sabores.join(", "));
    }
}

const maquina1 = new MaquinaDeSorvete();
const maquina2 = new MaquinaDeSorvete();

maquina1.adicionarSabor("Chocolate");
maquina2.adicionarSabor("Morango");

maquina1.mostrarSabores();

console.log(maquina1 === maquina2);