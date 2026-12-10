const testeSlice = [ "a", "b", "c", "d", "e", "f", "g", "h"];

const subArray = testeSlice.slice(4,7);


console.log(subArray);

console.log(testeSlice);

console.log(testeSlice.slice(4 - 1 ,7));

//quando da errado ele retorna vazio = []
console.log(testeSlice.slice(12,53));

//ele pega do 1 a diante
const subArray2 = testeSlice.slice(1);

console.log(subArray2);

