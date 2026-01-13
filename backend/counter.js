let count = 0;
const value = document.getElementById("value");
const plusBtn = document.getElementById("plus");
const minusBtn = document.getElementById("minus");
const resetBtn = document.getElementById("reset");

function update(newValue, animationClass) {
    count = newValue;
    value.textContent = count;
        value.classList.remove("animate-up", "animate-down", "animate-reset");
    void value.offsetWidth; 
        value.classList.add(animationClass);
}

plusBtn.onclick = () => update(count + 1, "animate-up");
minusBtn.onclick = () => update(count - 1, "animate-down");
resetBtn.onclick = () => update(0, "animate-reset");

