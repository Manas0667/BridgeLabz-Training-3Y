async function loadTimetable() {

    let day = document.getElementById("day").value;
    let container = document.getElementById("timetable");

    container.innerHTML = "Loading...";

    try {

        let response = await fetch(
            `http://localhost:3005/timetable?day=${day}`
        );

        if (!response.ok) {
            throw new Error("Unable to fetch timetable");
        }

        let classes = await response.json();

        container.innerHTML = "";

        if (classes.length === 0) {
            container.innerHTML = "No classes today.";
            return;
        }

        classes.forEach(function (item) {

            container.innerHTML += `
                <div>
                    <h3>${item.subject}</h3>
                    <p>Faculty: ${item.faculty}</p>
                    <p>Time: ${item.time}</p>
                    <hr>
                </div>
            `;

        });

    } catch (error) {
        container.innerHTML = "Failed to load timetable";
    }

}

document.getElementById("day").addEventListener("change", loadTimetable);

loadTimetable();