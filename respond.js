const socket = io();

const form = document.getElementById("form");
const input = document.getElementById("input");
const messages = document.getElementById("messages");

let interval;
let loadingMessage;
let waitResponse = false;

function createMessage(msg) {
    const item = document.createElement('li');
    item.textContent = msg;
    messages.appendChild(item);
    window.scrollTo(0, document.body.scrollHeight);
}

function waitForResponse() {
    let dots = 1;
    let time = 0;

    loadingMessage = document.createElement('li');
    loadingMessage.textContent = ".";
    messages.appendChild(loadingMessage);

    interval = setInterval(() => {
        dots++;
        time += 0.5;

        if (dots > 3) {
            dots = 1;
        }

        loadingMessage.textContent = ".".repeat(dots);
    }, 500);
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (input.value && !waitResponse) {
        socket.emit('message', input.value);
        createMessage(input.value);
        input.value = '';
        waitForResponse();
        waitResponse = true;
    };
});

socket.on('error', (err) => {
    console.log(err);
});

socket.on('response', (msg) => {
    clearInterval(interval);
    loadingMessage.remove();

    waitResponse = false;
    createMessage(msg);
});