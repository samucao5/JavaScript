const myJson = '{"name":"Samuel", "age": 21, "skills":["C++", "JAVA", "C#", "JS"]}';

//transformar de JSON para Objeto
const myObject = JSON.parse(myJson);

console.log(myObject);

console.log(myObject.name, myObject.skills);

console.log(typeof myObject);

myObject.isOpenToWork = true;

console.log(myObject);

//transformar de Objeto para JSON
const myNewJson = JSON.stringify(myObject);

console.log(myNewJson);

console.log(typeof myNewJson);