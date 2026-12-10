const testePadStart = "5";

//começa com o quantidade padStart(quantidade de digitos, o que vai prencher);
const novoNumero = testePadStart.padStart(4, "0");


console.log(novoNumero);

const novoNumero2 = testePadStart.padEnd(4, "#");

console.log(novoNumero2);
