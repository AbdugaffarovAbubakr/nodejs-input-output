const fs = require("fs");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("=== Foydalanuvchi ma'lumotlari dasturi ===");

rl.question("Ismingizni kiriting: ", (name) => {
    rl.question("Yoshingiz nechida? ", (age) => {

        const data = `Ism: ${name}\nYosh: ${age}\n\n`;

        fs.appendFileSync("users.txt", data);
        console.log("\n📁 Ma'lumot users.txt fayliga yozildi!");

        const fileData = fs.readFileSync("users.txt", "utf8");
        console.log("\n=== Fayl ichidagi barcha ma'lumotlar ===");
        console.log(fileData);

        rl.close();
    });
});
