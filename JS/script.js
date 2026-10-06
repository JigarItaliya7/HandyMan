// ==========================================
// GET ELEMENTS
// ==========================================

let title = document.getElementById("page-title");

let jobForm = document.getElementById("job-form");

let service = document.getElementById("service");

let jobTitle = document.getElementById("job-title");

let description = document.getElementById("job-description");

let zipCode = document.getElementById("zip-code");

let preferredDate = document.getElementById("preferred-date");

let result = document.getElementById("result");

let characterCount = document.getElementById("character-count");


// ==========================================
// VALIDATION FUNCTIONS
// ==========================================

function showError(field, message) {

    field.classList.remove("valid");

    field.classList.add("error");

    result.textContent = message;
}


function showValid(field) {

    field.classList.remove("error");

    field.classList.add("valid");
}


function isValidZip(zip) {

    return zip.trim().length === 5 &&
           !isNaN(zip.trim());
}


function isValidLength(
    text,
    minimumLength,
    maximumLength
) {

    return text.trim().length >= minimumLength &&
           text.trim().length <= maximumLength;
}


// ==========================================
// TODAY'S DATE
// ==========================================

let today = new Date();

today.setHours(0, 0, 0, 0);


// ==========================================
// CHARACTER COUNTER
// ==========================================

if (description && characterCount) {

    description.addEventListener(
        "input",
        function () {

            characterCount.textContent =
                description.value.length +
                " / 200 characters";

        }
    );

}


// ==========================================
// LIVE SERVICE VALIDATION
// ==========================================

if (service) {

    service.addEventListener(
        "change",
        function () {

            if (service.value === "") {

                showError(
                    service,
                    "Please select a service."
                );

            } else {

                showValid(service);

            }

        }
    );

}


// ==========================================
// LIVE JOB TITLE VALIDATION
// ==========================================

if (jobTitle) {

    jobTitle.addEventListener(
        "input",
        function () {

            if (
                !isValidLength(
                    jobTitle.value,
                    3,
                    50
                )
            ) {

                showError(
                    jobTitle,
                    "Job title must be between 3 and 50 characters long."
                );

            } else {

                showValid(jobTitle);

            }

        }
    );

}


// ==========================================
// LIVE DESCRIPTION VALIDATION
// ==========================================

if (description) {

    description.addEventListener(
        "input",
        function () {

            if (
                !isValidLength(
                    description.value,
                    10,
                    200
                )
            ) {

                showError(
                    description,
                    "Description must be between 10 and 200 characters long."
                );

            } else {

                showValid(description);

            }

        }
    );

}


// ==========================================
// LIVE ZIP VALIDATION
// ==========================================

if (zipCode) {

    zipCode.addEventListener(
        "input",
        function () {

            if (
                zipCode.value.trim() !== "" &&
                !isValidZip(zipCode.value)
            ) {

                showError(
                    zipCode,
                    "ZIP code must be a 5-digit number."
                );

            } else if (
                isValidZip(zipCode.value)
            ) {

                showValid(zipCode);

            }

        }
    );

}


// ==========================================
// LIVE DATE VALIDATION
// ==========================================

if (preferredDate) {

    preferredDate.addEventListener(
        "input",
        function () {

            if (preferredDate.value === "") {

                showError(
                    preferredDate,
                    "Please select a preferred date."
                );

                return;
            }


            let selectedDate =
                new Date(preferredDate.value);


            if (selectedDate < today) {

                showError(
                    preferredDate,
                    "Please select a future date."
                );

            } else {

                showValid(preferredDate);

            }

        }
    );

}


// ==========================================
// POST JOB
// ==========================================

if (jobForm) {

    jobForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            let formIsValid = true;


            // SERVICE

            if (service.value === "") {

                showError(
                    service,
                    "Please select a service."
                );

                formIsValid = false;

            } else {

                showValid(service);

            }


            // JOB TITLE

            if (
                !isValidLength(
                    jobTitle.value,
                    3,
                    50
                )
            ) {

                showError(
                    jobTitle,
                    "Job title must be between 3 and 50 characters long."
                );

                formIsValid = false;

            } else {

                showValid(jobTitle);

            }


            // DESCRIPTION

            if (
                !isValidLength(
                    description.value,
                    10,
                    200
                )
            ) {

                showError(
                    description,
                    "Description must be between 10 and 200 characters long."
                );

                formIsValid = false;

            } else {

                showValid(description);

            }


            // ZIP

            if (!isValidZip(zipCode.value)) {

                showError(
                    zipCode,
                    "ZIP code must be a 5-digit number."
                );

                formIsValid = false;

            } else {

                showValid(zipCode);

            }


            // DATE

            if (preferredDate.value === "") {

                showError(
                    preferredDate,
                    "Please select a preferred date."
                );

                formIsValid = false;

            } else {

                let selectedDate =
                    new Date(preferredDate.value);


                if (selectedDate < today) {

                    showError(
                        preferredDate,
                        "Please select a future date."
                    );

                    formIsValid = false;

                } else {

                    showValid(preferredDate);

                }

            }


            // STOP IF INVALID

            if (!formIsValid) {

                return;

            }


            // ==================================
            // CREATE JOB OBJECT
            // ==================================

            let job = {

                id: Date.now(),

                service: service.value,

                title: jobTitle.value.trim(),

                description: description.value.trim(),

                zipCode: zipCode.value.trim(),

                preferredDate: preferredDate.value

            };


            // ==================================
            // GET EXISTING JOBS
            // ==================================

            let jobs =
                JSON.parse(
                    localStorage.getItem("jobs")
                ) || [];


            // ==================================
            // ADD NEW JOB
            // ==================================

            jobs.push(job);


            // ==================================
            // SAVE JOBS
            // ==================================

            localStorage.setItem(
                "jobs",
                JSON.stringify(jobs)
            );


            // ==================================
            // SUCCESS MESSAGE
            // ==================================

            result.innerHTML =
                '<div class="success-message">' +
                "<h2>Job Posted Successfully!</h2>" +
                "<p><strong>Service:</strong> " +
                service.value +
                "</p>" +
                "<p><strong>Job Title:</strong> " +
                jobTitle.value +
                "</p>" +
                "<p>Your job has been saved.</p>" +
                "</div>";


            // ==================================
            // RESET FORM
            // ==================================

            jobForm.reset();


            // ==================================
            // RESET CLASSES
            // ==================================

            let fields =
                document.querySelectorAll(
                    ".form-field"
                );


            fields.forEach(
                function (field) {

                    field.classList.remove(
                        "valid"
                    );

                    field.classList.remove(
                        "error"
                    );

                }
            );


            // RESET CHARACTER COUNTER

            if (characterCount) {

                characterCount.textContent =
                    "0 / 200 characters";

            }

        }
    );

}


// ==========================================
// LISTING PAGE
// ==========================================

let jobList =
    document.getElementById("job-list");

let searchInput =
    document.getElementById("search-input");

let serviceFilter =
    document.getElementById("service-filter");

let zipFilter =
    document.getElementById("zip-filter");

let clearFilters =
    document.getElementById("clear-filters");

let noJobs =
    document.getElementById("no-jobs");


// ==========================================
// GET JOBS FROM LOCAL STORAGE
// ==========================================

function getJobs() {

    return JSON.parse(
        localStorage.getItem("jobs")
    ) || [];

}


// ==========================================
// DISPLAY JOBS
// ==========================================

function displayJobs(jobs) {

    if (!jobList) {

        return;

    }


    jobList.innerHTML = "";


    if (jobs.length === 0) {

        noJobs.style.display = "block";

        return;

    }


    noJobs.style.display = "none";


    jobs.forEach(
        function (job) {

            let card =
                document.createElement("div");

            card.classList.add("job-card");


            let heading =
                document.createElement("h2");

            heading.textContent =
                job.title;


            let serviceText =
                document.createElement("p");

            serviceText.innerHTML =
                "<strong>Service:</strong> " +
                job.service;


            let descriptionText =
                document.createElement("p");

            descriptionText.innerHTML =
                "<strong>Description:</strong> " +
                job.description;


            let zipText =
                document.createElement("p");

            zipText.innerHTML =
                "<strong>ZIP Code:</strong> " +
                job.zipCode;


            let dateText =
                document.createElement("p");

            dateText.innerHTML =
                "<strong>Preferred Date:</strong> " +
                job.preferredDate;


            let deleteButton =
                document.createElement("button");

            deleteButton.textContent =
                "Delete Job";


            deleteButton.addEventListener(
                "click",
                function () {

                    deleteJob(job.id);

                }
            );


            card.appendChild(heading);

            card.appendChild(serviceText);

            card.appendChild(descriptionText);

            card.appendChild(zipText);

            card.appendChild(dateText);

            card.appendChild(deleteButton);


            jobList.appendChild(card);

        }
    );

}


// ==========================================
// DELETE JOB
// ==========================================

function deleteJob(id) {

    let jobs = getJobs();


    let updatedJobs =
        jobs.filter(
            function (job) {

                return job.id !== id;

            }
        );


    localStorage.setItem(
        "jobs",
        JSON.stringify(updatedJobs)
    );


    displayJobs(updatedJobs);

}


// ==========================================
// FILTER JOBS
// ==========================================

function filterJobs() {

    let jobs = getJobs();


    let searchText =
        searchInput.value
        .trim()
        .toLowerCase();


    let selectedService =
        serviceFilter.value;


    let zipText =
        zipFilter.value.trim();


    let filteredJobs =
        jobs.filter(
            function (job) {

                let matchesSearch =
                    job.title
                    .toLowerCase()
                    .includes(searchText);


                let matchesService =
                    selectedService === "" ||
                    job.service === selectedService;


                let matchesZip =
                    zipText === "" ||
                    job.zipCode.includes(zipText);


                return (
                    matchesSearch &&
                    matchesService &&
                    matchesZip
                );

            }
        );


    displayJobs(filteredJobs);

}


// ==========================================
// SEARCH EVENT
// ==========================================

if (searchInput) {

    searchInput.addEventListener(
        "input",
        filterJobs
    );

}


// ==========================================
// SERVICE FILTER
// ==========================================

if (serviceFilter) {

    serviceFilter.addEventListener(
        "change",
        filterJobs
    );

}


// ==========================================
// ZIP FILTER
// ==========================================

if (zipFilter) {

    zipFilter.addEventListener(
        "input",
        filterJobs
    );

}


// ==========================================
// CLEAR FILTERS
// ==========================================

if (clearFilters) {

    clearFilters.addEventListener(
        "click",
        function () {

            searchInput.value = "";

            serviceFilter.value = "";

            zipFilter.value = "";


            displayJobs(
                getJobs()
            );

        }
    );

}


// ==========================================
// LOAD JOBS WHEN PAGE OPENS
// ==========================================

if (jobList) {

    displayJobs(
        getJobs()
    );

}