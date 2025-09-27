
// Agora configuration
const AGORA_CONFIG = {
    appId: "631ce9ab63034612ab47acaf2167a80a",
    token: "007eJxTYGj5Hfr3zPUjjM7CN950dbXleB2beqbAu2ZpzFflfCHjqiUKDGbGhsmplolJZsYGxiZmhkaJSSbmicmJaUaGZuaJFgaJLQYnMhoCGRkW++myMjJAIIjPw5CUn1Kpm5yYq5uXWs7AAADTViMV",
    channel: "body-cam-new",
    uid: 100
};

// Agora client and streams
// Map to store a unique client for each drone stream
const agoraClients = new Map();
let localVideoTrack = null;
let remoteUsers = {};
let activeStreams = new Map(); // Track active video streams for each drone

// Drone stream data
const feedData = [
    {
        sn: "1581F5FJD238900D79WS",
        name: "Alpha-1",
        latitude: 40.7128,
        longitude: -74.0060,
        battery: 85,
        direction: "NE",
        status: "online",
        feedType: "DRONE",
        hasAgoraStream: true,
        appId: "08b35d883f6b439697f47a25ce621e24",
        token: "0068c28ebb0db53423fb293ef3cd97b8796IACs5XGl+LjfUQsaM/BON0xbZ4Z751ARIQ8ed4GkFTJ5+3aeOnIh39v0IgB6jvZG0tXXaAQAAQBSEf5oAgBSEf5oAwBSEf5oBABSEf5o",
        channel: "1581F5FJD238900D79WS",
        agoraChannel: "1581F5FJD238900D79WS"
    },
    {
        sn: "1581F6GKB23B4004008E",
        name: "Bravo-2",
        latitude: 34.0522,
        longitude: -118.2437, 
        battery: 67,
        direction: "SW",
        status: "online",
        feedType: "BODY CAM",
        hasAgoraStream: true,
        appId: "08b35d883f6b439697f47a25ce621e24",
        token: "0068c28ebb0db53423fb293ef3cd97b8796IABwgocLA7ZP5sdkpEd6huNq4co+BjxSs56xPPJwGxXFO0YUDk8h39v0IgB6jvZGq9nXaAQAAQArFf5oAgArFf5oAwArFf5oBAArFf5o",
        channel: "1581F6GKB23B4004008E",
        agoraChannel: "1581F6GKB23B4004008E"
    },
    {
        sn: 3,
        name: "Bravo-2",
        latitude: 34.0522,
        longitude: -118.2437,
        battery: 67,
        direction: "SW",
        status: "online",
        feedType: "BODY CAM",
        hasAgoraStream: true,
        appId: "631ce9ab63034612ab47acaf2167a80a",
        token: "007eJxTYNgj+Vny+dejj8wPRSTfytU96LHaukxxl7E7X7SNvEauyEwFBgtj46SkZCOj5ETzZJM00+SkVEtzk1SjNAsDiyTLFIPUc8dOZzQEMjKo5kxhYIRCEJ+LITkxV6G4pCg1MZeBAQD6YyFd",
        channel: "cam stream",
        agoraChannel: "cam stream"
    },
    {
        sn: "1584441F5FJD238900D79WS",
        name: "Alpha-1",
        latitude: 40.7128,
        longitude: -74.0060,
        battery: 85,
        direction: "NE",
        status: "online",
        feedType: "DRONE",
        hasAgoraStream: true,
        appId: "833bbc22ca7c4f5cbe974e2f808b9d0e",
        token: "007eJxTYPimzF1cdS/919wv2RFst+ZXv135pGj61I+Fsuz9f7hu/6pRYDCwSDI2TbGwME4zSzIxtjSzNE8zMU80Mk1ONTMyTDUy+aF6MaMhkJEhva6alZEBAkF8DoaUrEzdnMyyVAYGAJUyIyQ=",
        channel: "dji-live",
        agoraChannel: "dji-live"
    },
    {
        sn: 5,
        name: "Echo-5",
        latitude: 33.4484,
        longitude: -112.0740,
        battery: 78,
        direction: "W",
        status: "offline",
        feedType: "BODY CAM",
        hasAgoraStream: false,
        agoraChannel: null // Can be set to "stream-5" when ready
    },
    {
        sn: 6,
        name: "Foxtrot-6",
        latitude: 39.7392,
        longitude: -104.9903,
        battery: 23,
        direction: "NW",
        status: "offline",
        feedType: "BODY CAM",
        hasAgoraStream: false,
        agoraChannel: null // Can be set to "stream-6" when ready
    }
];

// DOM Elements
const sidebar = document.getElementById('sidebar');
const toggleSidebarBtn = document.getElementById('toggleSidebar');
const closeSidebarBtn = document.getElementById('closeSidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const themeToggle = document.getElementById('themeToggle');
const streamGrid = document.querySelector('#streamGrid .grid');
const streamModal = document.getElementById('streamModal');
const closeModalBtn = document.getElementById('closeModal');
const mainContent = document.getElementById('main-content');




async function joinAgoraChannel(device) {
    // Create a new client for this specific device
    const client = AgoraRTC.createClient({ mode: "live", codec: "h264" });
    agoraClients.set(device.sn, client); // Store the client in the map

    // Set up event listeners for this specific client
    client.on("user-published", async (user, mediaType) => {
        await client.subscribe(user, mediaType);
        
        if (mediaType === "video") {
            updateVideoDisplay(device.sn, user.videoTrack);
        }
        
        if (mediaType === "audio") {
            user.audioTrack?.play();
        }
    });
    
    client.on("user-unpublished", (user) => {
        removeVideoDisplay(device.sn);
    });
    
    try {
        await client.join(device.appId, device.agoraChannel, device.token, device.sn); // Use the device's SN as UID
        console.log(`Successfully joined Agora channel for ${device.name}: ${device.agoraChannel}`);
        return true;
    } catch (error) {
        console.error(`Failed to join Agora channel for ${device.name}:`, error);
        return false;
    }
}





// function createVideoElement(droneId, containerId) {
//     const container = document.getElementById(containerId);
//     if (!container) return null;
    
//     // Remove existing content
//     container.innerHTML = '';
    
//     // Create video element
//     const videoElement = document.createElement('div');
//     videoElement.id = `video-${droneId}`;
//     videoElement.className = 'w-full h-full bg-black rounded-lg overflow-hidden';
//     videoElement.style.position = 'relative';
    
//     // Add loading indicator
//     const loadingDiv = document.createElement('div');
//     loadingDiv.className = 'absolute inset-0 flex items-center justify-center bg-gray-900';
//     loadingDiv.innerHTML = `
//         <div class="text-center">
//             <div class="w-12 h-12 mx-auto mb-3 rounded-full bg-green-500 bg-opacity-20 flex items-center justify-center">
//                 <div class="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
//             </div>
//             <p class="text-green-400 font-medium">Connecting...</p>
//             <p class="text-gray-400 text-sm mt-1">Establishing stream</p>
//         </div>
//     `;
    
//     videoElement.appendChild(loadingDiv);
//     container.appendChild(videoElement);
    
//     return videoElement;
// }

function updateVideoDisplay(droneId, videoTrack) {
    // Update video in grid view
    const gridVideoContainer = document.querySelector(`[data-drone-id="${droneId}"] .aspect-video`);
    if (gridVideoContainer) {
        updateVideoContainer(gridVideoContainer, videoTrack);
    }
    
    // Update video in modal view if open
    const modalVideoContainer = document.getElementById('modalStream');
    const currentModalDroneId = modalVideoContainer?.getAttribute('data-current-drone');
    if (modalVideoContainer && currentModalDroneId == droneId) {
        updateVideoContainer(modalVideoContainer, videoTrack);
    }
    
    // Store the video track for this drone
    activeStreams.set(droneId, videoTrack);
}

function updateVideoContainer(container, videoTrack) {
    if (!container || !videoTrack) return;
    
    // Clear existing content
    container.innerHTML = '';
    
    // Create and play video
    const videoDiv = document.createElement('div');
    videoDiv.className = 'w-full h-full';
    videoDiv.id = `agora-video-${Date.now()}`;
    container.appendChild(videoDiv);
    
    videoTrack.play(videoDiv.id);
    
    // Add online status overlay
    // const statusOverlay = document.createElement('div');
    // statusOverlay.className = 'absolute top-3 left-3';
    // statusOverlay.innerHTML = `
    //     <span class="bg-green-500 bg-opacity-90 text-white px-2 py-1 rounded text-xs font-medium">
    //         LIVE
    //     </span>
    // `;
    // container.appendChild(statusOverlay);
}

function removeVideoDisplay(droneId) {
    // Remove from grid view
    const gridVideoContainer = document.querySelector(`[data-drone-id="${droneId}"] .aspect-video`);
    if (gridVideoContainer) {
        showOfflineState(gridVideoContainer);
    }
    
    // Remove from modal view if open
    const modalVideoContainer = document.getElementById('modalStream');
    const currentModalDroneId = modalVideoContainer?.getAttribute('data-current-drone');
    if (modalVideoContainer && currentModalDroneId == droneId) {
        showOfflineState(modalVideoContainer);
    }
    
    // Remove stored video track
    activeStreams.delete(droneId);
}

function showOfflineState(container) {
    container.innerHTML = `
        <div class="text-center">
            <div class="w-12 h-12 mx-auto mb-3 rounded-full bg-red-500 bg-opacity-20 flex items-center justify-center">
                <div class="status-dot status-offline"></div>
            </div>
            <p class="text-gray-400 font-medium">Stream Offline</p>
            <p class="text-gray-500 text-sm mt-1">Connection unavailable</p>
        </div>
    `;
}

// Theme management
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.className = savedTheme;
    updateThemeIcons();
}

function toggleTheme() {
    const currentTheme = document.documentElement.className;
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.className = newTheme;
    localStorage.setItem('theme', newTheme);
    updateThemeIcons();
}

function updateThemeIcons() {
    const isDark = document.documentElement.className === 'dark';
    document.getElementById('sunIcon').style.display = isDark ? 'block' : 'none';
    document.getElementById('moonIcon').style.display = isDark ? 'none' : 'block';
}

// Sidebar management
function toggleSidebar() {
    const isOpen = !sidebar.classList.contains('-translate-x-full');
    
    if (isOpen) {
        closeSidebar();
    } else {
        openSidebar();
    }
}

function openSidebar() {
    sidebar.classList.remove('-translate-x-full');
    sidebar.classList.add('sidebar-enter');
    sidebarOverlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeSidebar() {
    sidebar.classList.add('-translate-x-full');
    sidebar.classList.remove('sidebar-enter');
    sidebarOverlay.classList.add('hidden');
    document.body.style.overflow = 'auto';
}

// Stream grid generation
function createStreamCard(drone, index) {
    const card = document.createElement('div');
    card.className = 'stream-card bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg border border-gray-200 dark:border-gray-700 cursor-pointer overflow-hidden';
    card.setAttribute('data-drone-id', drone.sn);
    // card.id 
    
    const batteryLevel = getBatteryLevel(drone.battery);
    const batteryColor = getBatteryColor(drone.battery);
    const isOnline = drone.status === 'online';
    const statusColor = isOnline ? 'green' : 'red';
    const statusText = isOnline ? 'LIVE' : 'OFFLINE';
    
    let videoContent;
    if (isOnline && drone.hasAgoraStream) {
        // For online streams, show connecting state initially
        videoContent = `
            <div class="text-center">
                <div class="w-12 h-12 mx-auto mb-3 rounded-full bg-green-500 bg-opacity-20 flex items-center justify-center">
                    <div class="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                </div>
                <p class="text-green-400 font-medium">Connecting...</p>
                <p class="text-gray-400 text-sm mt-1 dark:text-gray-500">Establishing stream</p>
            </div>
        `;
        
    } else {
        // For offline streams
        videoContent = `
            <div class="text-center">
                <div class="w-12 h-12 mx-auto mb-3 rounded-full bg-red-500 bg-opacity-20 flex items-center justify-center">
                    <div class="status-dot status-offline"></div>
                </div>
                <p class="text-gray-400 dark:text-gray-500 font-medium">Stream Offline</p>
                <p class="text-gray-500 dark:text-gray-600 text-sm mt-1">Connection unavailable</p>
            </div>
        `;
    }

    card.innerHTML = `
        <div class="relative">
            <!-- Video Container -->
            <div class="bg-card aspect-video flex items-center justify-center">
                ${videoContent}
            </div>

            <!-- Status Chip -->
            <div class="absolute top-3 left-3">
                <span class="bg-${statusColor}-500 bg-opacity-90 text-white px-2 py-1 rounded text-xs font-medium">
                    ${statusText}
                </span>
            </div>

            <!-- Drone Name Label -->
            <div class="absolute top-3 right-3">
                <span class="bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs font-medium">
                    ${drone.name}
                </span>
            </div>
        </div>

        <!-- Info Section -->
        <div id=${drone.sn} class="p-4 bg-darkbg">
            <div class="flex items-center justify-between mb-2">
                <h3 class="font-semibold text-lg">${drone.name}</h3>
                <span class="text-xs text-gray-500 dark:text-gray-400 drone-direction">
                    ${drone.direction}
                </span>
            </div>
            
            <div class="space-y-2">
                <!-- Location -->
                <div class="flex items-center justify-between text-sm">
                    <span class="text-gray-500 dark:text-gray-400">Location:</span>
                    <span class="font-mono text-xs telemetry">
                        ${drone.latitude.toFixed(4)}, ${drone.longitude.toFixed(4)}
                    </span>
                </div>

                <!-- Battery -->
                <div class="flex items-center justify-between text-sm">
                    <span class="text-gray-500 dark:text-gray-400">Battery:</span>
                    <div class="flex items-center">
                        <div class="battery-indicator">
                            <div class="battery-bar">
                                <div class="battery-fill ${batteryColor}" style="width: ${0}%"></div>
                            </div>
                            <span class="text-xs font-medium battery-value">0%</span>
                        </div>
                    </div>
                </div>

                <!-- Altitude -->
                <div class="flex items-center justify-between text-sm">
                    <span class="text-gray-500 dark:text-gray-400">Drone Altitude:</span>
                    <span class="font-mono text-xs drone-altitude">0</span>
                </div>
            </div>
        </div>
    `;
    
    card.addEventListener('click', () => openStreamModal(drone));
    return card;
}

function getBatteryLevel(battery) {
    if (battery >= 70) return 'high';
    if (battery >= 30) return 'medium';
    return 'low';
}

function getBatteryColor(battery) {
    if (battery >= 70) return 'battery-high';
    if (battery >= 30) return 'battery-medium';
    return 'battery-low';
}

function renderStreamGrid(feedData) {
    streamGrid.innerHTML = '';
    feedData.forEach((drone, index) => {
        const card = createStreamCard(drone, index);
        streamGrid.appendChild(card);
    });
}



function filterBy(searchInput, filterType) {
    let filteredData = [];

    if (filterType !== "all") {
        filteredData = feedData.filter(drone => drone.feedType.toUpperCase() === filterType.toUpperCase());
        if (searchInput.toUpperCase() == "ALL") {
            console.log("all selected")
            filteredData = feedData; // Return all data if "ALL" is selected
        }
    } else {
        const searchTerm = searchInput.toLowerCase().trim();
        filteredData = feedData.filter(drone => {
            return (
                drone.name.toLowerCase().includes(searchTerm) ||
                drone.sn.toString().toLowerCase().includes(searchTerm) ||
                drone.status.toLowerCase().includes(searchTerm) ||
                drone.direction.toLowerCase().includes(searchTerm) ||
                drone.feedType.toLowerCase().includes(searchTerm)
            );
        });
    }

    return filteredData;
}



document.getElementById('filterSearchInput').addEventListener('input', function(e) {
    const searchInput = e.target.value;
    if (!searchInput || searchInput.trim() === '') {
        renderStreamGrid(feedData); // Return all data if search is empty
    }
    
    const filteredData = filterBy(searchInput, "all");

    renderStreamGrid(filteredData);
    filteredData.forEach(function(drone) {
        const droneId = drone.sn;
        const isOnline = drone.status === 'online';

        if (isOnline && drone.hasAgoraStream) {
            reAttachVideoToGrid(droneId)
        }
    });

    if (filteredData.length === 0) {
        streamGrid.innerHTML = '<br><br><p class="text-gray-500 dark:text-gray-400 col-span-4 text-center">No feeds match your search.</p>';
    }

});


document.querySelectorAll('.feed-type-item').forEach(item => {
    console.log('Adding click listener to filter item:', item);
    item.addEventListener('click', function(e) {
        let itemValue = e.target.innerHTML;
        console.log(itemValue, "this is it");
        const filteredData = filterBy(itemValue.trim(), itemValue.trim());
        
        renderStreamGrid(filteredData);
        filteredData.forEach(function(drone) {
            const droneId = drone.sn;
            const isOnline = drone.status === 'online';

            if (isOnline && drone.hasAgoraStream) {
                reAttachVideoToGrid(droneId)
                console.log("reattaching video for", drone.name);
            }
        });

        document.querySelector('.feed-type-placeholder').innerHTML = `Feed Type - ${itemValue.trim()}`;
    })
});



// Modal management
function openStreamModal(drone) {
    const modal = document.getElementById('streamModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalStream = document.getElementById('modalStream');
    const droneName = document.getElementById('droneName');
    const coordinates = document.getElementById('coordinates');
    const direction = document.getElementById('direction');
    const battery = document.getElementById('battery');
    const altitude = document.getElementById('drone-altitude');
    
    // Set current drone id for modal
    modalStream.setAttribute('data-current-drone', drone.sn);
    
    // Update modal content
    modalTitle.textContent = `${drone.name} - Live Stream`;
    droneName.textContent = drone.name;
    coordinates.textContent = `${drone.latitude.toFixed(6)}, ${drone.longitude.toFixed(6)}`;
    direction.textContent = drone.direction;
    
    const batteryColor = getBatteryColor(drone.battery);
    battery.innerHTML = `
        <div class="flex items-center">
            <div class="battery-indicator">
                <div class="battery-bar">
                    <div class="battery-fill ${batteryColor}" style="width: ${drone.battery}%"></div>
                </div>
                <span class="text-sm font-medium">${drone.battery}%</span>
            </div>
        </div>
    `;
    
    // Update modal video content
    const isOnline = drone.status === 'online';
    const statusText = isOnline ? 'Online' : 'Offline';
    const statusColor = isOnline ? 'text-green-500' : 'text-red-500';
    
    // Update status in modal info
    const statusSpan = modal.querySelector('.space-y-2 .flex:nth-child(2) span:last-child');
    if (statusSpan) {
        statusSpan.textContent = statusText;
        statusSpan.className = `${statusColor} font-medium`;
    }
    
    // Handle video display in modal
    if (isOnline && activeStreams.has(drone.sn)) {
        // If we have an active video stream, display it
        const videoTrack = activeStreams.get(drone.sn);
        updateVideoContainer(modalStream, videoTrack);
    } else if (isOnline && drone.hasAgoraStream) {
        // Show connecting state
        modalStream.innerHTML = `
            <div class="text-center">
                <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-green-500 bg-opacity-20 flex items-center justify-center">
                    <div class="w-4 h-4 bg-green-500 rounded-full animate-pulse"></div>
                </div>
                <p class="text-green-400 text-lg font-medium">Connecting...</p>
                <p class="text-gray-400 text-sm mt-1">Establishing stream connection</p>
            </div>
        `;
    } else {
        // Show offline state
        showOfflineState(modalStream);
    }
    
    // Show modal with animation
    modal.classList.remove('hidden');
    modal.querySelector('.relative.z-70 > div').classList.add('modal-enter');
    document.body.style.overflow = 'hidden';
}

function closeStreamModal() {
    const modal = document.getElementById('streamModal');
    const modalStream = document.getElementById('modalStream');
    
    // Get the droneId before clearing the attribute
    const droneId = modalStream.getAttribute('data-current-drone');
    
    // Clear the video content in the modal to stop playback in that container
    modalStream.innerHTML = '';
    
    // Clear current drone reference
    modalStream.removeAttribute('data-current-drone');
    
    modal.classList.add('hidden');
    modal.querySelector('.relative.z-70 > div').classList.remove('modal-enter');
    document.body.style.overflow = 'auto';

    // Re-attach the video stream to the grid view
    activeStreams.forEach((videoTrack, droneId) => {
        console.log("i got here", droneId, activeStreams.has(droneId));
        if (droneId && activeStreams.has(droneId)) {
            console.log("Re-attaching video to grid for droneId:", droneId);
            reAttachVideoToGrid(droneId);
        }
    });
}

function reAttachVideoToGrid(droneId) {
    const videoTrack = activeStreams.get(droneId);
    if (videoTrack) {
        const gridVideoContainer = document.querySelector(`[data-drone-id="${droneId}"] .aspect-video`);
        if (gridVideoContainer) {
            updateVideoContainer(gridVideoContainer, videoTrack);
        }
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', async function() {
    // Initialize theme
    initTheme();
    
    // Render stream grid
    renderStreamGrid(feedData);
    
    // Loop through each device and initialize its stream if it's online
    // Loop through each device and initialize its stream if it's online
    for (const device of feedData) {
        if (device.hasAgoraStream && device.status === 'online') {
            try {
                const success = await joinAgoraChannel(device); // Pass the entire device object
                
                if (success) {
                    console.log(`Successfully joined Agora channel: ${device.agoraChannel} afasfafafafd`);
                } else {
                    console.warn(`Failed to join Agora channel for: ${device.name}`);
                    device.status = 'offline';
                    // Re-render the affected card
                    const card = document.querySelector(`[data-drone-id="${device.sn}"]`);
                    if (card) {
                        const deviceIndex = feedData.findIndex(d => d.sn === device.sn);
                        const newCard = createStreamCard(device, deviceIndex);
                        card.parentNode.replaceChild(newCard, card);
                    }
                }
            } catch (error) {
                console.error(`Error initializing Agora for ${device.name}:`, error);
                device.status = 'offline';
            }
        }
    }
    
    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);
    
    // Sidebar controls
    toggleSidebarBtn.addEventListener('click', toggleSidebar);
    // closeSidebarBtn.addEventListener('click', closeSidebar);
    sidebarOverlay.addEventListener('click', closeSidebar);
    
    // Modal controls
    closeModalBtn.addEventListener('click', closeStreamModal);
    streamModal.addEventListener('click', function(e) {
        if (e.target === streamModal) {
            closeStreamModal();
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            if (!streamModal.classList.contains('hidden')) {
                closeStreamModal();
            } else if (!sidebar.classList.contains('-translate-x-full') && window.innerWidth < 1024) {
                closeSidebar();
            }
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth >= 1024) {
            // Desktop: ensure sidebar is visible and overlay is hidden
            sidebar.classList.remove('-translate-x-full');
            sidebarOverlay.classList.add('hidden');
            if (streamModal.classList.contains('hidden')) {
                document.body.style.overflow = 'auto';
            }
        } else {
            // Mobile: hide sidebar unless explicitly opened
            if (sidebarOverlay.classList.contains('hidden')) {
                sidebar.classList.add('-translate-x-full');
            }
        }
    });
});

// Update existing card data without recreating DOM elements
function updateStreamCardData(droneId, updatedDrone) {
    const card = document.querySelector(`[data-drone-id="${droneId}"]`);
    if (!card) return;
    
    // Update coordinates
    const locationSpan = card.querySelector('.font-mono.text-xs');
    if (locationSpan) {
        locationSpan.textContent = `${updatedDrone.latitude.toFixed(4)}, ${updatedDrone.longitude.toFixed(4)}`;
    }
    
    // Update direction
    const directionSpan = card.querySelector('.text-xs.text-gray-500');
    if (directionSpan) {
        directionSpan.textContent = updatedDrone.direction;
    }
    
    // Update battery
    const batteryFill = card.querySelector('.battery-fill');
    const batteryText = card.querySelector('.battery-indicator .text-xs');
    if (batteryFill && batteryText) {
        const batteryColor = getBatteryColor(updatedDrone.battery);
        batteryFill.className = `battery-fill ${batteryColor}`;
        batteryFill.style.width = `${updatedDrone.battery}%`;
        batteryText.textContent = `${updatedDrone.battery}%`;
    }
}

// Simulate real-time updates (optional feature) - Updates in place without recreating DOM
// function simulateDataUpdates() {
//     setInterval(() => {
//         // Randomly update some drone data
//         const randomIndex = Math.floor(Math.random() * feedData.length);
//         const randomDrone = feedData[randomIndex];
        
//         // Small random changes to simulate movement
//         randomDrone.latitude += (Math.random() - 0.5) * 0.001;
//         randomDrone.longitude += (Math.random() - 0.5) * 0.001;
        
//         // Random battery drain
//         if (randomDrone.battery > 0) {
//             randomDrone.battery = Math.max(0, randomDrone.battery - Math.random() * 0.5);
//         }
        
//         // Random direction changes
//         const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
//         if (Math.random() < 0.1) { // 10% chance to change direction
//             randomDrone.direction = directions[Math.floor(Math.random() * directions.length)];
//         }
        
//         // Update the existing card without recreating it
//         updateStreamCardData(randomDrone.sn, randomDrone);
//     }, 5000); // Update every 5 seconds
// }

// // Start simulated updates
// // simulateDataUpdates();
