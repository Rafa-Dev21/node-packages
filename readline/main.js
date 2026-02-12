const readline = require("readline-sync")

let nome = readline.question("Qual e o seu nome? ")

let idade = readline.question("Qual e a sua idade? ")

let bairro = readline.question("Qual e o bairro? ")

console.log(`O teu nome é ${nome} Você tem ${idade} anos e mora no bairro ${bairro}`);