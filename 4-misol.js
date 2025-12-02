const fs = require("fs");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

if (!fs.existsSync("users.json")) {
    fs.writeFileSync("users.json", "[]");
}

console.log("=== Login & Register CLI Sistemi ===");
console.log("1) Register (yangi foydalanuvchi)");
console.log("2) Login (tizimga kirish)");
console.log("===================================");

rl.question("Tanlang (1 yoki 2): ", (choice) => {
    if (choice === "1") {
        register();
    } else if (choice === "2") {
        login();
    } else {
        console.log("❌ Noto‘g‘ri tanlov!");
        rl.close();
    }
});

function register() {
    rl.question("Username kiriting: ", (username) => {
        rl.question("Password kiriting: ", (password) => {
            let users = JSON.parse(fs.readFileSync("users.json", "utf8"));

            const exists = users.find((u) => u.username === username);
            if (exists) {
                console.log("❌ Bu username allaqachon mavjud!");
                rl.close();
                return;
            }

            users.push({ username, password });
            fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

            console.log("✅ Muvaffaqiyatli ro‘yxatdan o‘tdingiz!");
            rl.close();
        });
    });
}

function login() {
    rl.question("Username: ", (username) => {
        rl.question("Password: ", (password) => {
            let users = JSON.parse(fs.readFileSync("users.json", "utf8"));

            const user = users.find(
                (u) => u.username === username && u.password === password
            );

            if (user) {
                console.log(`🎉 Xush kelibsiz, ${username}! Tizimga muvaffaqiyatli kirdingiz.`);
            } else {
                console.log("❌ Username yoki parol noto‘g‘ri!");
            }

            rl.close();
        });
    });
}
