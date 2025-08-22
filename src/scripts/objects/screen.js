const screen = {
    userProfile: document.querySelector('.profile-data'),

    renderUser(user) {
        this.userProfile.innerHTML = `<div class="info">
                                            <img src="${user.avatarUrl}">
                                            <div class="data">
                                                <h1>${user.name ?? "Nome não informado 😓"}</h1>
                                                <p>${user.bio ?? "Bio não informada 😓"}</p> <br>
                                                <p>Seguidores: ${user.followers}</p>
                                                <p>Seguindo: ${user.following}</p>                                        
                                            </div>
                                        </div>`;

        if (user.repositories.length > 0) {
            let repositoriesItems = '';
            user.repositories.forEach(repo => {
                repositoriesItems += `
                    <li>
                        <a href="${repo.html_url}" target="_blank">${repo.name}</a>
                        <div class="repository-badges">
                            <span class="badge">⭐ ${repo.stargazers_count}</span>
                            <span class="badge">🍴 ${repo.forks_count}</span>
                            <span class="badge">👀 ${repo.watchers_count}</span>
                            <span class="badge">📝 ${repo.language ?? 'N/A'}</span>
                        </div>
                    </li>`;
            });

            this.userProfile.innerHTML += `<div class="repositories section">
                                                <h2>Repositórios</h2>
                                                <ul>${repositoriesItems}</ul>
                                            </div>`;
        }
    },

    renderEvents(events) {
        let eventsItems = '';
        const filterEvents = events.filter(event => event.type === 'PushEvent' || event.type === 'CreateEvent');
        filterEvents.forEach(event => {
            if (event.type === 'PushEvent') {
                if (event.payload && event.payload.commits && event.payload.commits.length > 0) {
                    event.payload.commits.forEach(commit => {
                        eventsItems += `<li class="event"><strong>${event.repo.name}</strong> - ${commit.message}</li>`;
                    });
                } else {
                    eventsItems += `<li class="event"><strong>${event.repo.name}</strong> - (Sem mensagem de commit)</li>`;
                }
            } else if (event.type === 'CreateEvent') {
                eventsItems += `<li class="event"><strong>${event.repo.name}</strong>: Sem mensagem de commit</li>`;
            }
        });

        if (eventsItems.length > 0) {
            this.userProfile.innerHTML += `<div class="events section">
                                                <h2>Eventos</h2> <br>
                                                <ul>${eventsItems}</ul>
                                            </div>`;
        } else {
            this.userProfile.innerHTML += `<div class="events section">
                                                <h2>Eventos</h2>
                                                <p>Nenhum evento encontrado 😓</p>
                                            </div>`;
        }
    },

    renderNotFound() {
        this.userProfile.innerHTML = "<h3>Usuário não encontrado 😓</h3>"
    }
}

export { screen }