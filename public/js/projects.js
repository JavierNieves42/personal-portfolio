'use strict';
async function loadProjects() {
    const status = document.querySelector('#project-status');
    const list = document.querySelector('#project-list');
    try {
        const response = await fetch('/api/projects');
        if (!response.ok) throw new Error('Request failed');
        const projects = await response.json();
        for (const project of projects) {
            const card = document.createElement('article');
            const title = document.createElement('h3');
            const description = document.createElement('p');
            const technology = document.createElement('p');
            title.textContent = project.title;
            description.textContent = project.description;
            technology.textContent = 'Technologies: ' + project.technology;
            card.append(title, description, technology);
            list.append(card);
        }
        status.textContent = `${projects.length} projects loaded from SQLite.`;
    } catch (error) {
        status.textContent = 'Projects could not be loaded. Please try again later.';
    }
}
loadProjects();
