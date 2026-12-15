// step 1: grab the things you want to interact with
// constants
// const toast = document.getElementById("toast");
const form = document.getElementById("form");

// inputs
const projectName = document.getElementById("project-name");
const projectCategory = document.getElementById("project-category");
const projectLocation = document.getElementById("project-location");
const projectAddress = document.getElementById("project-address");
const projectDate = document.getElementById("project-date");
const projectTime = document.getElementById("project-time");
const projectParticipants = document.getElementById("project-participants");
const projectGroupName = document.getElementById("project-group-name");
const projectDescription = document.getElementById("project-description");

// error messages
const projectNameError = document.getElementById("project-name-error");
const projectCategoryError = document.getElementById("project-category-error");
const projectLocationError = document.getElementById("project-location-error");
const projectAddressError = document.getElementById("project-address-error");
const projectDateError = document.getElementById("project-date-error");
const projectTimeError = document.getElementById("project-time-error");
const projectGroupNameError = document.getElementById("project-group-name-error");
const departmentsError = document.getElementById("project-departments-error");
const projectDescriptionError = document.getElementById("project-description-error");

// function to display error message if input is invalid
function showError(errorMessage, input) {
    if (input.checkValidity()) {
        errorMessage.classList.add("hidden");
        input.classList.remove("invalid");
    } else {
        errorMessage.classList.remove("hidden");
        input.classList.add("invalid");
    }
}

// variables
// let hideTimer;

// create function to show toast for default of 4000 seconds
// function showToast(duration = 4000) {
//   toast.showPopover();
//   restartTimer(duration);

  // set timer
  // setTimeout( () => {
  //     toast.hidePopover();
  // }, duration)
// }

// timer function for popover toast with default of 4000 seconds
// function restartTimer(duration = 4000) {
//   clearTimeout(hideTimer);
//   hideTimer = setTimeout(() => {
//     toast.hidePopover();
//   }, duration);
// }

// pause/restart timer when pointer enters/leaves
// toast.addEventListener("pointerenter", () => clearTimeout(hideTimer));
// toast.addEventListener("pointerleave", () => restartTimer());

function checkdepartments() {
    const departmentsChecked = document.querySelectorAll(
        'input[name="departmentsGroup"]:checked'
    ).length > 0;

    departmentsError.classList.toggle("hidden", departmentsChecked);

    return departmentsChecked;
}

// step 2: connect to the event that you want to listen for
form.addEventListener("submit", (e) => {
    // step 3: do the things that you want to do
    // don't actually submit the form
    e.preventDefault();

    showError(projectNameError, projectName);
    showError(projectCategoryError, projectCategory);
    showError(projectLocationError, projectLocation);
    showError(projectAddressError, projectAddress);
    showError(projectDateError, projectDate);
    showError(projectTimeError, projectTime);
    showError(projectGroupNameError, projectGroupName);
    showError(projectDescriptionError, projectDescription);

    const departmentsChecked = checkdepartments();

    // trigger browser validations (bubbles)
    if (!form.reportValidity() || !departmentsChecked) {
        return;
    }

    //   showToast();
});

// Hide errors as the user corrects their answers
projectName.addEventListener("input", () => showError(projectNameError, projectName));
projectCategory.addEventListener("change", () => showError(projectCategoryError, projectCategory));
projectLocation.addEventListener("input", () => showError(projectLocationError, projectLocation));
projectAddress.addEventListener("input", () => showError(projectAddressError, projectAddress));
projectDate.addEventListener("change", () => showError(projectDateError, projectDate));
projectTime.addEventListener("change", () => showError(projectTimeError, projectTime));
projectGroupName.addEventListener("input", () => showError(projectGroupNameError, projectGroupName));
projectDescription.addEventListener("input", () => showError(projectDescriptionError, projectDescription));

// Update the department error when a checkbox changes
document.querySelectorAll('input[name="departmentsGroup"]').forEach((checkbox) => {
    checkbox.addEventListener("change", checkdepartments);
});


// Department Select
const anyCheckbox = document.getElementById("any");

const departmentCheckboxes = document.querySelectorAll(
    '.departments input[name="departmentsGroup"]'
);

// If Any is selected, uncheck all departments
anyCheckbox.addEventListener("change", () => {
    if (anyCheckbox.checked) {
        departmentCheckboxes.forEach(checkbox => {
            checkbox.checked = false;
        });
    }
});

// If a department is selected, uncheck Any
departmentCheckboxes.forEach(checkbox => {
    checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
            anyCheckbox.checked = false;
        }
    });
});