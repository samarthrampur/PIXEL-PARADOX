// Initialize map centered on India
var map = L.map('map').setView([20.5937, 78.9629], 5);

// OpenStreetMap base layer
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '© OpenStreetMap'
}).addTo(map);

// NASA IMERG overlay (using a fixed past date to guarantee it exists)
const imerg = L.tileLayer(
  'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/GPM_3IMERGHH/default/2025-09-30/250m/{z}/{y}/{x}.png',
  {
    opacity: 0.6,
    attribution: 'NASA GPM IMERG via GIBS'
  }
).addTo(map);