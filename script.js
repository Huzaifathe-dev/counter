let count = 0;

function increase() {
    count++;
    document.querySelector("#count").innerText = count;
}

function reset() {
    count = 0;
    document.querySelector("#count").innerText = count;
}