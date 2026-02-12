// ==========================================
// INITIALISATION DE LA CARTE
// ==========================================

// Centrer sur le Maroc (Rabat)
const map = L.map('map').setView([33.9716, -6.8498], 6);

// ==========================================
// COUCHES DE BASE
// ==========================================

// OpenStreetMap
const osmLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19
}).addTo(map);

// ESRI World Imagery
const esriLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles &copy; Esri',
    maxZoom: 19
});

// ==========================================
// COUCHE WMS DEPUIS GEOSERVER
// ==========================================

// IMPORTANT: Remplacez cette URL par votre propre serveur GeoServer
// Format: 'http://localhost:8080/geoserver/workspace/wms'
const wmsLayer = L.tileLayer.wms('http://localhost:8080/geoserver/wms', {
    layers: 'maroc:regions',  // Remplacez par votre couche
    format: 'image/png',
    transparent: true,
    attribution: 'GeoServer WMS'
});

// ==========================================
// COUCHE GEOJSON LOCALE
// ==========================================

// Exemple de données GeoJSON pour les villes du Maroc
const moroccanCities = {
    "type": "FeatureCollection",
    "features": [
        {
            "type": "Feature",
            "properties": {
                "name": "Rabat",
                "population": "577827",
                "type": "Capitale"
            },
            "geometry": {
                "type": "Point",
                "coordinates": [-6.8498, 33.9716]
            }
        },
        {
            "type": "Feature",
            "properties": {
                "name": "Casablanca",
                "population": "3359818",
                "type": "Ville économique"
            },
            "geometry": {
                "type": "Point",
                "coordinates": [-7.6114, 33.5731]
            }
        },
        {
            "type": "Feature",
            "properties": {
                "name": "Marrakech",
                "population": "928850",
                "type": "Ville touristique"
            },
            "geometry": {
                "type": "Point",
                "coordinates": [-7.9811, 31.6295]
            }
        },
        {
            "type": "Feature",
            "properties": {
                "name": "Fès",
                "population": "1112072",
                "type": "Ville historique"
            },
            "geometry": {
                "type": "Point",
                "coordinates": [-4.9998, 34.0181]
            }
        },
        {
            "type": "Feature",
            "properties": {
                "name": "Tanger",
                "population": "947952",
                "type": "Ville portuaire"
            },
            "geometry": {
                "type": "Point",
                "coordinates": [-5.8084, 35.7595]
            }
        },
        {
            "type": "Feature",
            "properties": {
                "name": "Agadir",
                "population": "421844",
                "type": "Ville balnéaire"
            },
            "geometry": {
                "type": "Point",
                "coordinates": [-9.5981, 30.4278]
            }
        }
    ]
};

// Icône personnalisée pour les villes
const cityIcon = L.icon({
    iconUrl: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSIjZmYwMDAwIj48cGF0aCBkPSJNMTIgMkM4LjEzIDIgNSA1LjEzIDUgOWMwIDUuMjUgNyAxMyA3IDEzczctNy43NSA3LTEzYzAtMy44Ny0zLjEzLTctNy03em0wIDkuNWMtMS4zOCAwLTIuNS0xLjEyLTIuNS0yLjVzMS4xMi0yLjUgMi41LTIuNSAyLjUgMS4xMiAyLjUgMi41LTEuMTIgMi41LTIuNSAyLjV6Ii8+PC9zdmc+',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
});

// Créer la couche GeoJSON avec style et popups
const geojsonLayer = L.geoJSON(moroccanCities, {
    pointToLayer: function(feature, latlng) {
        return L.marker(latlng, {icon: cityIcon});
    },
    onEachFeature: function(feature, layer) {
        const popupContent = `
            <div style="min-width: 200px;">
                <h4 style="margin: 0 0 10px 0; color: #1e3c72;">
                    <i class="fas fa-city"></i> ${feature.properties.name}
                </h4>
                <p style="margin: 5px 0;">
                    <strong>Type:</strong> ${feature.properties.type}
                </p>
                <p style="margin: 5px 0;">
                    <strong>Population:</strong> ${parseInt(feature.properties.population).toLocaleString()}
                </p>
            </div>
        `;
        layer.bindPopup(popupContent);
        
        // Zoom sur la ville au clic
        layer.on('click', function() {
            map.setView(latlng, 12);
        });
    }
});

// ==========================================
// GESTION DES COUCHES
// ==========================================

const layers = {
    'osmLayer': osmLayer,
    'esriLayer': esriLayer,
    'wmsLayer': wmsLayer,
    'geojsonLayer': geojsonLayer
};

// Écouteurs pour les cases à cocher
document.getElementById('osmLayer').addEventListener('change', function(e) {
    if (e.target.checked) {
        map.addLayer(osmLayer);
        if (map.hasLayer(esriLayer)) map.removeLayer(esriLayer);
        document.getElementById('esriLayer').checked = false;
    } else {
        map.removeLayer(osmLayer);
    }
});

document.getElementById('esriLayer').addEventListener('change', function(e) {
    if (e.target.checked) {
        map.addLayer(esriLayer);
        if (map.hasLayer(osmLayer)) map.removeLayer(osmLayer);
        document.getElementById('osmLayer').checked = false;
    } else {
        map.removeLayer(esriLayer);
    }
});

document.getElementById('wmsLayer').addEventListener('change', function(e) {
    if (e.target.checked) {
        map.addLayer(wmsLayer);
    } else {
        map.removeLayer(wmsLayer);
    }
});

document.getElementById('geojsonLayer').addEventListener('change', function(e) {
    if (e.target.checked) {
        map.addLayer(geojsonLayer);
    } else {
        map.removeLayer(geojsonLayer);
    }
});

// Ajouter la couche GeoJSON par défaut
map.addLayer(geojsonLayer);
document.getElementById('geojsonLayer').checked = true;

// ==========================================
// CONTRÔLE D'ÉCHELLE
// ==========================================

L.control.scale({
    metric: true,
    imperial: false,
    position: 'bottomright'
}).addTo(map);

// ==========================================
// GROUPE DE DESSINS
// ==========================================

const drawnItems = new L.FeatureGroup();
map.addLayer(drawnItems);

// ==========================================
// OUTILS DE DESSIN
// ==========================================

const drawControl = new L.Control.Draw({
    position: 'topright',
    draw: {
        polyline: false,
        polygon: false,
        circle: false,
        rectangle: false,
        marker: false,
        circlemarker: false
    },
    edit: {
        featureGroup: drawnItems,
        remove: true
    }
});
map.addLayer(drawnItems);

// Variables pour les outils de mesure
let measureControl = null;
let currentDrawingMode = null;

// Bouton Mesure Distance
document.getElementById('measureDistance').addEventListener('click', function() {
    if (measureControl) {
        map.removeControl(measureControl);
    }
    measureControl = L.control.measure({
        position: 'topright',
        primaryLengthUnit: 'kilometers',
        secondaryLengthUnit: 'meters',
        primaryAreaUnit: 'sqmeters',
        activeColor: '#ff0000',
        completedColor: '#0000ff'
    });
    measureControl.addTo(map);
    alert('Cliquez sur la carte pour commencer à mesurer une distance');
});

// Bouton Mesure Surface
document.getElementById('measureArea').addEventListener('click', function() {
    if (measureControl) {
        map.removeControl(measureControl);
    }
    measureControl = L.control.measure({
        position: 'topright',
        primaryLengthUnit: 'kilometers',
        primaryAreaUnit: 'hectares',
        secondaryAreaUnit: 'sqmeters',
        activeColor: '#ff0000',
        completedColor: '#00ff00'
    });
    measureControl.addTo(map);
    alert('Cliquez sur la carte pour commencer à mesurer une surface');
});

// Bouton Dessiner Point
document.getElementById('drawPoint').addEventListener('click', function() {
    currentDrawingMode = 'marker';
    map.on('click', onMapClick);
    alert('Cliquez sur la carte pour ajouter un point');
});

// Bouton Dessiner Ligne
document.getElementById('drawLine').addEventListener('click', function() {
    currentDrawingMode = 'polyline';
    const drawPolyline = new L.Draw.Polyline(map, {
        shapeOptions: {
            color: '#00ff00',
            weight: 4
        }
    });
    drawPolyline.enable();
});

// Bouton Dessiner Polygone
document.getElementById('drawPolygon').addEventListener('click', function() {
    currentDrawingMode = 'polygon';
    const drawPolygon = new L.Draw.Polygon(map, {
        shapeOptions: {
            color: '#3388ff',
            fillOpacity: 0.5
        }
    });
    drawPolygon.enable();
});

// Fonction pour ajouter un point au clic
function onMapClick(e) {
    if (currentDrawingMode === 'marker') {
        const marker = L.marker(e.latlng, {icon: cityIcon}).addTo(drawnItems);
        
        const popupContent = `
            <div>
                <h4>Point Personnalisé</h4>
                <p><strong>Coordonnées:</strong></p>
                <p>Lat: ${e.latlng.lat.toFixed(4)}</p>
                <p>Lng: ${e.latlng.lng.toFixed(4)}</p>
            </div>
        `;
        marker.bindPopup(popupContent).openPopup();
        
        map.off('click', onMapClick);
        currentDrawingMode = null;
    }
}

// Événement de création de forme
map.on(L.Draw.Event.CREATED, function(e) {
    const layer = e.layer;
    drawnItems.addLayer(layer);
    
    // Calculer et afficher les mesures
    if (e.layerType === 'polyline') {
        const length = calculateLength(layer.getLatLngs());
        layer.bindPopup(`Longueur: ${length.toFixed(2)} km`).openPopup();
    } else if (e.layerType === 'polygon') {
        const area = L.GeometryUtil.geodesicArea(layer.getLatLngs()[0]);
        const areaKm2 = (area / 1000000).toFixed(2);
        layer.bindPopup(`Surface: ${areaKm2} km²`).openPopup();
    }
});

// Fonction pour calculer la longueur d'une polyligne
function calculateLength(latlngs) {
    let totalLength = 0;
    for (let i = 0; i < latlngs.length - 1; i++) {
        totalLength += latlngs[i].distanceTo(latlngs[i + 1]);
    }
    return totalLength / 1000; // Convertir en km
}

// Bouton Effacer Dessins
document.getElementById('clearDrawings').addEventListener('click', function() {
    if (confirm('Voulez-vous vraiment effacer tous les dessins ?')) {
        drawnItems.clearLayers();
    }
});

// ==========================================
// MISE À JOUR DES INFORMATIONS DE LA CARTE
// ==========================================

map.on('zoomend', updateScale);
map.on('moveend', updateScale);
map.on('mousemove', function(e) {
    document.getElementById('coordinatesInfo').innerHTML = 
        `Lat: ${e.latlng.lat.toFixed(4)}, Lng: ${e.latlng.lng.toFixed(4)}`;
});

function updateScale() {
    const zoom = map.getZoom();
    const scale = 591657550.5 / Math.pow(2, zoom);
    document.getElementById('scaleInfo').innerHTML = `Échelle: 1:${Math.round(scale)}`;
}

updateScale();

// ==========================================
// DATE ACTUELLE
// ==========================================

function updateDate() {
    const now = new Date();
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    document.getElementById('currentDate').textContent = 
        now.toLocaleDateString('fr-FR', options);
}

updateDate();
setInterval(updateDate, 60000); // Mise à jour chaque minute

// ==========================================
// EXPORT PDF
// ==========================================

document.getElementById('exportPDF').addEventListener('click', async function() {
    // Créer un overlay de chargement
    const overlay = document.createElement('div');
    overlay.className = 'pdf-export-overlay';
    overlay.innerHTML = `
        <div class="pdf-export-message">
            <i class="fas fa-spinner fa-spin"></i>
            <p>Génération du PDF en cours...</p>
        </div>
    `;
    document.body.appendChild(overlay);
    
    try {
        // Attendre un peu pour que l'overlay s'affiche
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Capturer la carte
        const mapElement = document.getElementById('map');
        const canvas = await html2canvas(mapElement, {
            useCORS: true,
            allowTaint: true,
            logging: false
        });
        
        // Créer le PDF
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF('landscape', 'mm', 'a4');
        
        // Dimensions A4 paysage
        const pdfWidth = 297;
        const pdfHeight = 210;
        
        // Ajouter le titre
        pdf.setFontSize(20);
        pdf.setTextColor(30, 60, 114);
        pdf.text('Géoportail Maroc', 15, 15);
        
        // Ajouter la date
        pdf.setFontSize(10);
        pdf.setTextColor(100, 100, 100);
        const date = new Date().toLocaleDateString('fr-FR');
        pdf.text(`Date: ${date}`, 15, 22);
        
        // Ajouter l'échelle
        const scaleText = document.getElementById('scaleInfo').textContent;
        pdf.text(scaleText, 15, 27);
        
        // Ajouter l'image de la carte
        const imgData = canvas.toDataURL('image/png');
        const imgWidth = pdfWidth - 30;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        const yPos = 35;
        
        pdf.addImage(imgData, 'PNG', 15, yPos, imgWidth, imgHeight);
        
        // Ajouter la légende
        const legendY = yPos + imgHeight + 10;
        pdf.setFontSize(12);
        pdf.setTextColor(30, 60, 114);
        pdf.text('Légende:', 15, legendY);
        
        pdf.setFontSize(9);
        pdf.setTextColor(0, 0, 0);
        pdf.text('● Zones d\'intérêt', 20, legendY + 5);
        pdf.text('● Points importants', 20, legendY + 10);
        pdf.text('● Routes principales', 20, legendY + 15);
        
        // Sauvegarder le PDF
        pdf.save('geoportail_maroc_' + date.replace(/\//g, '-') + '.pdf');
        
    } catch (error) {
        console.error('Erreur lors de la génération du PDF:', error);
        alert('Erreur lors de la génération du PDF. Veuillez réessayer.');
    } finally {
        // Retirer l'overlay
        document.body.removeChild(overlay);
    }
});

// ==========================================
// CONSOLE LOG D'INFORMATION
// ==========================================

console.log('🗺️ Géoportail Maroc initialisé avec succès!');
console.log('📍 Centre de la carte: Rabat, Maroc');
console.log('✅ Toutes les fonctionnalités sont opérationnelles');
