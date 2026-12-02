// /* les variable (let, const)*/

// let age = 25;
// age = 20;
// console.log(age); /*20*/

// const name = "Djoby";
// name = "SEM";
// console.log(name); /*Uncaught TypeError: Assignment to constant variable.*/

// 1. Fonction classique

function dirBonjour(name) {
  // Les backticks permettent d'insérer la variable avec ${name}.
  return `Bonjour ${name}`;
}

console.log(dirBonjour("Djoby")); // Bonjour Djoby
// 2. Fonction fléchée
// Même résultat, écriture plus courte : pas de { } ni de return.
const dirSalut = (name) => `Bonjour ${name}`;

console.log(dirSalut("Djoby")); // Bonjour Djoby
