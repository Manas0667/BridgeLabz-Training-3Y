$(document).ready(function () {

    function loadTasks() {

        let filter = $("#filter").val();
        let params = {};

        if (filter === "completed") {
            params.completed = true;
        } else if (filter !== "all") {
            params.priority = filter;
        }

        $.ajax({
            url: "http://localhost:3003/tasks",
            method: "GET",
            data: params,

            success: function (tasks) {

                $("#tasks").html("");

                tasks.forEach(function (task) {

                    $("#tasks").append(`
                        <div>
                            <input type="checkbox"
                                class="task-check"
                                data-id="${task.id}"
                                ${task.completed ? "checked" : ""}>

                            <span>${task.title}</span>
                            <span>Priority: ${task.priority}</span>
                        </div>
                    `);

                });

                if (tasks.length === 0) {
                    $("#tasks").html("No tasks found");
                }

            }
        });

    }

    $("#filter").on("change", loadTasks);

    $("#tasks").on("change", ".task-check", function () {

        let id = $(this).data("id");
        let completed = $(this).is(":checked");

        $.ajax({
            url: `http://localhost:3003/tasks/${id}`,
            method: "PATCH",
            contentType: "application/json",
            data: JSON.stringify({ completed: completed }),

            error: function () {
                alert("Failed to update task");
                loadTasks();
            }
        });

    });

    loadTasks();

});