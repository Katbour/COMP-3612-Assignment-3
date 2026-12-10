/*
File: galleries.js

Fetches the data from galleries.json and handles its possible routes. 
It filters the data and returns the appropriate results as JSON data
*/
const galleries = require("../data/galleries.json");

const jsonMessage = (msg) => {
    return { message : msg };
}; 

// Returns JSON for all galleries
const handleAllGalleries = app => {
    app.get('/api/galleries', (req,resp) => {
        resp.json(galleries);
    });
};

// Returns JSON for all galleries from the specified country.
const handleGalleriesByCountry = app => {
    app.get('/api/galleries/:value', (req,resp) => {
        const matches = galleries.filter(gallery => (gallery.GalleryCountry).toLowerCase() == (req.params.value).toLowerCase());
        
        if (matches.length == 0) {
            resp.json(jsonMessage(`Could not find any gallery from ${req.params.value}.`));
            return;
        }

        resp.json(matches);
    });    
};

module.exports = {
    handleAllGalleries,
    handleGalleriesByCountry
};