console.log("Script started");

function start() {
    console.log("click");

    // Create a heading
    let heading = document.createElement("h1");

    // Set text and styles
    heading.innerText = "Attendance";
    heading.style.color = "blue";
    heading.style.textDecoration = "underline";

    // Add the heading to the page
    document.body.appendChild(heading);

    let userName = prompt("Enter your name")
    console.log = userName
    
}