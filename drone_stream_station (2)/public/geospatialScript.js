const socket = io();
const droneSNs = ['1581F5FJD238900D79WS', '1581F6GKB23B4004008E', '1581F5FKC249B00DNL4D'];


const coords = [7.0336, 4.8242]; // Port Harcourt
const styles = {
    dark: 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json',
    positron: 'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json',
    satellite: 'https://services.arcgisonline.com/arcgis/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
};

const map = new maplibregl.Map({
    container: 'map',
    style: styles.dark,
    center: coords,
    zoom: 14
});

map.addControl(new maplibregl.NavigationControl(), 'top-left');

// Use an object for efficient marker lookup
const markers = {};


map.on('load', () => {
    map.flyTo({ center: coords, zoom: 18 });

    droneSNs.forEach(sn => {
        // Create the pulse marker element
        const el = document.createElement('div');
        el.className = 'pulse-marker';

        // Create initial marker and store it in the markers object
        markers[sn] = new maplibregl.Marker({ element: el })
            .setLngLat(coords)
            .setPopup(new maplibregl.Popup().setText(`Live Event - ${sn}`))
            .addTo(map);

        // Cache the drone card element for this SN
        // droneCards[sn] = document.getElementById(sn);
    });
});




function fitToAllMarkers() {
    const bounds = new maplibregl.LngLatBounds();

    Object.values(markers).forEach(marker => {
        bounds.extend(marker.getLngLat());
    });

    if (!bounds.isEmpty()) {
        map.fitBounds(bounds, { padding: 50, maxZoom: 18 }); 
    }
}




// 🔹 Function to update marker dynamically
function updateMarker(lat, lon, sn) {
    const targetedMarker = markers[sn]; // Access the marker directly
    if (targetedMarker) {
        targetedMarker.setLngLat([lon, lat]);
        // Update info panel
        document.getElementById("lat").innerText = lat.toFixed(4);
        document.getElementById("long").innerText = lon.toFixed(4);
        map.flyTo({ center: [lon, lat], zoom: 18 });
    }
}

// 🔹 Basemap switcher
const dropdown = document.getElementById('basemapSelect');
dropdown.addEventListener('change', (e) => {
    // ... (This part of the code is fine and doesn't need changes)
    const selected = e.target.value;
    if (selected === 'satellite') {
        map.setStyle({
            version: 8,
            sources: {
                esri: {
                    type: 'raster',
                    tiles: [styles.satellite],
                    tileSize: 256,
                }
            },
            layers: [{ id: 'esri', type: 'raster', source: 'esri' }]
        });
    } else {
        map.setStyle(styles[selected]);
    }
    document.getElementById("layer").innerText = e.target.options[e.target.selectedIndex].text;
});




socket.on('droneDataUpdate', (telemetry, sn) => {
    let data = telemetry.data;

    console.log("Received data for SN:", data.latitude, data.longitude);
    updateMarker(data.latitude, data.longitude, sn);

    fitToAllMarkers();
});