
const API_URL = "projects-list.json";
const ACCOUNTS_URL = "accounts-list.json";

// Fetch projects
async function fetchProjects() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Could not load projects.");
    }

    return await response.json();
}

// Fetch organizers
async function fetchOrganizers() {
    const response = await fetch(ACCOUNTS_URL);

    if (!response.ok) {
        throw new Error("Could not load organizers.");
    }

    return await response.json();
}

// Update optional project information
function updateText(container, className, value) {
    const elements = container.querySelectorAll(className);

    elements.forEach(element => {
        if (value != null && value !== "") {
            element.textContent = value;
            element.style.display = "";
        } else {
            element.style.display = "none";
        }
    });
}

// Update project image
function updateImage(image, project) {
    image.alt = project.name;

    image.onerror = function() {
        this.onerror = null;
        this.src = "images/hmmmmmmmmmmmmmmmmmmmm.jpg";
    };

    image.src = project.image || "images/hmmmmmmmmmmmmmmmmmmmm.jpg";
}

// Update organizer information
function updateOrganizer(container, project, organizer) {
    const organizerPicture = container.querySelector(".organizer-picture");
    const organizerName = organizer?.name || project.organizerName || "Organizer";
    const organizerStatus = organizer?.status;
    const organizerPhone = organizer?.phone || project.organizerPhone || "Organizer";
    const organizerEmail = organizer?.email || project.organizerEmail || "Organizer";

    updateText(container, ".organizer-name", organizerName);
    updateText(container, ".organizer-status", organizerStatus);
    updateText(container, ".organizer-phone", organizerPhone);
    updateText(container, ".organizer-email", organizerEmail);

    if (organizer?.image) {
        organizerPicture.src = organizer.image;
        organizerPicture.alt = organizerName;
        organizerPicture.style.display = "";
    } else {
        organizerPicture.style.display = "none";
    }
}

// Set up project buttons
function setupProjectButtons(container, project, organizer) {
    const interestedButton = container.querySelector(
        ".interested-button"
    );

    // Interested button
    interestedButton.addEventListener("click", () => {
        interestedButton.classList.toggle("active");

        const star = interestedButton.querySelector("svg");
        star.classList.toggle("svg-active");
    });
}

// Generate selected project
function renderProject(project, organizers) {
    const section = document.getElementById("project");
    const template = document.getElementById("project-page-template");

    const currentProject = template.content.cloneNode(true);

    // Find the project's organizer
    const organizer = organizers.find(
        account => account.accountId === project.organizerId
    );

    // Project image
    const image = currentProject.querySelector(".project-image");
    updateImage(image, project);

    // Make project name appear in page title    
    updateText(document, "#title", `FHU Servants | ${project.name}`);

    // Project information
    updateText(currentProject, ".project-name", project.name);
    updateText(currentProject, ".project-category", project.category);
    updateText(currentProject, ".project-description", project.description);

    // Project details
    updateText(currentProject, ".project-location", project.location);
    updateText(currentProject, ".project-address", project.address);
    updateText(currentProject, ".project-date", project.date);
    updateText(currentProject, ".project-time", project.time);
    updateText(currentProject, ".project-participants", project.participants);
    updateText(currentProject, ".project-desired-participants", project.desiredParticipants);
    updateText(currentProject, ".project-group", project.group);
    updateText(currentProject, ".project-group-type", project.groupType);
    updateText(currentProject, ".project-majors", project.majors);
    updateText(currentProject, ".project-skills", project.skills);
    updateText(currentProject, ".project-other", project.other);

    // Organizer profile
    updateOrganizer(currentProject, project, organizer);

    // Organizer contact information
    // updateText(currentProject, ".project-organizer-name", organizer?.name);
    // updateText(currentProject, ".project-organizer-phone", organizer?.phone);
    // updateText(currentProject, ".project-organizer-email", organizer?.email);

    section.replaceChildren(currentProject);

    setupProjectButtons(section, project, organizer);
}

// Load selected project
async function loadProject() {
    try {
        const [projects, organizers] = await Promise.all([
            fetchProjects(),
            fetchOrganizers()
        ]);

        // Get project ID from URL
        const params = new URLSearchParams(window.location.search);
        const projectId = params.get("id");

        // Find matching project
        const project = projects.find(
            p => String(p.projectId) === projectId
        );

        if (project) {
            renderProject(project, organizers);
            renderOtherProjects(projects, project.projectId, organizers);
        } else {
            document.getElementById("project").textContent = "Project not found.";
            document.getElementById("other-projects").hidden = true;
        }

    } catch (error) {
        console.error("Error loading project:", error);
    }
}

// Shuffle projects into a random order
function shuffleProjects(projects) {
    const shuffled = [...projects];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

// Display three random projects

function renderOtherProjects(projects, currentProjectId, organizers) {
    const section = document.getElementById("other-projects");
    const grid = document.getElementById("other-projects-grid");
    const template = document.getElementById("other-project-card-template");

    // Check that the required elements exist
    if (!section || !grid || !template) {
        console.error("Other projects elements or template not found.");
        return;
    }

    // Exclude the current project
    const otherProjects = projects.filter(project =>
        String(project.projectId) !== String(currentProjectId)
    );

    // Select three random projects
    const randomProjects = shuffleProjects(otherProjects).slice(0, 3);

    grid.replaceChildren();

    for (const project of randomProjects) {
        const card = template.content.cloneNode(true);

        // Find the project's organizer
        const organizer = organizers.find(
            account => String(account.accountId) === String(project.organizerId)
        );

        // Project link
        const link = card.querySelector(".featured-link");
        link.href = `project.html?id=${project.projectId}`;

        // Project image
        const image = card.querySelector(".featured-image");
        updateImage(image, project);

        // Project name and description
        updateText(card, ".project-name", project.name);
        // updateText(card, ".project-description", project.description);

        // Organizer information
        // updateOrganizer(card, project, organizer);

        // Project details
        updateText(card, ".project-date", project.date);
        updateText(card, ".project-time", project.time);
        updateText(card, ".project-location", project.location);
        updateText(card, ".project-address", project.address);

        // Participant tracker
        // updateText(card, ".project-participants", project.participants);
        // updateText(card, ".project-desired-participants", project.desiredParticipants);

        grid.appendChild(card);
    }

    section.hidden = randomProjects.length === 0;
}

// Load project page
document.addEventListener("DOMContentLoaded", () => {
    loadProject();
});