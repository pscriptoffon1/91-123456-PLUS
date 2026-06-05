let count = 0;

function f1() {
    count++;
    document.getElementById('res').textContent = count;
}

function f2() {
    count--;
    document.getElementById('res').textContent = count;
}

function f3() {
    count = 0;
    document.getElementById('res').textContent = count;
}