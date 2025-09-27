const droneSNs = ['1581F5FJD238900D79WS', '1581F6GKB23B4004008E', '1581F5FKC249B00DNL4D'];



// Get the cardinal direction from gimbal yaw
function getCardinalDirection(gimbalYaw) {
    let normalizedAngle = (gimbalYaw + 360) % 360;
    if (normalizedAngle >= 337.5 || normalizedAngle < 22.5) return "N";
    if (normalizedAngle >= 22.5 && normalizedAngle < 67.5) return "NE";
    if (normalizedAngle >= 67.5 && normalizedAngle < 112.5) return "E";
    if (normalizedAngle >= 112.5 && normalizedAngle < 157.5) return "SE";
    if (normalizedAngle >= 157.5 && normalizedAngle < 202.5) return "S";
    if (normalizedAngle >= 202.5 && normalizedAngle < 247.5) return "SW";
    if (normalizedAngle >= 247.5 && normalizedAngle < 292.5) return "W";
    return "NW";
}

const socket = io();

// Use a single listener for all drone data updates
socket.on('droneDataUpdate', (telemetry, sn) => {
    let data = telemetry.data;

    console.log("Received data for SN:", sn, data);
    // Check if the data is valid and an element exists for the drone
    if (!data || !sn) {
        console.error("Invalid data or drone not found for SN:", sn);
        return;
    }

    const droneCard = document.getElementById(sn);
    
    try {

        droneCard.querySelector('.battery-fill').style.width = `${data?.battery?.capacity_percent}%`;
        droneCard.querySelector('.battery-value').textContent = `${parseInt(data.battery.capacity_percent)}%`;
        droneCard.querySelector('.telemetry').textContent = `${data.latitude.toFixed(4)}, ${data.longitude.toFixed(4)}`;
        droneCard.querySelector('.drone-altitude').textContent = `${data.height.toFixed(2)} m`;
        document.getElementById('drone-altitude').textContent = `${data.height.toFixed(2)} m`;
        droneCard.querySelector('.drone-direction').textContent = getCardinalDirection(data['67-0-0'].gimbal_yaw);
    } catch (error) {
        console.error("Error updating drone card for SN:", sn, error);
    }
});