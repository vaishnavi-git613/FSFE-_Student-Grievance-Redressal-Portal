
// SELECT HTML ELEMENTS
const grievanceForm =
    document.getElementById("grievanceForm");

const formMessage =
    document.getElementById("formMessage");

const trackButton =
    document.getElementById("trackButton");

const trackResult =
    document.getElementById("trackResult");


// LOAD SAVED GRIEVANCES
let grievances =
    JSON.parse(localStorage.getItem("grievances")) || [];


// GENERATE UNIQUE GRIEVANCE ID
const generateID = () => {
    return "GRV" + Date.now().toString().slice(-8);
};


// SAVE GRIEVANCE
grievanceForm.addEventListener("submit", (event) => {

    // PREVENT PAGE RELOADING
    event.preventDefault();

    // GET FORM VALUES
    const name =
        document.getElementById("studentName").value.trim();

    const roll =
        document.getElementById("rollNumber").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const category =
        document.getElementById("category").value;

    const subject =
        document.getElementById("subject").value.trim();

    const description =
        document.getElementById("description").value.trim();


    // GENERATE ID
    const grievanceID = generateID();


    // CREATE GRIEVANCE OBJECT
    const grievance = {
        id: grievanceID,
        name,
        roll,
        email,
        category,
        subject,
        description,
        status: "Submitted",
        date: new Date().toLocaleDateString()
    };


    // ADD TO ARRAY
    grievances.push(grievance);


    // SAVE TO LOCAL STORAGE
    localStorage.setItem(
        "grievances",
        JSON.stringify(grievances)
    );


    // DISPLAY SUCCESS MESSAGE
    formMessage.textContent =
        `Grievance submitted successfully! Your ID is ${grievanceID}`;

    formMessage.style.color = "green";


    // RESET FORM
    grievanceForm.reset();

});


// TRACK GRIEVANCE
trackButton.addEventListener("click", () => {

    const enteredID =
        document.getElementById("trackId")
        .value.trim().toUpperCase();

    if (enteredID === "") {
        trackResult.textContent =
            "Please enter your grievance ID.";

        return;
    }


    // FIND MATCHING GRIEVANCE
    const result = grievances.find(
        item => item.id === enteredID
    );


    // DISPLAY RESULT
    if (result) {

        trackResult.innerHTML = `
            <div class="status">
                <h3>Grievance Found!</h3>
                <p>ID: ${result.id}</p>
                <p>Student: ${result.name}</p>
                <p>Category: ${result.category}</p>
                <p>Subject: ${result.subject}</p>
                <p>Status: ${result.status}</p>
                <p>Date: ${result.date}</p>
            </div>
        `;

    } else {

        trackResult.textContent =
            "No grievance found. Please check your ID.";

    }

});
