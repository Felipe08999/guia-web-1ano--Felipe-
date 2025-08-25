// main.js

// Function to handle a button click event
function handleButtonClick() {
    alert("Button clicked!");
}

// Function to fetch data from an API
async function fetchData(url) {
    try {
        const response = await fetch(url);
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error("Error fetching data:", error);
    }
}

// Add event listener to a button
document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("myButton");
    if (button) {
        button.addEventListener("click", handleButtonClick);
    }
});