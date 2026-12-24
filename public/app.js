const form = document.querySelector("#task-form");
const titleInput = document.querySelector("#task-title");
const list = document.querySelector("#task-list");
const count = document.querySelector("#task-count");

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options
  });
  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    throw new Error(data.error || `Request failed (${response.status})`);
  }
  return response.status === 204 ? null : response.json();
}

function render(tasks) {
  list.innerHTML = "";
  count.textContent = `${tasks.filter(t => !t.completed).length} remaining · ${tasks.length} total`;

  if (!tasks.length) {
    list.innerHTML = '<li class="empty">No tasks yet. Add your first task above.</li>';
    return;
  }

  for (const task of tasks) {
    const item = document.createElement("li");
    if (task.completed) item.classList.add("done");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Mark ${task.title} complete`);
    checkbox.addEventListener("change", async () => {
      try {
        await request(`/api/tasks/${task.id}`, {
          method: "PATCH",
          body: JSON.stringify({ completed: checkbox.checked })
        });
        await loadTasks();
      } catch (error) { alert(error.message); }
    });

    const text = document.createElement("span");
    text.textContent = task.title;

    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Delete";
    remove.addEventListener("click", async () => {
      try {
        await request(`/api/tasks/${task.id}`, { method: "DELETE" });
        await loadTasks();
      } catch (error) { alert(error.message); }
    });

    item.append(checkbox, text, remove);
    list.append(item);
  }
}

async function loadTasks() {
  try { render(await request("/api/tasks")); }
  catch (error) {
    count.textContent = "Could not connect to API";
    list.innerHTML = `<li class="empty">${error.message}</li>`;
  }
}

form.addEventListener("submit", async event => {
  event.preventDefault();
  const title = titleInput.value.trim();
  if (!title) return;

  try {
    await request("/api/tasks", { method: "POST", body: JSON.stringify({ title }) });
    titleInput.value = "";
    await loadTasks();
  } catch (error) { alert(error.message); }
});

loadTasks();
