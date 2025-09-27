
// Dashboard-specific functionality
const recentIncidents = [
    {
        id: 1,
        title: "Drone Collision",
        description: "Alpha-1 collision detected with obstacle during perimeter surveillance",
        timestamp: "2 mins ago",
        status: "critical",
        location: "Sector 7-A"
    },
    {
        id: 2,
        title: "Vehicle Detected",
        description: "Suspicious vehicle approaching northern checkpoint",
        timestamp: "5 mins ago", 
        status: "warning",
        location: "Gate North"
    },
    {
        id: 3,
        title: "Communication Lost",
        description: "Lost contact with Bravo-2 drone during routine patrol",
        timestamp: "8 mins ago",
        status: "warning", 
        location: "Sector 3-B"
    },
    {
        id: 4,
        title: "Battery Alert",
        description: "Foxtrot-6 battery level critical - return to base initiated",
        timestamp: "12 mins ago",
        status: "resolved",
        location: "Sector 5-A"
    },
    {
        id: 5,
        title: "Perimeter Breach",
        description: "Motion detected along eastern perimeter fence",
        timestamp: "15 mins ago",
        status: "resolved",
        location: "East Fence"
    }
];

function getStatusClass(status) {
    switch (status) {
        case 'critical':
            return 'bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 border-red-200 dark:border-red-800';
        case 'warning':
            return 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800';
        case 'resolved':
            return 'bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400 border-green-200 dark:border-green-800';
        default:
            return 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-600';
    }
}

function getStatusIcon(status) {
    switch (status) {
        case 'critical':
            return '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"></path></svg>';
        case 'warning':
            return '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>';
        case 'resolved':
            return '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>';
        default:
            return '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>';
    }
}

function renderRecentIncidents() {
    const container = document.getElementById('recentIncidents');
    if (!container) return;
    
    container.innerHTML = recentIncidents.map(incident => `
        <div class="incident-item cursor-pointer border rounded-lg p-4 transition-colors hover:bg-gray-50 dark:hover:bg-gray-700 ${getStatusClass(incident.status)}" 
             data-incident-id="${incident.id}">
            <div class="flex items-start space-x-3">
                <div class="flex-shrink-0 mt-1">
                    ${getStatusIcon(incident.status)}
                </div>
                <div class="flex-1 min-w-0">
                    <h4 class="text-sm font-semibold truncate">${incident.title}</h4>
                    <p class="text-xs mt-1 text-current opacity-75">${incident.description}</p>
                    <div class="flex items-center justify-between mt-2 text-xs opacity-60">
                        <span>${incident.timestamp}</span>
                        <span>${incident.location}</span>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    // Add click handlers to incidents
    document.querySelectorAll('.incident-item').forEach(item => {
        item.addEventListener('click', function() {
            const incidentId = this.getAttribute('data-incident-id');
            const incident = recentIncidents.find(inc => inc.id == incidentId);
            if (incident) {
                showIncidentDetails(incident);
            }
        });
    });
}

function showIncidentDetails(incident) {
    // Simple alert for now - could be enhanced with a modal
    alert(`Incident Details:\n\nTitle: ${incident.title}\nDescription: ${incident.description}\nLocation: ${incident.location}\nTime: ${incident.timestamp}\nStatus: ${incident.status.toUpperCase()}`);
}

function createDashboardStreamCard(drone, index) {
    const card = document.createElement('div');
    card.className = 'dashboard-stream-card bg-gray-900 rounded-lg overflow-hidden aspect-video relative cursor-pointer border border-gray-700 hover:border-gray-600 transition-all';
    card.setAttribute('data-drone-id', drone.sn);
    
    const isOnline = drone.status === 'online';
    const statusText = isOnline ? 'LIVE' : 'OFFLINE';
    const statusColor = isOnline ? 'green' : 'red';
    
    let videoContent;
    if (isOnline && drone.hasAgoraStream) {
        videoContent = `
            <div class="absolute inset-0 flex items-center justify-center">
                <div class="text-center">
                    <div class="w-8 h-8 mx-auto mb-2 rounded-full bg-green-500 bg-opacity-20 flex items-center justify-center">
                        <div class="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    </div>
                    <p class="text-green-400 text-xs font-medium">Connecting...</p>
                </div>
            </div>
        `;
    } else {
        videoContent = `
            <div class="absolute inset-0 flex items-center justify-center">
                <div class="text-center">
                    <div class="w-8 h-8 mx-auto mb-2 rounded-full bg-red-500 bg-opacity-20 flex items-center justify-center">
                        <div class="status-dot status-offline"></div>
                    </div>
                    <p class="text-gray-400 text-xs">Offline</p>
                </div>
            </div>
        `;
    }
    
    card.innerHTML = `
        ${videoContent}
        <div class="absolute top-2 left-2">
            <span class="bg-${statusColor}-500 bg-opacity-90 text-white px-2 py-1 rounded text-xs font-medium">
                ${statusText}
            </span>
        </div>
        <div class="absolute bottom-2 left-2">
            <span class="bg-black bg-opacity-60 text-white px-2 py-1 rounded text-xs font-medium">
                ${drone.name}
            </span>
        </div>
    `;
    
    // Add click handler to open feeds page
    card.addEventListener('click', () => {
        window.location.href = 'index.html';
    });
    
    return card;
}

function renderDashboardStreamGrid() {
    const container = document.getElementById('dashboardStreamGrid');
    if (!container) return;
    
    container.innerHTML = '';
    feedData.forEach((drone, index) => {
        const card = createDashboardStreamCard(drone, index);
        container.appendChild(card);
    });
}

function animateMetrics() {
    // Animate numbers counting up
    const metrics = [
        { id: 'activeIncidents', target: 21 },
        { id: 'threatsDetected', target: 0 },
        { id: 'assetsOnline', target: 19 },
        { id: 'operationalEfficiency', target: 0, suffix: '%' },
        { id: 'criticalIncidents', target: 1 },
        { id: 'totalAssets', target: 8 }
    ];
    
    metrics.forEach(metric => {
        const element = document.getElementById(metric.id);
        if (element && metric.id !== 'avgResponseTime') {
            let current = 0;
            const increment = metric.target / 20; // 20 steps
            const timer = setInterval(() => {
                current += increment;
                if (current >= metric.target) {
                    current = metric.target;
                    clearInterval(timer);
                }
                element.textContent = Math.floor(current) + (metric.suffix || '');
            }, 50);
        }
    });
    
    // Special handling for response time
    const responseTimeEl = document.getElementById('avgResponseTime');
    if (responseTimeEl) {
        let current = 0;
        const target = 2.7;
        const increment = target / 20;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            responseTimeEl.textContent = current.toFixed(1) + 's';
        }, 50);
    }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on the dashboard page
    if (document.getElementById('dashboardStreamGrid')) {
        renderDashboardStreamGrid();
        renderRecentIncidents();
        
        // Animate metrics after a short delay
        setTimeout(animateMetrics, 500);
        
        // Add metric card hover effects
        document.querySelectorAll('.metric-card').forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-4px)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });
    }
});
