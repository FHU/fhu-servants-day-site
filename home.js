const API_URL = "projects-list.json";
const ACCOUNTS_URL = "accounts-list.json";

// Fetch projects
async function fetchFeaturedProjects() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Could not load projects.");
    }

    return await response.json();
}

// Fetch accounts
async function fetchAccounts() {
    const response = await fetch(ACCOUNTS_URL);

    if (!response.ok) {
        throw new Error("Could not load accounts.");
    }

    return await response.json();
}

// Render featured projects
function renderFeaturedProjects(projects, accounts) {
    const grid = document.getElementById("featured-grid");
    const template = document.getElementById("featured-card-template");

    grid.replaceChildren();

    // Display up to three projects marked as featured
    const featuredProjects = projects
        .filter(project => project.featured === true)
        .slice(0, 3);

    featuredProjects.forEach(project => {
        const card = template.content.cloneNode(true);

        // Find the project's organizer
        // const organizer = accounts.find(
        //     account => account.accountId === project.organizerId
        // );

        // Organizer information
        // const organizerPicture = card.querySelector(".organizer-picture");
        // const organizerName = card.querySelector(".organizer-name");
        // const organizerStatus = card.querySelector(".organizer-status");

        // if (organizer) {
        //     organizerName.textContent = organizer.name;
        //     organizerStatus.textContent = organizer.status || "";

        //     if (organizer.image) {
        //         organizerPicture.src = organizer.image;
        //         organizerPicture.alt = organizer.name;
        //     } else {
        //         organizerPicture.style.display = "none";
        //     }
        // } else {
        //     organizerPicture.style.display = "none";
        //     organizerName.textContent = project.organizerName || "Organizer";
        //     organizerStatus.style.display = "none";
        // }

        // Project link
        const link = card.querySelector(".featured-link");
        link.href = `project.html?id=${project.projectId}`;

        // Project image
        const image = card.querySelector(".featured-image");

        image.alt = project.name;

        image.onerror = function() {
            this.onerror = null;
            this.src = "images/hmmmmmmmmmmmmmmmmmmmm.jpg";
        };

        image.src = project.image || "images/hmmmmmmmmmmmmmmmmmmmm.jpg";

        // Helper for optional project information        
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

        updateText(".project-name", "name");
        updateText(".project-location", "location");
        updateText(".project-address", "address");
        updateText(".project-date", "date");
        updateText(".project-time", "time");
        // updateText(".project-desired-participants", "desiredParticipants");
        // updateText(".project-participants", "participants");
        updateText(".project-description", "description");

        grid.appendChild(card);
    });
}

// Load featured projects and accounts
async function loadFeaturedProjects() {
    try {
        const [projects, accounts] = await Promise.all([
            fetchFeaturedProjects(),
            fetchAccounts()
        ]);

        renderFeaturedProjects(projects, accounts);

    } catch (error) {
        console.error("Error loading featured projects:", error);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    loadFeaturedProjects();
});