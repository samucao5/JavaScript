const myObject = 
{
    a: "b",
};

console.log(Object.getPrototypeOf(myObject));

console.log(Object.getPrototypeOf(myObject) === Object.prototype);

const mySecundObject = Object.create(myObject);

console.log(mySecundObject);

console.log(mySecundObject.a);

console.log(Object.getPrototypeOf(mySecundObject) === myObject);