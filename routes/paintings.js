/*
File: paintings.js

Fetches the data from paintings-nested.json and handles its possible routes. 
It filters the data and returns the appropriate results as JSON data
*/

const paintings = require("../data/paintings-nested.json");

const jsonMessage = (msg) => {
    return { message : msg };
}; 

// Returns JSON for all paintings.
const handleAllPaintings = app => {
    app.get('/api/paintings', (req,resp) => {
        resp.json(paintings);
    });
};

// Returns JSON for the single painting whose id matches the provided id.
const handlePaintingsById = app => {
    app.get('/api/painting/:id', (req,resp) => {
        const match = paintings.find(painting => painting.paintingID == Number(req.params.id));

        if (!match) {
            resp.json(jsonMessage(`Could not find any painting with id ${req.params.id}.`));
            return;
        }

        resp.json(matches);
    });
};

// Returns JSON for the paintings whose gallery id matches the provided gallery id.
const handlePaintingsByGalleryId = app => {
    app.get('/api/painting/gallery/:id', (req,resp) => {
        const matches = paintings.filter(painting => painting.gallery.galleryID == Number(req.params.id));

        if (matches.length == 0) {
            resp.json(jsonMessage(`Could not find any paintings with gallery id ${req.params.id}.`));
            return;
        }

        resp.json(matches);
    });
};

// Returns JSON for the paintings whose artist id matches the provided artist id.
const handlePaintingsByArtistId = app => {
    app.get('/api/painting/artist/:id', (req,resp) => {
        const matches = paintings.filter(painting => painting.artist.artistID == Number(req.params.id));

        if (matches.length == 0) {
            resp.json(jsonMessage(`Could not find any paintings with artist id ${req.params.id}.`));
            return;
        }

        resp.json(matches);
    });
};

// Returns all paintings whose yearOfWork field is between the two supplied values.
const handlePaintingsByYear = app => {
    app.get('/api/painting/year/:min/:max', (req,resp) => {
        const matches = paintings.filter(painting => (Number(req.params.min) <= painting.yearOfWork) && (painting.yearOfWork <= Number(req.params.max)));

        if (matches.length == 0) {
            resp.json(jsonMessage(`Could not find any paintings with year between ${req.params.min} and ${req.params.max}.`));
            return;
        }

        resp.json(matches);
    });
};

// Returns JSON for the paintings whose title contains (somewhere) the provided text.
const handlePaintingsByText = app => {
    app.get('/api/painting/title/:value', (req,resp) => {
        const matches = paintings.filter(painting => (painting.title.toLowerCase()).includes(req.params.value.toLowerCase()));

        if (matches.length == 0) {
            resp.json(jsonMessage(`Could not find any paintings with ${req.params.value} in the title.`));
            return;
        }

        resp.json(matches);
    });
};


// Returns JSON for the paintings that have a color that matches the provided hex value.
const handlePaintingsByColor = app => {
    app.get('/api/painting/color/:value', (req,resp) => {
        const matches = paintings.filter(painting => painting.details.annotation.dominantColors.some(
            color => color.name.toLowerCase() == req.params.value.toLowerCase()
        ));

        if (matches.length == 0) {
            resp.json(jsonMessage(`Could not find any paintings with color ${req.params.value}.`));
            return;
        }

        resp.json(matches);
    });
};

module.exports = {
    handleAllPaintings,
    handlePaintingsById,
    handlePaintingsByGalleryId,
    handlePaintingsByArtistId,
    handlePaintingsByYear,
    handlePaintingsByText,
    handlePaintingsByColor
};