
// Get the form
let form = document.getElementById("studentForm");

// Get the table
let studentlist = document.getElementById("studentlist");

// Get the search box
let search = document.getElementById("search");

// Store total students
let total = 0;


// Add Student Function
form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Get input values
    let name = document.getElementById("name").value.trim();
    let rollno = document.getElementById("rollno").value.trim();
    let mobile = document.getElementById("mobile").value.trim();

    // Check duplicate roll number
    let rows = studentlist.getElementsByTagName("tr");

    for (let i = 0; i < rows.length; i++) {

        if (rows[i].cells[0].textContent === rollno) {
            alert("Roll number already exists!");
            return;
        }
    }

    // Create new row
    let newRow = studentlist.insertRow();

    // Add student information
    newRow.insertCell(0).textContent = rollno;
    newRow.insertCell(1).textContent = name;
    newRow.insertCell(2).textContent = mobile;

    // Create delete button
    let actionCell = newRow.insertCell(3);

    let deleteButton = document.createElement("button");

    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";

    deleteButton.onclick = function() {
        newRow.remove();
        updateCount();
    };

    actionCell.appendChild(deleteButton);

    // Clear input boxes
    form.reset();

    // Update statistics
    document.getElementById("latestActivity").textContent = name;

    updateCount();

});


// Update Student Count
function updateCount() {

    total = studentlist.rows.length;

    document.getElementById("totalStudents").textContent = total;

    // Show empty message
    if (total === 0) {
        document.getElementById("emptyMessage").style.display = "block";
        document.getElementById("latestActivity").textContent = "--";
    }
    else {
        document.getElementById("emptyMessage").style.display = "none";
    }
}


// Search Student
search.addEventListener("keyup", function() {

    let value = search.value.toLowerCase();

    let rows = studentlist.getElementsByTagName("tr");

    for (let i = 0; i < rows.length; i++) {

        let rowText = rows[i].textContent.toLowerCase();

        if (rowText.includes(value)) {
            rows[i].style.display = "";
        }
        else {
            rows[i].style.display = "none";
        }
    }

});


// Initial count
updateCount();
