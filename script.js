
const form = document.getElementById("grievanceForm");

const searchInput = document.getElementById("searchInput");

let grievances = JSON.parse(
    localStorage.getItem("grievances")
) || [];

function saveData() {
    localStorage.setItem(
        "grievances",
        JSON.stringify(grievances)
    );
}

function showToast(message) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

function updateDashboard() {

    document.getElementById("totalCount").textContent =
        grievances.length;

    document.getElementById("pendingCount").textContent =
        grievances.filter(g => g.status === "Pending").length;

    document.getElementById("progressCount").textContent =
        grievances.filter(g => g.status === "In Progress").length;

    document.getElementById("resolvedCount").textContent =
        grievances.filter(g => g.status === "Resolved").length;
}

function displayGrievances() {

    const table = document.getElementById("grievanceTable");

    const query = searchInput.value.toLowerCase();

    table.innerHTML = "";

    const filtered = grievances.filter(g =>
        g.id.toLowerCase().includes(query) ||
        g.category.toLowerCase().includes(query)
    );

    document.getElementById("emptyMessage").style.display =
        filtered.length === 0 ? "block" : "none";

    filtered.forEach(g => {

        const row = document.createElement("tr");

        const values = [
            g.id,
            g.category,
            g.priority,
            g.status,
            g.date
        ];

        values.forEach((value, index) => {

            const cell = document.createElement("td");

            if (index === 3) {
                const badge = document.createElement("span");
                badge.className = "status";
                badge.textContent = value;
                cell.appendChild(badge);
            } else {
                cell.textContent = value;
            }

            row.appendChild(cell);
        });

        table.appendChild(row);

    });

}

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const grievance = {

        id: "GRV" + Date.now().toString().slice(-6),

        name: document.getElementById("studentName").value,

        email: document.getElementById("studentEmail").value,

        studentId: document.getElementById("studentId").value,

        category: document.getElementById("category").value,

        priority: document.getElementById("priority").value,

        description: document.getElementById("description").value,

        status: "Pending",

        date: new Date().toLocaleDateString()

    };

    grievances.unshift(grievance);

    saveData();

    updateDashboard();

    displayGrievances();

    form.reset();

    showToast("Your grievance was submitted successfully!");

});

searchInput.addEventListener("input", displayGrievances);

document.getElementById("profileBtn").addEventListener("click", () => {
    showToast("Student profile section coming soon!");
});

updateDashboard();

displayGrievances();
