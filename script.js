```javascript
const title = document.getElementById("title");
const changeBtn = document.getElementById("changeBtn");

changeBtn.addEventListener("click", function() {
    title.textContent = "Текст успішно змінено!";
    title.style.color = "blue";
    title.style.fontSize = "32px";
});

const nameInput = document.getElementById("nameInput");
const greetBtn = document.getElementById("greetBtn");
const clearBtn = document.getElementById("clearBtn");
const result = document.getElementById("result");

greetBtn.addEventListener("click", function() {
    const name = nameInput.value.trim();

    if (name === "") {
        result.textContent = "Будь ласка, введіть ім'я!";
        result.style.color = "red";
    } else {
        result.textContent = "Привіт, " + name + "!";
        result.style.color = "green";
    }
});

clearBtn.addEventListener("click", function() {
    nameInput.value = "";
    result.textContent = "";
});
```
