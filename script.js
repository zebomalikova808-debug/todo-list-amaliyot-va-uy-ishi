let box = document.getElementById("box");
let inp = document.getElementById("input");
let sendBtn = document.getElementById("sendBtn");
let themeBtn = document.getElementById("themeBtn");

let todo = ["NOTE 1#", "NOTE 2#", "NOTE 3#"];

function renderData(data) {
  box.innerHTML = "";

  data.forEach((item, index) => {
    let div = document.createElement("div");

    div.className =
      "flex justify-between items-center w-[520px] mx-auto py-3 border-b border-[#6C63FF] last:border-none";

    div.innerHTML = `
            <div>
              <input type="checkbox"/>
              <span class="font-bold">${item}</span>
            </div>
            <div>
              <button class="edit">✏️</button>
              <button class="delete">🗑️</button>
            </div>
        `;

    let deleteBtn = div.querySelector(".delete");
    let editBtn = div.querySelector(".edit");

    deleteBtn.addEventListener("click", () => {
      let filteredTodo = todo.filter((todoItem, indexTodo) => {
        if (indexTodo !== index) {
          return todoItem;
        }
      });
      todo = filteredTodo;
      renderData(filteredTodo);
    });

    editBtn.addEventListener("click", () => {
      let newText = prompt("Yangi nomni kiriting:", item);

      if (newText) {
        todo[index] = newText;
        renderData(todo);
      }
    });

    let checkbox = div.querySelector("input");
    let span = div.querySelector("span");

    checkbox.addEventListener("change", () => {
      span.classList.toggle("line-through");
      span.classList.toggle("text-gray-400");
    });

    box.appendChild(div);
  });
}

sendBtn.addEventListener("click", () => {
  let newTodo = prompt("Yangi qayd nomi:");

  if (newTodo) {
    todo.push(newTodo);
    renderData(todo);
  }
});

inp.addEventListener("input", () => {
  let search = todo.filter((item) => {
    return item.toLowerCase().includes(inp.value.toLowerCase());
  });

  renderData(search);
});

themeBtn.onclick = () => {
  document.body.classList.toggle("bg-[#252525]");
  document.body.classList.toggle("text-white");

  if (document.body.classList.contains("bg-[#252525]")) {
    themeBtn.textContent = "☀️";
  } else {
    themeBtn.textContent = "🌑";
  }
};

renderData(todo);
