class Aviao
{
    constructor(marca, turbinas)
    {
        this.marca = marca;
        this.turbinas = turbinas;
    }
}

const asas = Symbol();
const pilotos = Symbol();

Aviao.prototype[asas] = 2;
Aviao.prototype[pilotos] = 3;

const boeing = new Aviao("boeing", 10);

console.log(boeing);

console.log(`asas: ${boeing[asas]}`);

console.log(`pilotos: ${boeing[pilotos]}`);
