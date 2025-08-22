import { baseUrl, eventsQuantity } from '../variables.js';

async function getEvents(userName) {
    const response = await fetch(`${baseUrl}/${userName}/events?per_page=${eventsQuantity}`);
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }
    return await response.json()
}

export { getEvents }