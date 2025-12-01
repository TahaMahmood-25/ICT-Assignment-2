const prompt = require("prompt-sync")();

let tasks = [];

while (true) {
    console.log("\nTo-Do List Menu:");
    console.log("1. Add Task");
    console.log("2. Remove Task");
    console.log("3. View Tasks");
    console.log("4. Clear Tasks");
    console.log("5. Exit");

    let choice = prompt("Choose an option: ");

    if (choice === "1") {
        let task = prompt("Enter task: ");
        tasks.push(task);
        console.log("task added");
    }

    else if (choice === "2") {
        console.log("Tasks ");
        tasks.forEach((t, i) => console.log((i+1) + ". " + t));
        let remove = prompt("Task number to remove ");
        tasks.splice(remove - 1, 1);
        console.log("Task removed");
    }

    else if (choice === "3") {
        console.log("Your tsks ");
        tasks.forEach((t, i) => console.log((i+1) + ". " + t));
    }

    else if (choice === "4") {
        tasks = [];
        console.log("All tasks cleaed");
    }

    else if (choice === "5") {
        break;
    }

    else {
        console.log("Invlid choice ");
    }
}
