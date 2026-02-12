import readline from "readline-sync";
import bcrypt from "bcrypt";


let senha = readline.question("Digite sua senha:")

senha = bcrypt.hash(senha, function(err, hash) {
    // Store hash in your password DB.
});

console.log("sua senha é ", senha);
