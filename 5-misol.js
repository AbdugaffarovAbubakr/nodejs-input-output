const fs = require("fs");
const readline = require("readline");

if (!fs.existsSync("todos.json")) {
    fs.writeFileSync("todos.json", "[]");
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function showMenu() {
    console.log("\n=== TODO SYSTEM ===");
    console.log("1) Yangi vazifa qo‘shish");
    console.log("2) Vazifalarni ko‘rish");
    console.log("3) Vazifani yangilash");
    console.log("4) Vazifani o‘chirish");
    console.log("5) Chiqish");
    console.log("====================");

    rl.question("Tanlovni kiriting: ", (choice) => {
        switch (choice) {
            case "1":
                createTodo();
                break;
            case "2":
                listTodos();
                break;
            case "3":
                updateTodo();
                break;
            case "4":
                deleteTodo();
                break;
            case "5":
                console.log("Dasturdan chiqildi!");
                rl.close();
                break;
            default:
                console.log("❌ Noto‘g‘ri tanlov!");
                showMenu();
        }
    });
}

function createTodo() {
    rl.question("Yangi vazifa matnini kiriting: ", (text) => {
        let todos = JSON.parse(fs.readFileSync("todos.json", "utf8"));
        todos.push({ id: Date.now(), text });

        fs.writeFileSync("todos.json", JSON.stringify(todos, null, 2));
        console.log("✅ Vazifa muvaffaqiyatli qo‘shildi!");

        showMenu();
    });
}

function listTodos() {
    let todos = JSON.parse(fs.readFileSync("todos.json", "utf8"));

    console.log("\n=== Barcha vazifalar ===");
    if (todos.length === 0) {
        console.log("Hozircha vazifa yo‘q.");
    } else {
        todos.forEach((t, i) => {
            console.log(`${i + 1}) (${t.id}) → ${t.text}`);
        });
    }

    showMenu();
}

function updateTodo() {
    let todos = JSON.parse(fs.readFileSync("todos.json", "utf8"));

    if (todos.length === 0) {
        console.log("❌ O‘zgartirish uchun vazifa yo‘q!");
        return showMenu();
    }

    listTodos();

    rl.question("Yangilamoqchi bo‘lgan vazifa raqami: ", (num) => {
        num = Number(num);

        if (num < 1 || num > todos.length) {
            console.log("❌ Noto‘g‘ri raqam!");
            return showMenu();
        }

        rl.question("Yangi matnni kiriting: ", (newText) => {
            todos[num - 1].text = newText;

            fs.writeFileSync("todos.json", JSON.stringify(todos, null, 2));
            console.log("🔄 Vazifa muvaffaqiyatli yangilandi!");

            showMenu();
        });
    });
}

function deleteTodo() {
    let todos = JSON.parse(fs.readFileSync("todos.json", "utf8"));

    if (todos.length === 0) {
        console.log("❌ O‘chirish uchun vazifa yo‘q!");
        return showMenu();
    }

    listTodos();

    rl.question("O‘chirmoqchi bo‘lgan vazifa raqami: ", (num) => {
        num = Number(num);

        if (num < 1 || num > todos.length) {
            console.log("❌ Noto‘g‘ri raqam!");
            return showMenu();
        }

        todos.splice(num - 1, 1);
        fs.writeFileSync("todos.json", JSON.stringify(todos, null, 2));

        console.log("🗑 Vazifa muvaffaqiyatli o‘chirildi!");
        showMenu();
    });
}

showMenu();