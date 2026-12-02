/* les variable (let, const)*/

let age = 25;
age = 20;
console.log(age); /*20*/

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

/* objet */

const user = {
  id: 1,
  name: "Djoby",
};

console.log(user.id);

/*les tableau*/

const nombres = [1, 2, 3, 4];
const double = nombres.map((nombre) => nombre * 2);
console.log(double);

// 4- la destructuration

const person = {
  firstName: "Djoby",
  ages: 22,
};

const { firstName, ages } = person;
console.log(firstName, ages);

const fruit = ["banane", "pomme"];
const [premier, deuxieme] = fruit;
console.log(premier, deuxieme);

// 5 - les operateur de regroupement et decomposition

const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];
console.log(arr2);

const users1 = { names: "SEM", year: 2020 };
const users2 = { ...users1, names: "job", year: 2022 };

console.log(users2);

/* les chaine de caractere modele*/

const nom = "Beda";
const msg = `Welcome ${nom}`;
console.log(msg);

/* Les operateur terniaire et logique*/

const isLogget = true;
console.log(
  isLogget ? "WELCOM" : "CONNECTEZ-VOUS",
); /* si isLogget = true affiche WELCOM sinon affiche CONNECTEZ-VOUS*/

const show = true;
console.log(
  show && "Text visible",
); /* si show egal true afficher text visible*/

/* les callbacks */

function processUser(action) {
  const name = "Djoby";
  action(name);
}

processUser((name) => {
  console.log(name);
});

/* async await et fetch */

async function getData() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = await res.json();
  console.log(data);
}

getData()
