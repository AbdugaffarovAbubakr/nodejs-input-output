const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("=== Kalkulyator Dasturi ===");
console.log("Amallar:");
console.log("1) Qo‘shish (+)");
console.log("2) Ayirish (-)");
console.log("3) Ko‘paytirish (*)");
console.log("4) Bo‘lish (/)");
console.log("===========================");

rl.question("1-sonni kiriting: ", (a) => {
    rl.question("2-sonni kiriting: ", (b) => {
        rl.question("Amalni tanlang (1/2/3/4): ", (amal) => {

            a = Number(a);
            b = Number(b);
            let natija;

            switch (amal) {
                case "1":
                    natija = a + b;
                    break;
                case "2":
                    natija = a - b;
                    break;
                case "3":
                    natija = a * b;
                    break;
                case "4":
                    natija = b !== 0 ? a / b : "Xatolik: 0 ga bo‘lish mumkin emas!";
                    break;
                default:
                    natija = "Noto‘g‘ri amal tanlandi!";
            }

            console.log(`Natija: ${natija}`);
            rl.close();
        });
    });
});
