 let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    displayTasks();

    document.getElementById("taskForm").addEventListener("submit", function (e) {
      e.preventDefault();
      addTask();
    });

    document.getElementById("filterPriority").addEventListener("change", displayTasks);
    document.getElementById("search").addEventListener("input", displayTasks);


    // ADD OR UPDATE TASK
    function addTask() {

      let id = document.getElementById("taskId").value;
      let title = document.getElementById("title").value.trim();
      let description = document.getElementById("description").value.trim();
      let date = document.getElementById("date").value;
      let priority = document.getElementById("priority").value;

      if (title === "" || date === "") {
        alert("Title and Due Date required!");
        return;
      }

      if (id) {
        let index = tasks.findIndex(t => t.id == id);
        tasks[index] = { id: Number(id), title, description, date, priority };
      } else {
        tasks.push({
          id: Date.now(),
          title,
          description,
          date,
          priority
        });
      }

      saveToLocal();
      displayTasks();

      document.getElementById("taskForm").reset();
      document.getElementById("taskId").value = "";
    }


    // DISPLAY TASKS
    function displayTasks() {

      let list = document.getElementById("taskList");
      list.innerHTML = "";

      let filter = document.getElementById("filterPriority").value;
      let search = document.getElementById("search").value.toLowerCase();

      let filteredTasks = tasks.filter(task =>
        (filter === "All" || task.priority === filter) &&
        task.title.toLowerCase().includes(search)
      );

      filteredTasks.forEach(task => {

        let div = document.createElement("div");
        div.className = "task";

        div.innerHTML = `
          <strong>${task.title}</strong><br>
          Description: ${task.description || "None"}<br>
          Due Date: ${task.date}<br>
          Priority: ${task.priority}
          <div class="actions">
            <button onclick="editTask(${task.id})">Edit</button>
            <button onclick="deleteTask(${task.id})">Delete</button>
          </div>
        `;

        list.appendChild(div);
      });
    }


    // DELETE TASK
    function deleteTask(id) {
      tasks = tasks.filter(t => t.id !== id);
      saveToLocal();
      displayTasks();
    }


    // EDIT TASK
    function editTask(id) {
      let task = tasks.find(t => t.id === id);

      document.getElementById("taskId").value = task.id;
      document.getElementById("title").value = task.title;
      document.getElementById("description").value = task.description;
      document.getElementById("date").value = task.date;
      document.getElementById("priority").value = task.priority;
    }


    // SAVE TO LOCAL STORAGE
    function saveToLocal() {
      localStorage.setItem("tasks", JSON.stringify(tasks));
      console.log("Saved:", tasks);
    }
