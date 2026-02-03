const input = document.getElementById("input");
const submitBtn = document.getElementById("Submit");
const list = document.getElementById("TheList");

function addTodo() {
    if (input.value === "") {
        // do nothing if input is empty
    } else {
        const li = document.createElement("li");
        li.textContent = input.value;

        list.appendChild(li);

    }
}
submitBtn.addEventListener("click", addTodo);
