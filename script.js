const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
const historyList = document.getElementById("history-list");

let expression = "";
let history = [];

function updateHistory() {
    historyList.innerHTML = "";
    history.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        li.addEventListener("click", () => {
            const result = item.split("=")[1].trim();
            expression = result;
            display.value = result;
        });
        historyList.appendChild(li);
    });
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if (value === "C") {
            expression = "";
            display.value = "";
            return;
        }

        if (value === "⌫") {
            expression = expression.slice(0, -1);
            display.value = expression;
            return;
        }

        if (value === "=") {
            if (expression.trim() === "") {
                expression = "0";
                display.value = "0";
                return;
            }

            try {
                const sanitized = expression
                  .replace(/×/g, "*")
                  .replace(/÷/g, "/")
                  .replace(/−/g, "-");

                const result = Function(`return ${sanitized}`)();
                const record = `${expression} = ${result}`;

                history.unshift(record);
                history = history.slice(0, 10);
                updateHistory();

                expression = result.toString();
                display.value = result;
            } catch {
                display.value = "Error";
                expression = "";
            }
            return;
        }

        expression += value;
        display.value = expression;
    });
});

/* Keyboard Support */
document.addEventListener("keydown", e => {
    if ("0123456789+-*/.%".includes(e.key)) {
        expression += e.key;
        display.value = expression;
    }

    if (e.key === "Enter") {
        document.getElementById("equals").click();
    }

    if (e.key === "Backspace") {
        document.getElementById("backspace").click();
    }

    if (e.key.toLowerCase() === "c") {
        document.getElementById("clear").click();
    }
});