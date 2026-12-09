const a = 
{
    nome: "samuel",
}

const b = a;

console.log(a);
console.log(b);


console.log(a === b);

a.age = 21;

console.log(a);
console.log(b);

delete b.age;

console.log(a);
console.log(b);