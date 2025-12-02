const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ismingizni kiriting: ", function(name) {
    console.log("Salom, " + name);
    rl.close();
});
