const API_URL = "projects-list.json";

async function fetchOrganizers() {
    const response = await fetch("accounts-list.json");

    if (!response.ok) {
        throw new Error("Could not load organizers.");
    }

    return await response.json();
}

async function fetchProjects() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Could not load projects.");
    }

    return await response.json();
}

// create project listings
function renderProjects(projects, organizers) {
    const grid = document.getElementById("card-grid")
    const template = document.getElementById("project-card-template")
    
    grid.replaceChildren();
    
    for(const project of projects) {
        const card = template.content.cloneNode(true)

        const organizer = organizers.find(
            account => account.accountId === project.organizerId
        );

        const organizerPicture = card.querySelector(".organizer-picture");
        const organizerName = card.querySelector(".organizer-name");
        const organizerStatus = card.querySelector(".organizer-status");

        if (organizer) {
            organizerName.textContent = organizer.name;
            organizerStatus.textContent = organizer.status || "";

            if (organizer.image) {
                organizerPicture.src = organizer.image;
                organizerPicture.alt = organizer.name;
            } else {
                organizerPicture.style.display = "none";
            }
        } else {
            organizerPicture.style.display = "none";
            organizerName.textContent = project.organizerName || "Organizer";
            organizerStatus.style.display = "none";
        }
        
        function updateText(className, property) {
            const element = card.querySelector(className);
            if (!element) return;

            const value = project[property];

            if (value != null && value !== "") {
                element.textContent = value;
            } else {
                element.style.display = "none";
            }
        }

        // const image = card.querySelector(".project-image")
        // image.src = project.image
        // image.alt = project.name

        const image = card.querySelector(".project-image");
        image.alt = project.name;

        if (project.image !== "" && project.image != null) {
            image.src = project.image;
        } else {
            image.src = "images/hmmmmmmmmmmmmmmmmmmmm.jpg";
        }

        updateText(".project-name", "name");
        // updateText(".project-category", "category");
        // updateText(".project-organizer-name", "organizerName");
        // updateText(".project-organizer-phone", "organizerPhone");
        // updateText(".project-organizer-email", "organizerEmail");
        updateText(".project-location", "location");
        updateText(".project-address", "address");
        updateText(".project-date", "date");
        updateText(".project-time", "time");
        // updateText(".project-end-time", "endTime");
        updateText(".project-desired-participants", "desiredParticipants");
        updateText(".project-participants", "participants");
        // updateText(".project-group", "group");
        // updateText(".project-group-type", "groupType");
        updateText(".project-majors", "majors");
        // updateText(".project-skills", "skills");
        updateText(".project-description", "description");
        
        const link = card.querySelector(".project-link");
        link.href = `project.html?id=${project.projectId}`;

        grid.appendChild(card)
    }
}

async function loadProjects() {
    try {
        const [projects, organizers] = await Promise.all([
            fetchProjects(),
            fetchOrganizers()
        ]);

        renderProjects(projects, organizers);
    } catch (error) {
        console.error("Error loading projects:", error);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    loadProjects();
});