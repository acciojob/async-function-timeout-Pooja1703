
let text = document.getElementById("text");
let delay = document.getElementById("delay");
let btn = document.getElementById("btn");
let output = document.getElementById("output");

function wait(ms) {
    return new Promise(function(resolve) {
        setTimeout(resolve, ms);
    });
}

async function showMessage() {
    let message = text.value;
    let time = Number(delay.value);

    await wait(time);

    output.innerText = message;
}

btn.addEventListener("click", function(event) {
    event.preventDefault();
    showMessage();
});

