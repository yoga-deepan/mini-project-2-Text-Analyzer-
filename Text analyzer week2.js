let textInput = document.getElementById("textInput");
let meterFill = document.getElementById("meterFill");
let status = document.getElementById("status");
let restartBtn = document.getElementById("restartBtn");

let maxLimit = 100;

textInput.addEventListener("input", () => {
    let length = textInput.value.length;

    // Update meter bar
    let percentage = (length / maxLimit) * 100;
    meterFill.style.width = percentage + "%";

    textInput.classList.add("neon");

    status.textContent = length + " / " + maxLimit + " characters";

    if (length > maxLimit) {
        textInput.classList.add("shake");
        status.textContent = "Limit exceeded!";
        status.style.color = "yellow";

        setTimeout(() => {
            textInput.classList.remove("shake");
        }, 400);
    }
});

restartBtn.addEventListener("click", () => {
    textInput.value = "";
    meterFill.style.width = "0%";
    status.textContent = "0 / 100 characters";
    status.style.color = "#fff";

    textInput.classList.remove("neon");
});