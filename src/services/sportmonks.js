const PROXY = "http://localhost:3001/api";

async function fetchAPI(path) {
    const r = await fetch(`${PROXY}${path}`);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return r.json();
}

export const getTeams = () => fetchAPI("/teams");
export const getVenue = (venueId) => fetchAPI(`/venues/${venueId}`);
export const getCountry = (countryId) => fetchAPI(`/countries/${countryId}`);
export const getLastMatches = (teamId) => fetchAPI(`/teams/${teamId}/last-matches`);
