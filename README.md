<h1><strong>COMP 3612 Assignment 3</strong></h1>
<hl></hl>
<h2><strong>Overview</strong></h2>
This assignment uses Node and Express to implement an API to query data about artists, galleries, and paintings. Data is fetched from artists.json, galleries.json, and paintings-nested.json and returned in JSON format once the given request has been handled. 

<h2><strong>Built With</strong></h2>
<hl></hl>
<ul>
  <li>Node.js - Used for JS runtime environment</li>
  <li>Express - Used for routing</li>
  <li>Render.com - Used for deployment at <a href="https://comp3612-a3-katrina-bourgeois.onrender.com/">https://comp3612-a3-katrina-bourgeois.onrender.com/</a></li>
</ul>

<h2><strong>Project Files</strong></h2>
<table>
  <tr>
    <td><strong>File</strong></td>
    <td><strong>Description</strong></td>
  </tr>
  <tr>
    <td>server.js</td>
    <td>Contains the code for the server. Listens for requests and uses the routes from artists.js, galleries.js, and paintings.js</td>
  </tr>
  <tr>
    <td>artists.js</td>
    <td>Fetches the data from artists.json and handles its possible routes. It filters the data and returns the appropriate results as JSON data</td>
  </tr>
  <tr>
    <td>galleries.js</td>
    <td>Fetches the data from galleries.json and handles its possible routes. It filters the data and returns the appropriate results as JSON data</td>
  </tr>
  <tr>
    <td>paintings.js</td>
    <td>Fetches the data from paintings-nested.json and handles its possible routes. It filters the data and returns the appropriate results as JSON data</td>
  </tr>
</table>

<h2><strong>Test Links</strong></h2>
<hl></hl>
<ul>
  <h3>Paintings</h3>
  <li>
    <a href="https://comp3612-a3-katrina-bourgeois.onrender.com/api/paintings">/api/paintings</a>
  </li>
  <li>
    <a href="https://comp3612-a3-katrina-bourgeois.onrender.com/api/painting/433">/api/painting/433</a>
  </li>
  <li>
    <a href="https://comp3612-a3-katrina-bourgeois.onrender.com/api/painting/43374534856">/api/painting/43374534856</a>
  </li>
  <li>
    <a href="https://comp3612-a3-katrina-bourgeois.onrender.com/api/painting/gallery/7">/api/painting/gallery/7</a>
  </li>
  <li>
    <a href="https://comp3612-a3-katrina-bourgeois.onrender.com/api/painting/gallery/43374534856">/api/painting/gallery/43374534856</a>
  </li>
  <li>
    <a href="https://comp3612-a3-katrina-bourgeois.onrender.com/api/painting/artist/106">/api/painting/artist/106</a>
  </li>
  <li>
    <a href="https://comp3612-a3-katrina-bourgeois.onrender.com/api/painting/artist/43374534856">/api/painting/artist/43374534856</a>
  </li>
  <li>
    <a href="https://comp3612-a3-katrina-bourgeois.onrender.com/api/painting/year/1850/1900">/api/painting/year/1850/1900</a>
  </li>
  <li>
    <a href="https://comp3612-a3-katrina-bourgeois.onrender.com/api/painting/year/2200/2400">/api/painting/year/2200/2400</a>
  </li>
  <li>
    <a href="https://comp3612-a3-katrina-bourgeois.onrender.com/api/painting/title/self">/api/painting/title/self</a>
  </li>
  <li>
    <a href="https://comp3612-a3-katrina-bourgeois.onrender.com/api/painting/title/dfjkghdfkgh">/api/painting/title/dfjkghdfkgh</a>
  </li>
  <li>
    <a href="https://comp3612-a3-katrina-bourgeois.onrender.com/api/painting/color/NAPA">/api/painting/color/NAPA</a>
  </li>
  <li>
    <a href="https://comp3612-a3-katrina-bourgeois.onrender.com/api/painting/color/coffee%20bean">/api/painting/color/coffee%20bean</a>
  </li>
  <li>
    <a href="https://comp3612-a3-katrina-bourgeois.onrender.com/api/painting/color/kcvhvxchbkcj">/api/painting/color/kcvhvxchbkcj</a>
  </li>
  <h3>Artists</h3>
  <li>
    <a href="https://comp3612-a3-katrina-bourgeois.onrender.com/api/artists">/api/artists</a>
  </li>
  <li>
    <a href="https://comp3612-a3-katrina-bourgeois.onrender.com/api/artists/Netherlands">/api/artists/Netherlands</a>
  </li>
  <li>
    <a href="https://comp3612-a3-katrina-bourgeois.onrender.com/api/artists/sdfjjsdf">/api/artists/sdfjjsdf</a>
  </li>
  <h3>Galleries</h3>
  <li>
    <a href="https://comp3612-a3-katrina-bourgeois.onrender.com/api/galleries">/api/galleries</a>
  </li>
  <li>
    <a href="https://comp3612-a3-katrina-bourgeois.onrender.com/api/galleries/france">/api/galleries/france</a>
  </li>
  <li>
    <a href="https://comp3612-a3-katrina-bourgeois.onrender.com/api/galleries/kcvhvxchbkcj">/api/galleries/kcvhvxchbkcj</a>
  </li>
</ul>
