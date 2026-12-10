const express = require('express');
const app = express(); 

const artistsRoutes = require('./routes/artists.js');
const galleriesRoutes = require('./routes/galleries.js');
const paintingsRoutes = require('./routes/paintings.js');

artistsRoutes.handleAllArtists(app);
artistsRoutes.handleArtistsByCountry(app);

galleriesRoutes.handleAllGalleries(app);
galleriesRoutes.handleGalleriesByCountry(app);

paintingsRoutes.handleAllPaintings(app);
paintingsRoutes.handlePaintingsById(app);
paintingsRoutes.handlePaintingsByArtistId(app);
paintingsRoutes.handlePaintingsByGalleryId(app);
paintingsRoutes.handlePaintingsByYear(app);
paintingsRoutes.handlePaintingsByText(app);
paintingsRoutes.handlePaintingsByColor(app);

let port = process.env.PORT;
app.listen(port, () => {
    console.log("Server running at port= " + port);
}); 