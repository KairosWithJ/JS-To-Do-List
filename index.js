const input = document.getElementById("input");
const submitBtn = document.getElementById("Submit");
const list = document.getElementById("TheList");

function addTodo() {
    if (input.value !== "") {
        const li = document.createElement("li");
        li.textContent = input.value;

        list.appendChild(li);

    } else {
        // some alert if empty

    }
    
}
function remove(event) {
    // Only remove if an li was double-clicked
    if (event.target.tagName === "LI") {
        event.target.remove();
        event.preventDefault();
    }
}
submitBtn.addEventListener("click", addTodo);
list.addEventListener("dblclick", remove)
