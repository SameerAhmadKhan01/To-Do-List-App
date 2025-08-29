document.getElementById("add-btn").onclick = function () {
  const input = document.getElementById("task-input");
  const text = input.value.trim();
  if (text) {
    const li = document.createElement("li");
    li.textContent = text;
    li.onclick = () => li.classList.toggle("completed");
    document.getElementById("todo-list").appendChild(li);
    input.value = "";
  }
};
