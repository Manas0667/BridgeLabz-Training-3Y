function loadEmployees() {

    let xhr = new XMLHttpRequest();

    xhr.open("GET", "http://localhost:3002/employees", true);

    xhr.onload = function () {

        if (xhr.status === 200) {

            let employees = JSON.parse(xhr.responseText);
            let output = "";

            employees.forEach(function (employee) {

                output += `
                    <div>
                        <h3>${employee.name}</h3>
                        <span>${employee.status}</span>

                        <button onclick="toggleStatus('${employee.id}', '${employee.status}')">
                            Toggle Status
                        </button>
                    </div>
                    <hr>
                `;

            });

            document.getElementById("employees").innerHTML = output;

        }

    };

    xhr.send();

}

function toggleStatus(id, currentStatus) {

    let newStatus = currentStatus === "active" ? "inactive" : "active";

    let row = event.target;
    let previousText = row.previousElementSibling.innerText;

    row.previousElementSibling.innerText = newStatus;
    document.getElementById("message").innerText = "";

    let xhr = new XMLHttpRequest();

    xhr.open("PATCH", `http://localhost:3002/employees/${id}`, true);
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onload = function () {

        if (xhr.status >= 200 && xhr.status < 300) {
            document.getElementById("message").innerText = "Status updated successfully";
        } else {
            row.previousElementSibling.innerText = previousText;
            document.getElementById("message").innerText = "Failed to update status";
        }

    };

    xhr.onerror = function () {
        row.previousElementSibling.innerText = previousText;
        document.getElementById("message").innerText = "Network error";
    };

    xhr.send(JSON.stringify({ status: newStatus }));

}

loadEmployees();