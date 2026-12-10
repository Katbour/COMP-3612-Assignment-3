/*
File: artists.js

Fetches the data from artists.json and handles its possible routes.
It filters the data and returns the appropriate results as JSON data

*/

const artists = require("../data/artists.json");

const jsonMessage = (msg) => {
    return { message : msg };
}; 

// Returns JSON for all artists.
const handleAllArtists = app => {
    app.get('/api/artists', (req,resp) => {
        resp.json(artists);
    });
};

// Returns JSON for all artists from the specified country. 
const handleArtistsByCountry = app => {
    app.get('/api/artists/:value', (req,resp) => {
        const matches = artists.filter(artist => (artist.Nationality).toLowerCase() == (req.params.value).toLowerCase());
        
        if (matches.length == 0) {
            resp.json(jsonMessage(`Could not find any artist from ${req.params.value}.`));
            return;
        }

        resp.json(matches);
    });    
};

module.exports = {
    handleAllArtists,
    handleArtistsByCountry
}; 