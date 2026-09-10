let title = document.getElementById("page-title");
let description = document.getElementById("job-description");
let zipCode = document.getElementById("zip-code");
let button = document.querySelector("button");
let jobTitle = document.getElementById("job-title");
let service = document.getElementById("service");
let preferredDate = document.getElementById("preferred-date");
let result = document.getElementById("result");

title.textContent = "Find a Handyman";

function showError() {

}

button.addEventListener("click", function(event) {
    event.preventDefault();
    let today = new Date();
    today.setHours(0, 0, 0, 0);
    console.log("Job Title:", jobTitle.value);
    console.log("Job Description:", description.value);
    console.log("Zip Code:", zipCode.value);
    console.log("Service:", service.value);
    console.log("Preferred Date:", preferredDate.value);

    if (service.value === "") {
        service.classList.add("error");
        result.textContent = "Please select a service.";
        return;
    } else {
        service.classList.remove("error");
        service.classList.add("valid");
        console.log("Service is valid.");
    }

    if (jobTitle.value === "") {
        jobTitle.classList.add("error");
        result.textContent = "Please enter a job title.";
        return;
    } else {
        jobTitle.classList.remove("error");
        jobTitle.classList.add("valid");
        console.log("Job Title is valid.");
    }

    if (description.value === "") {
        description.classList.add("error");
        result.textContent = "Please enter a job description.";
        return;
    } else {
        description.classList.remove("error");
        description.classList.add("valid");
        console.log("Job Description is valid.");
    }

    if (zipCode.value.trim().length !== 5 || isNaN(zipCode.value.trim())) {
        zipCode.classList.add("error");
        result.textContent = "ZIP Code must be 5 digits.";
        return;
    } else {
        zipCode.classList.remove("error");
        zipCode.classList.add("valid");
        console.log("Zip Code is valid.");
    }


    if (preferredDate.value === "") {
        preferredDate.classList.add("error");
        result.textContent = "Please select a preferred date.";
        return;
    } else {
        preferredDate.classList.remove("error");
        preferredDate.classList.add("valid");
        console.log("Preferred Date is valid.");
    }
    let selectedDate = new Date(preferredDate.value);
    if (selectedDate < today) {
        preferredDate.classList.remove("valid");
        preferredDate.classList.add("error");
        result.textContent = "Please select a future date.";
        return;
    }   
    

    console.log("Post Job button clicked!");
    result.innerHTML =
    "<h2>Job Posted!</h2>" +
    "<p>Service: " + service.value + "</p>" +
    "<p>Job Title: " + jobTitle.value + "</p>" +
    "<p>Description: " + description.value + "</p>" +
    "<p>ZIP Code: " + zipCode.value + "</p>" +
    "<p>Preferred Date: " + preferredDate.value + "</p>";
    console.log("Service is valid:", service.classList.contains("valid"));
    console.log("Job Title is valid:", jobTitle.classList.contains("valid"));
    console.log("Job Description is valid:", description.classList.contains("valid"));
    console.log("Zip Code is valid:", zipCode.classList.contains("valid"));
    console.log("Preferred Date is valid:", preferredDate.classList.contains("valid"));
});

