let button = document.querySelector(".btn");
let box = document.querySelector(".box");

let messages = [
    "Login Successful!",
    "You have 3 new messages.",
    "You have 5 new mails.",
    "Meeting starts in 10 minutes."
];
button.addEventListener("click", function () {
    box.innerHTML = "";
    let i = 0;
    let interval = setInterval(function () {
        box.innerHTML += "<h1>" + messages[i] + "</h1>";
        i++;
        if (i === messages.length) {
            clearInterval(interval);
        }
    }, 2000);
});