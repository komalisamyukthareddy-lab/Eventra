function getEvents() {
    return JSON.parse(localStorage.getItem("events")) || [];
}

function saveEvents(events) {
    localStorage.setItem("events", JSON.stringify(events));
}

/* ---------- ADMIN ---------- */

function addEvent() {
    let events = getEvents();

    events.push({
        title: document.getElementById("name").value,  // ✅ FIX
        eventDate: eventDate.value,
        regOpen: regOpen.value,
        regClose: regClose.value,
        fee: fee.value,
        prize: prize.value,
        activities: activities.value,
        registrations: []
    });

    saveEvents(events);
    alert("Event Created Successfully");
    showAdminEvents();
}



function showAdminEvents() {
    let div = document.getElementById("adminEvents");
    div.innerHTML = "";

    getEvents().forEach((e, i) => {
        const eventTitle = e.title || e.name || "Untitled Event";

        div.innerHTML += `
            <p>
                <b>${eventTitle}</b><br>
                Registrations: ${e.registrations.length}<br>
                <button onclick="viewStudents(${i})">View Students</button>
                <button onclick="deleteEvent(${i})">Delete</button>
            </p>
        `;
    });
}

function viewStudents(i) {
    let students = getEvents()[i].registrations;
    if (students.length === 0) {
        alert("No students registered");
        return;
    }
    alert("Registered Roll Numbers:\n\n" + students.join("\n"));
}

function deleteEvent(i) {
    let events = getEvents();
    events.splice(i, 1);
    saveEvents(events);
    showAdminEvents();
}

function changePassword() {
    let pass = prompt("Enter new admin password");
    if (pass) {
        localStorage.setItem("adminPass", pass);
        alert("Password Updated");
    }
}

/* ---------- STUDENT ---------- */

function showStudentEvents() {
    let div = document.getElementById("studentEvents");
    div.innerHTML = "";

    let today = new Date().toISOString().split("T")[0];

    getEvents().forEach((e, i) => {
        const eventTitle = e.title || e.name || "Untitled Event";
        let open = today <= e.regClose;

        div.innerHTML += `
            <p>
                <b>${eventTitle}</b><br>
                Event Date: ${e.eventDate}<br>
                Entry Fee: ${e.fee}<br>
                Prize Pool: ${e.prize}<br>
                Activities: ${e.activities}<br>
                Status: ${open ? "Open" : "Closed"}<br>
                ${open ? `<button onclick="register(${i})">Register</button>` : `<button disabled>Closed</button>`}
            </p>
        `;
    });
}

function register(i) {
    let roll = prompt("Enter your Roll Number");
    if (!roll) return;

    let events = getEvents();
    if (events[i].registrations.includes(roll)) {
        alert("Student already registered");
        return;
    }

    events[i].registrations.push(roll);
    saveEvents(events);
    alert("Registration Successful");
    showStudentEvents();
}

/* ---------- HOME ---------- */

function displayEvents() {
    let div = document.getElementById("eventList");
    div.innerHTML = "";

    let today = new Date().toISOString().split("T")[0];
    let ongoing = getEvents().filter(e => today <= e.regClose);

    if (ongoing.length === 0) {
        div.innerHTML = `<div class="no-events">No ongoing events</div>`;
        return;
    }

    ongoing.forEach(e => {
        const eventTitle = e.title || e.name || "Untitled Event";
        div.innerHTML += `
            <p>
                <b>${eventTitle}</b><br>
                Event Date: ${e.eventDate}<br>
                Prize Pool: ${e.prize}
            </p>
        `;
    });
}