let title = document.getElementById("page-title");
let description = document.getElementById("job-description");
let zipCode = document.getElementById("zip-code");
let button = document.querySelector("button");
let jobTitle = document.getElementById("job-title");
let service = document.getElementById("service");
let preferredDate = document.getElementById("preferred-date");
let result = document.getElementById("result");

title.textContent = "Find a Handyman";

function showError(field,message) {
    field.classList.remove("valid");
    field.classList.add("error");
    result.textContent = message;
}

function showValid(field) {
    field.classList.remove("error");
    field.classList.add("valid");
}

function isValidZip(zip) {
     return zip.trim().length === 5 && !isNaN(zip.trim());
}

function isValidLength(text, minimumLength, maximumLength) {
    return text.trim().length >= minimumLength && text.trim().length <= maximumLength;
}

let today = new Date();
today.setHours(0, 0, 0, 0);

service.addEventListener("change", function() {
    if (service.value === "") {
        showError(service, "Please select a service.");
    } else {
        showValid(service);
    }
});

jobTitle.addEventListener("input", function() {
    if (!isValidLength(jobTitle.value, 3, 50)) {
        showError(jobTitle, "Job title must be between 3 and 50 characters long.");
    } else {
        showValid(jobTitle);
        console.log("Job Title is valid.");
    }
});

description.addEventListener("input", function() {
    if (!isValidLength(description.value, 10, 200)) {
        showError(description, "Description must be between 10 and 200 characters long.");
    } else {
        showValid(description);
        console.log("Description is valid.");
    }
});

zipCode.addEventListener("input", function() {
    if (!isValidZip(zipCode.value) && zipCode.value.trim() !== "") {
        showError(zipCode, "ZIP code must be a 5-digit number.");   
    } else if (isValidZip(zipCode.value)) {
        showValid(zipCode);
        console.log("ZIP Code is valid.");
    }   
});

preferredDate.addEventListener("input", function() {
    if (preferredDate.value === "") {
        showError(preferredDate, "Please select a preferred date.");
    }
    else {
        let selectedDate = new Date(preferredDate.value);
        if (selectedDate < today) {
            showError(preferredDate, "Please select a future date.");
            return;
        }
        else {
            showValid(preferredDate);
            console.log("Preferred Date is valid.");
        }
    }
});


button.addEventListener("click", function(event) {
    event.preventDefault();
    let formIsValid = true;
    console.log("Job Title:", jobTitle.value);
    console.log("Job Description:", description.value);
    console.log("Zip Code:", zipCode.value);
    console.log("Service:", service.value);
    console.log("Preferred Date:", preferredDate.value);

    if (service.value === "") {
        showError(service, "Please select a service.");
        formIsValid = false;
    } else {
        showValid(service);
    }

    if (!isValidLength(jobTitle.value, 3, 50)) {
        showError(jobTitle, "Job title must be between 3 and 50 characters long.");
        formIsValid = false;
    } else {
        showValid(jobTitle);
        console.log("Job Title is valid.");
    }

    if (!isValidLength(description.value, 10, 200)) {
        showError(description, "Description must be between 10 and 200 characters long.");
        formIsValid = false;
    } else {
        showValid(description);
        console.log("Description is valid.");
    }

    if (!isValidZip(zipCode.value)) {
        showError(zipCode, "ZIP code must be a 5-digit number.");
        formIsValid = false;
    } else {
        showValid(zipCode);
        console.log("ZIP Code is valid.");
    }

    if (preferredDate.value === "") {
        showError(preferredDate, "Please select a preferred date.");
        formIsValid = false;
    } else {
        let selectedDate = new Date(preferredDate.value);

        if (selectedDate < today) {
            showError(preferredDate, "Please select a future date.");
            formIsValid = false;
        } else {
            showValid(preferredDate);
            console.log("Preferred Date is valid.");
        }
    }

    if (!formIsValid) {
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
});

