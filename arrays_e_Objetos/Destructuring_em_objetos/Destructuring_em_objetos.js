const userDetails = 
{
    firstName: "Samuel",
    lastName: "Silva",
    job: "Industrial automation",
}

const {firstName, lastName, job} = userDetails;

console.log(firstName, lastName, job);

console.log(userDetails);

//renomear variaveis 
const {firstName: primeiroNome} = userDetails;

console.log(primeiroNome);
