    // Punjab Bus Tracking App - JavaScript
const stops = {
    'SM01': { name: 'Bathinda Bus Stand', lat: 30.2110, lng: 74.9455 },
    'sd00': { name: 'Civil Hospital', lat: 30.2130, lng: 74.9470 },
    'sd01': { name: 'Rose Garden', lat: 30.2150, lng: 74.9490 },
    'sd02': { name: 'Thermal Plant', lat: 30.2170, lng: 74.9510 },
    'sd03': { name: 'Maiser Khana', lat: 30.2190, lng: 74.9530 },
    'sd04': { name: 'Govt College', lat: 30.2210, lng: 74.9550 },
    'SM02': { name: 'Rampura Market', lat: 30.2230, lng: 74.9570 }
};

class PunBusApp {
    constructor() {
        this.busData = {
            "busData": [
                {"bus_id": "BUS001", "route_id": "R123", "stop_id": "SM01", "stop_name": "Bathinda Bus Stand", "stop_sequence": 1, "current_location": "", "crowd_level": "SEATS_AVAILABLE"},
                {"bus_id": "BUS001", "route_id": "R123", "stop_id": "sd00", "stop_name": "Civil Hospital", "stop_sequence": 2, "current_location": "Civil Hospital", "crowd_level": "SEATS_AVAILABLE"},
                {"bus_id": "BUS001", "route_id": "R123", "stop_id": "sd01", "stop_name": "Rose Garden", "stop_sequence": 3, "current_location": "", "crowd_level": "LESS"},
                {"bus_id": "BUS001", "route_id": "R123", "stop_id": "sd02", "stop_name": "Thermal Plant", "stop_sequence": 4, "current_location": "", "crowd_level": "SEATS_AVAILABLE"},
                {"bus_id": "BUS001", "route_id": "R123", "stop_id": "sd03", "stop_name": "Maiser Khana", "stop_sequence": 5, "current_location": "", "crowd_level": "MORE"},
                {"bus_id": "BUS001", "route_id": "R123", "stop_id": "sd04", "stop_name": "Govt College", "stop_sequence": 6, "current_location": "", "crowd_level": "LESS"},
                {"bus_id": "BUS001", "route_id": "R123", "stop_id": "SM02", "stop_name": "Rampura Market", "stop_sequence": 7, "current_location": "", "crowd_level": "LESS"},
                {"bus_id": "BUS002", "route_id": "R123", "stop_id": "SM01", "stop_name": "Bathinda Bus Stand", "stop_sequence": 1, "current_location": "Bathinda Bus Stand", "crowd_level": "SEATS_AVAILABLE"},

                {"bus_id": "BUS003", "route_id": "R124", "stop_id": "SM01", "stop_name": "Ludhiana Railway Station", "stop_sequence": 1, "current_location": "", "crowd_level": "MORE"},
                {"bus_id": "BUS003", "route_id": "R124", "stop_id": "sd00", "stop_name": "PAU University", "stop_sequence": 2, "current_location": "PAU University", "crowd_level": "MODERATE"},
                {"bus_id": "BUS003", "route_id": "R124", "stop_id": "SM02", "stop_name": "Moga Bus Stand", "stop_sequence": 3, "current_location": "", "crowd_level": "LESS"},
                {"bus_id": "BUS004", "route_id": "R125", "stop_id": "SM01", "stop_name": "Golden Temple", "stop_sequence": 1, "current_location": "", "crowd_level": "MORE"},
                {"bus_id": "BUS004", "route_id": "R125", "stop_id": "sd00", "stop_name": "Hall Gate", "stop_sequence": 2, "current_location": "", "crowd_level": "MODERATE"},
                {"bus_id": "BUS004", "route_id": "R125", "stop_id": "sd01", "stop_name": "Company Bagh", "stop_sequence": 3, "current_location": "Company Bagh", "crowd_level": "LESS"},
                {"bus_id": "BUS004", "route_id": "R125", "stop_id": "sd02", "stop_name": "Kapurthala Road", "stop_sequence": 4, "current_location": "", "crowd_level": "MODERATE"},
                {"bus_id": "BUS004", "route_id": "R125", "stop_id": "SM02", "stop_name": "Jalandhar Bus Stand", "stop_sequence": 5, "current_location": "", "crowd_level": "MORE"}
            ],
            "routes": [
                {"route_id": "R123", "route_name": "Bathinda - Rampura", "cities": ["Bathinda"]},
                {"route_id": "R124", "route_name": "Ludhiana - Moga", "cities": ["Ludhiana", "Moga"]},
                {"route_id": "R125", "route_name": "Amritsar - Jalandhar", "cities": ["Amritsar", "Jalandhar"]}
            ],
            "cities": ["Ludhiana", "Jalandhar", "Amritsar", "Bathinda", "Patiala", "Moga"],
            "languages": ["English", "हिंदी", "ਪੰਜਾਬੀ"],
            "currentBusPositions": {
                "BUS001": {"current_stop": "Civil Hospital", "next_stop": "Rose Garden", "eta": "8 mins", "crowd": "Low"},
                "BUS002": {"current_stop": "Bathinda Bus Stand", "next_stop": "Rampura Market", "eta": "25 mins", "crowd": "Low"},
                "BUS003": {"current_stop": "PAU University", "next_stop": "Moga Bus Stand", "eta": "12 mins", "crowd": "Moderate"},
                "BUS004": {"current_stop": "Company Bagh", "next_stop": "Kapurthala Road", "eta": "6 mins", "crowd": "Low"}
            }
        };

        this.routeToBus = {
            'R123': 'BUS001',
            'R124': 'BUS002',
            'R125': 'BUS003'
        };

        this.busToRoute = {
            'BUS001': 'R123',
            'BUS002': 'R124',
            'BUS003': 'R125'
        };

        this.currentMode = 'passenger';
        this.currentBusId = null;
        this.refreshInterval = null;
        this.crowdHistory = [];
        this.issueHistory = [];
        this.tripStatus = {
            active: false,
            startTime: null,
            currentLocation: 'Not Started'
        };

        this.backendData = [];  // Store real-time backend data

        this.init();
    }
    init() {
        this.setupEventListeners();
        this.setupNavigation();
        this.startAutoRefresh();
        this.updateTripStatusDisplay();
    }

    setupEventListeners() {
        // Mode toggle
        const modeToggle = document.getElementById('modeToggle');
        if (modeToggle) {
            modeToggle.addEventListener('change', (e) => {
                this.toggleMode(e.target.checked);
            });
        }

        // Search functionality
        const searchInput = document.getElementById('searchInput');
        const searchBtn = document.getElementById('searchBtn');
        
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.handleSearch(e.target.value);
            });
        }
        
        if (searchBtn) {
            searchBtn.addEventListener('click', () => {
                this.handleSearch(searchInput.value);
            });
        }

        // City buttons
        document.querySelectorAll('.city-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.handleCitySelection(e.target.dataset.city);
            });
        });

        // Bus selectors for passenger app
        const trackingBusSelect = document.getElementById('trackingBusSelect');
        if (trackingBusSelect) {
            trackingBusSelect.addEventListener('change', (e) => {
                this.updateLiveTracking(e.target.value);
            });
        }

        const nextStopBusSelect = document.getElementById('nextStopBusSelect');
        if (nextStopBusSelect) {
            nextStopBusSelect.addEventListener('change', (e) => {
                this.updateNextStops(e.target.value);
            });
        }

        // Driver actions
        this.setupDriverEventListeners();
    }

    setupDriverEventListeners() {
        const startTripBtn = document.getElementById('startTripBtn');
        if (startTripBtn) {
            startTripBtn.addEventListener('click', () => {
                this.startTrip();
            });
        }

        const endTripBtn = document.getElementById('endTripBtn');
        if (endTripBtn) {
            endTripBtn.addEventListener('click', () => {
                this.endTrip();
            });
        }

        const updateLocationBtn = document.getElementById('updateLocationBtn');
        if (updateLocationBtn) {
            updateLocationBtn.addEventListener('click', () => {
                this.updateLocation();
            });
        }

        const crowdReportBtn = document.getElementById('crowdReportBtn');
        if (crowdReportBtn) {
            crowdReportBtn.addEventListener('click', () => {
                this.showDriverScreen('crowdReportingScreen');
            });
        }

        // Crowd reporting
        document.querySelectorAll('.crowd-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.reportCrowdLevel(e.target.dataset.crowd);
            });
        });

        const crowdBusSelect = document.getElementById('crowdBusSelect');
        if (crowdBusSelect) {
            crowdBusSelect.addEventListener('change', (e) => {
                this.updateCrowdCurrentLocation(e.target.value);
            });
        }

        // Issue reporting
        const submitIssueBtn = document.getElementById('submitIssueBtn');
        if (submitIssueBtn) {
            submitIssueBtn.addEventListener('click', () => {
                this.submitIssueReport();
            });
        }
    }

    setupNavigation() {
        // Passenger navigation
        document.querySelectorAll('.passenger-nav .nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const screenId = e.currentTarget.dataset.screen;
                this.showPassengerScreen(screenId);
                this.updateNavigation(e.currentTarget, '.passenger-nav');
            });
        });

        // Driver navigation
        document.querySelectorAll('.driver-nav .nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const screenId = e.currentTarget.dataset.screen;
                this.showDriverScreen(screenId);
                this.updateNavigation(e.currentTarget, '.driver-nav');
            });
        });
    }

    toggleMode(isDriverMode) {
        this.currentMode = isDriverMode ? 'driver' : 'passenger';
        
        const passengerApp = document.getElementById('passengerApp');
        const driverApp = document.getElementById('driverApp');
        
        if (isDriverMode) {
            passengerApp.classList.remove('active');
            driverApp.classList.add('active');
            this.showDriverScreen('adminHomeScreen');
        } else {
            driverApp.classList.remove('active');
            passengerApp.classList.add('active');
            this.showPassengerScreen('homeScreen');
        }
    }

    showPassengerScreen(screenId) {
        // Hide all passenger screens
        document.querySelectorAll('#passengerApp .screen').forEach(screen => {
            screen.classList.remove('active');
        });

        // Show selected screen
        const targetScreen = document.getElementById(screenId);
        if (targetScreen) {
            targetScreen.classList.add('active');
        }
    }

    showDriverScreen(screenId) {
        // Hide all driver screens
        document.querySelectorAll('#driverApp .screen').forEach(screen => {
            screen.classList.remove('active');
        });

        // Show selected screen
        const targetScreen = document.getElementById(screenId);
        if (targetScreen) {
            targetScreen.classList.add('active');
        }
    }

    updateNavigation(activeBtn, navSelector) {
        document.querySelectorAll(`${navSelector} .nav-btn`).forEach(btn => {
            btn.classList.remove('active');
        });
        activeBtn.classList.add('active');
    }

    async handleSearch(query) {
        const searchResults = document.getElementById('searchResults');
        const cityResults = document.getElementById('cityResults');
        
        // Hide city results when searching
        if (cityResults) {
            cityResults.classList.add('hidden');
        }
        
        if (!query.trim()) {
            if (searchResults) {
                searchResults.classList.add('hidden');
            }
            return;
        }

        // Fetch latest backend data for real-time active buses
        fetchBusDataFromBackend();

        // Wait a bit for backendData to update
        await new Promise(resolve => setTimeout(resolve, 500));

        const stopId = this.getStopIdByName(query);
        if (!stopId) {
            if (searchResults) {
                searchResults.innerHTML = '<div class="search-result-item">No stop found for this destination.</div>';
                searchResults.classList.remove('hidden');
            }
            return;
        }

        const results = this.getBusesForDestination(stopId);
        this.displayBusResults(results);
        if (searchResults) {
            searchResults.classList.remove('hidden');
        }
    }

    getStopIdByName(stopName) {
        for (const [stopId, stopInfo] of Object.entries(stops)) {
            if (stopInfo.name.toLowerCase() === stopName.toLowerCase()) {
                return stopId;
            }
        }
        return null;
    }

    getBusesForDestination(stopId) {
        const results = [];
        const uniqueBuses = new Set();

        // Find routes that include this stop
        const routesWithStop = [...new Set(this.busData.busData.filter(item => item.stop_id === stopId).map(item => item.route_id))];

        routesWithStop.forEach(routeId => {
            const route = this.busData.routes.find(r => r.route_id === routeId);
            if (!route) return;

            // Get buses for this route from backend data (active trips)
            const activeBuses = this.backendData.filter(trip => 
                trip.route_id === routeId && 
                trip.start_time && trip.start_time.trim() !== '' && 
                (!trip.end_time || trip.end_time.trim() === '')
            ).map(trip => trip.bus_id);

            activeBuses.forEach(busId => {
                if (!uniqueBuses.has(busId)) {
                    uniqueBuses.add(busId);
                    const cost = this.calculateCost(busId, stopId);
                    results.push({
                        bus_id: busId,
                        route_id: routeId,
                        route_name: route.route_name,
                        cost: cost,
                        status: 'Active',
                        crowd: this.busData.currentBusPositions[busId]?.crowd || 'Unknown'
                    });
                }
            });
        });

        return results;
    }

    calculateCost(busId, destinationStopId) {
        const routeId = this.busToRoute[busId];
        const baseFares = { 'R123': 100, 'R124': 80, 'R125': 120 };
        const baseFare = baseFares[routeId] || 100;
        const stopSequence = this.busData.busData.find(item => item.bus_id === busId && item.stop_id === destinationStopId)?.stop_sequence || 1;
        const perStopFare = 20;
        return baseFare + (stopSequence - 1) * perStopFare;
    }

    displayBusResults(results) {
        const busListContainer = document.getElementById('busListContainer');
        if (!busListContainer) return;

        if (results.length === 0) {
            busListContainer.innerHTML = '<div class="search-result-item">No active buses available for this destination.</div>';
            return;
        }

        const html = results.map(bus => `
            <div class="bus-card" data-bus-id="${bus.bus_id}" style="background: #fff; border: 1px solid #ddd; border-radius: 8px; padding: 1rem; margin: 0.5rem 0; cursor: pointer;">
                <h4>${bus.bus_id} - ${bus.route_name}</h4>
                <p>Cost: ₹${bus.cost}</p>
                <p>Status: ${bus.status} | Crowd: ${bus.crowd}</p>
            </div>
        `).join('');

        busListContainer.innerHTML = html;

        // Add click handlers for bus selection
        document.querySelectorAll('.bus-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const busId = e.currentTarget.dataset.busId;
                this.selectBus(busId);
            });
        });
    }

    selectBus(busId) {
        this.currentBusId = busId;
        this.showPassengerScreen('liveTrackingScreen');
        this.updateLiveTracking(busId);
    }

    handleCitySelection(city) {
        const cityResults = document.getElementById('cityResults');
        const searchResults = document.getElementById('searchResults');
        
        // Hide search results
        if (searchResults) {
            searchResults.classList.add('hidden');
        }
        
        const routes = this.getRoutesForCity(city);
        this.displayCityResults(city, routes);
        if (cityResults) {
            cityResults.classList.remove('hidden');
        }
    }

    getRoutesForCity(city) {
        return this.busData.routes.filter(route => 
            route.cities.includes(city)
        ).map(route => ({
            ...route,
            buses: this.getBusesForRoute(route.route_id)
        }));
    }

    getBusesForRoute(routeId) {
        const buses = new Set();
        this.busData.busData.forEach(item => {
            if (item.route_id === routeId) {
                buses.add(item.bus_id);
            }
        });
        return Array.from(buses);
    }

    displayCityResults(city, routes) {
        const cityResults = document.getElementById('cityResults');
        if (!cityResults) return;
        
        if (routes.length === 0) {
            cityResults.innerHTML = `<h3>Routes in ${city}</h3><p>No routes found for ${city}.</p>`;
            return;
        }

        const html = `
            <h3>Routes in ${city}</h3>
            ${routes.map(route => `
                <div class="search-result-item">
                    <div class="result-route">${route.route_name}</div>
                    <div class="result-buses">Available Buses: ${route.buses.join(', ')}</div>
                </div>
            `).join('')}
        `;

        cityResults.innerHTML = html;
    }

    async updateLiveTracking(busId) {
        const liveStatus = document.getElementById('liveStatus');
        
        if (!busId || !liveStatus) {
            if (liveStatus) {
                liveStatus.classList.add('hidden');
            }
            return;
        }

        // Fetch latest data
        fetchBusDataFromBackend();
        await new Promise(resolve => setTimeout(resolve, 500));

        // Get active trip for this bus
        const today = new Date().toISOString().slice(0, 10);
        const activeTrip = this.backendData.find(trip => 
            trip.bus_id === busId && 
            normalizeDate(trip.trip_date) === today &&
            trip.start_time && trip.start_time.trim() !== '' &&
            (!trip.end_time || trip.end_time.trim() === '')
        );

        if (!activeTrip) {
            liveStatus.classList.add('hidden');
            return;
        }

        const currentTime = new Date().toLocaleTimeString('en-IN', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });

        const selectedBusId = document.getElementById('selectedBusId');
        const currentStop = document.getElementById('currentStop');
        const nextStop = document.getElementById('nextStop');
        const eta = document.getElementById('eta');
        const lastUpdated = document.getElementById('lastUpdated');
        const crowdLevel = document.getElementById('crowdLevel');
        const emergencyDisplay = document.getElementById('emergencyDisplay');
        const emergencyStatus = document.getElementById('emergencyStatus');

        if (selectedBusId) selectedBusId.textContent = busId;
        if (lastUpdated) lastUpdated.textContent = currentTime;
        
        // Determine current/next stop from stop times
        const stopOrder = ['SM01', 'sd00', 'sd01', 'sd02', 'sd03', 'sd04', 'SM02'];
        let currentStopName = 'Unknown';
        let nextStopName = 'Unknown';
        let etaTime = 'N/A';
        let currentIndex = -1;

        stopOrder.forEach((stopId, index) => {
            const time = activeTrip[stopId];
            if (time && time.trim() !== '' && currentIndex === -1) {
                currentIndex = index;
                currentStopName = stops[stopId]?.name || stopId;
            }
        });

        if (currentIndex > -1 && currentIndex < stopOrder.length - 1) {
            const nextId = stopOrder[currentIndex + 1];
            nextStopName = stops[nextId]?.name || nextId;
            // Simple ETA: assume 5 min per stop
            etaTime = '5 mins';
        }

        if (currentStop) currentStop.textContent = currentStopName;
        if (nextStop) nextStop.textContent = nextStopName;
        if (eta) eta.textContent = etaTime;
        
        if (crowdLevel) {
            const crowd = activeTrip.crowd_lev || 'SEATS_AVAILABLE';
            crowdLevel.textContent = this.formatCrowdLevel(crowd);
            crowdLevel.className = 'status-value crowd-indicator ' + this.getCrowdClass(crowd);
        }

        // Emergency
        if (emergencyDisplay && emergencyStatus) {
            const emergency = activeTrip.emergency || 'NONE';
            if (emergency !== 'NONE') {
                emergencyStatus.textContent = emergency;
                emergencyDisplay.style.display = 'block';
                emergencyStatus.className = 'status-value emergency-indicator high';
            } else {
                emergencyDisplay.style.display = 'none';
            }
        }

        liveStatus.classList.remove('hidden');

        // Update real-time updates section
        this.updateBusUpdates(busId, activeTrip);

        // Update map
        this.updateMap(busId);
    }

    updateBusUpdates(busId, trip) {
        const updatesList = document.getElementById('busUpdatesList');
        if (!updatesList) return;

        const updates = [
            { label: 'Start Time', value: trip.start_time || 'N/A' },
            { label: 'Crowd Level', value: this.formatCrowdLevel(trip.crowd_lev) },
            { label: 'Emergency Status', value: trip.emergency || 'None' },
            { label: 'Driver ID', value: trip.driver_id || 'N/A' }
        ];

        const html = updates.map(update => `
            <div class="update-item">
                <span class="update-label">${update.label}:</span>
                <span class="update-value">${update.value}</span>
            </div>
        `).join('');

        updatesList.innerHTML = html;
    }

    updateMap(busId) {
        const mapContainer = document.getElementById('map');
        if (!mapContainer) return;

        // Clear existing map if any
        if (window.busMap) {
            window.busMap.remove();
        }

        // Initialize map centered on Punjab
        window.busMap = L.map('map').setView([30.2170, 74.9510], 13);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
        }).addTo(window.busMap);

        const busPosition = this.busData.currentBusPositions[busId];
        if (!busPosition) return;

        const currentLocation = busPosition.current_stop;

        // Add markers for stops
        const routeStops = ['SM01', 'sd00', 'sd01', 'sd02', 'sd03', 'sd04', 'SM02'];
        routeStops.forEach(stopId => {
            if (stops[stopId]) {
                const stop = stops[stopId];
                const marker = L.marker([stop.lat, stop.lng]).addTo(window.busMap);
                marker.bindPopup(stop.name);

                // If current location matches, highlight
                if (currentLocation === stop.name) {
                    marker.setIcon(L.icon({
                        iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
                        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
                        iconSize: [25, 41],
                        iconAnchor: [12, 41],
                        popupAnchor: [1, -34],
                        shadowSize: [41, 41]
                    }));
                    marker.bindPopup('Current Location: ' + stop.name).openPopup();
                }
            }
        });
    }

    updateNextStops(busId) {
        const stopsTimeline = document.getElementById('stopsTimeline');
        
        if (!busId || !stopsTimeline) {
            if (stopsTimeline) {
                stopsTimeline.classList.add('hidden');
            }
            return;
        }

        const busStops = this.busData.busData.filter(item => item.bus_id === busId)
            .sort((a, b) => a.stop_sequence - b.stop_sequence);
        
        const currentPosition = this.busData.currentBusPositions[busId];
        const currentStopIndex = busStops.findIndex(stop => stop.stop_name === currentPosition.current_stop);

        const html = busStops.map((stop, index) => {
            const isCurrent = stop.stop_name === currentPosition.current_stop;
            const eta = this.calculateETA(index, currentStopIndex);
            
            return `
                <div class="timeline-item ${isCurrent ? 'current' : ''}">
                    <div class="timeline-stop">
                        <div class="timeline-name">${stop.stop_name}</div>
                        <div class="timeline-eta">${eta}</div>
                    </div>
                    <div class="timeline-crowd crowd-indicator ${this.getCrowdClass(stop.crowd_level)}">
                        ${this.formatCrowdLevel(stop.crowd_level)}
                    </div>
                </div>
            `;
        }).join('');

        stopsTimeline.innerHTML = html;
        stopsTimeline.classList.remove('hidden');
    }

    calculateETA(stopIndex, currentIndex) {
        if (stopIndex < currentIndex) return 'Passed';
        if (stopIndex === currentIndex) return 'Current Stop';
        
        const timeDiff = (stopIndex - currentIndex) * 5; // 5 minutes per stop
        return `${timeDiff} mins`;
    }

    getCrowdClass(crowdLevel) {
        const crowdMap = {
            'Low': 'low',
            'LESS': 'low',
            'SEATS_AVAILABLE': 'low',
            'Moderate': 'moderate',
            'MODERATE': 'moderate',
            'High': 'high',
            'MORE': 'high'
        };
        return crowdMap[crowdLevel] || 'low';
    }

    formatCrowdLevel(level) {
        const formatMap = {
            'SEATS_AVAILABLE': 'Seats Available',
            'LESS': 'Low',
            'MODERATE': 'Moderate',
            'MORE': 'High'
        };
        return formatMap[level] || level;
    }

    // Driver Functions
    startTrip() {
        const driverId = document.getElementById('driverId')?.value;
        const routeId = document.getElementById('routeId')?.value;
        const busId = this.routeToBus[routeId] || 'BUS001';

        if (!driverId || !routeId) {
            this.showNotification('Please enter Driver ID and Route ID first!', 'error');
            return;
        }

        this.currentBusId = busId;

        const updateData = {
            action: 'start_trip',
            trip_date: new Date().toISOString().slice(0, 10),
            bus_id: busId,
            route_id: routeId,
            driver_id: driverId
        };

        sendBusUpdateToBackend(updateData).then(data => {
            if (data.success) {
                this.tripStatus.active = true;
                this.tripStatus.startTime = new Date().toLocaleTimeString('en-IN');
                this.tripStatus.currentLocation = 'Trip Started';
                this.updateTripStatusDisplay();
                // Immediate sync after start
                fetchBusDataFromBackend();
            }
        });
    }

    endTrip() {
        const driverId = document.getElementById('driverId')?.value;
        const routeId = document.getElementById('routeId')?.value;
        const busId = this.currentBusId || 'BUS001';

        if (!driverId || !routeId || !busId) {
            this.showNotification('Please start a trip first!', 'error');
            return;
        }

        const updateData = {
            action: 'end_trip',
            trip_date: new Date().toISOString().slice(0, 10),
            bus_id: busId,
            route_id: routeId,
            driver_id: driverId
        };

        sendBusUpdateToBackend(updateData).then(data => {
            if (data.success) {
                this.tripStatus.active = false;
                this.tripStatus.startTime = null;
                this.tripStatus.currentLocation = 'Trip Ended';
                this.updateTripStatusDisplay();
                this.currentBusId = null;
            }
        });
    }

    updateLocation() {
        if (!this.tripStatus.active) {
            this.showNotification('Please start a trip first!', 'error');
            return;
        }
        
        // Simulate location update
        const locations = ['Bus Stand', 'Civil Hospital', 'Rose Garden', 'Thermal Plant'];
        const randomLocation = locations[Math.floor(Math.random() * locations.length)];
        
        this.tripStatus.currentLocation = randomLocation;
        this.updateTripStatusDisplay();
        this.showNotification(`Location updated to: ${randomLocation}`, 'success');
    }

    updateTripStatusDisplay() {
        const tripStatus = document.getElementById('tripStatus');
        const driverLocation = document.getElementById('driverLocation');
        const tripStartTime = document.getElementById('tripStartTime');

        if (tripStatus) {
            tripStatus.textContent = this.tripStatus.active ? 'Active' : 'Inactive';
        }
        if (driverLocation) {
            driverLocation.textContent = this.tripStatus.currentLocation;
        }
        if (tripStartTime) {
            tripStartTime.textContent = this.tripStatus.startTime || '-';
        }
    }

    updateCrowdCurrentLocation(busId) {
        const locationElement = document.getElementById('crowdCurrentLocation');
        if (!locationElement) return;
        
        if (!busId) {
            locationElement.textContent = 'Select bus first';
            return;
        }
        
        const busPosition = this.busData.currentBusPositions[busId];
        locationElement.textContent = busPosition ? busPosition.current_stop : 'Unknown';
    }

    reportCrowdLevel(crowdLevel) {
        const busId = document.getElementById('crowdBusSelect')?.value;
        if (!busId) {
            this.showNotification('Please select a bus first!', 'error');
            return;
        }

        const routeId = this.busToRoute[busId] || 'R123';

        const updateData = {
            action: 'crowd_report',
            trip_date: new Date().toISOString().slice(0, 10),
            bus_id: busId,
            route_id: routeId,
            crowd_lev: crowdLevel
        };
        
        sendBusUpdateToBackend(updateData);

        const report = {
            busId: busId,
            crowdLevel: crowdLevel,
            time: new Date().toLocaleTimeString('en-IN'),
            location: this.busData.currentBusPositions[busId]?.current_stop || 'Unknown'
        };

        this.crowdHistory.unshift(report);
        if (this.crowdHistory.length > 5) {
            this.crowdHistory = this.crowdHistory.slice(0, 5);
        }

        this.updateCrowdHistory();
        
        // Update bus data
        if (this.busData.currentBusPositions[busId]) {
            this.busData.currentBusPositions[busId].crowd = this.formatCrowdLevel(crowdLevel);
        }
    }

    updateCrowdHistory() {
        const historyElement = document.getElementById('crowdHistory');
        if (!historyElement) return;
        
        if (this.crowdHistory.length === 0) {
            historyElement.innerHTML = '<p class="no-reports">No recent reports</p>';
            return;
        }

        const html = this.crowdHistory.map(report => `
            <div class="history-item">
                <div class="history-content">
                    <div class="history-action">${report.busId} - ${this.formatCrowdLevel(report.crowdLevel)}</div>
                    <div class="history-time">${report.location} at ${report.time}</div>
                </div>
            </div>
        `).join('');

        historyElement.innerHTML = html;
    }

    submitIssueReport() {
        const busId = document.getElementById('issueBusSelect')?.value;
        const issueType = document.getElementById('issueTypeSelect')?.value;
        const priority = document.getElementById('prioritySelect')?.value;
        const description = document.getElementById('issueDescription')?.value;

        if (!busId || !issueType) {
            this.showNotification('Please fill all required fields!', 'error');
            return;
        }

        const routeId = this.busToRoute[busId] || 'R123';

        const updateData = {
            action: 'issue_report',
            trip_date: new Date().toISOString().slice(0, 10),
            bus_id: busId,
            route_id: routeId,
            emergency: issueType
        };
        
        sendBusUpdateToBackend(updateData);

        const report = {
            busId: busId,
            issueType: issueType,
            priority: priority,
            description: description,
            time: new Date().toLocaleTimeString('en-IN')
        };

        this.issueHistory.unshift(report);
        if (this.issueHistory.length > 5) {
            this.issueHistory = this.issueHistory.slice(0, 5);
        }

        this.updateIssueHistory();
        this.clearIssueForm();
    }

    clearIssueForm() {
        const issueBusSelect = document.getElementById('issueBusSelect');
        const issueTypeSelect = document.getElementById('issueTypeSelect');
        const prioritySelect = document.getElementById('prioritySelect');
        const issueDescription = document.getElementById('issueDescription');

        if (issueBusSelect) issueBusSelect.value = '';
        if (issueTypeSelect) issueTypeSelect.value = '';
        if (prioritySelect) prioritySelect.value = 'Low';
        if (issueDescription) issueDescription.value = '';
    }

    updateIssueHistory() {
        const historyElement = document.getElementById('issueHistory');
        if (!historyElement) return;
        
        if (this.issueHistory.length === 0) {
            historyElement.innerHTML = '<p class="no-reports">No recent reports</p>';
            return;
        }

        const html = this.issueHistory.map(report => `
            <div class="history-item">
                <div class="history-content">
                    <div class="history-action">${report.busId} - ${report.issueType.replace('_', ' ')}</div>
                    <div class="history-time">${report.priority} Priority • ${report.time}</div>
                </div>
            </div>
        `).join('');

        historyElement.innerHTML = html;
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.textContent = message;
        
        // Style the notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '12px 16px',
            borderRadius: '8px',
            color: 'white',
            fontWeight: '500',
            zIndex: '1000',
            maxWidth: '300px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
        });

        // Set background color based on type
        const colors = {
            success: '#10b981',
            error: '#ef4444',
            warning: '#f59e0b',
            info: '#3b82f6'
        };
        notification.style.backgroundColor = colors[type] || colors.info;

        // Add to page
        document.body.appendChild(notification);

        // Remove after 3 seconds
        setTimeout(() => {
            if (notification && notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 3000);
    }

    startAutoRefresh() {
        // Refresh live tracking every 10 seconds
        this.refreshInterval = setInterval(() => {
            const trackingBusSelect = document.getElementById('trackingBusSelect');
            const liveStatus = document.getElementById('liveStatus');
            if (trackingBusSelect && trackingBusSelect.value && liveStatus && !liveStatus.classList.contains('hidden')) {
                this.simulateRealTimeUpdate();
                this.updateLiveTracking(trackingBusSelect.value);
            }
        }, 10000);
    }

    simulateRealTimeUpdate() {
        // Simulate bus movement and crowd changes
        Object.keys(this.busData.currentBusPositions).forEach(busId => {
            const position = this.busData.currentBusPositions[busId];
            
            // Randomly update ETA (simulate movement)
            const currentEta = parseInt(position.eta);
            if (currentEta > 1) {
                position.eta = `${currentEta - 1} mins`;
            }
            
            // Occasionally change crowd level
            if (Math.random() < 0.1) { // 10% chance
                const levels = ['Low', 'Moderate', 'High'];
                position.crowd = levels[Math.floor(Math.random() * levels.length)];
            }
        });
    }

    destroy() {
        if (this.refreshInterval) {
            clearInterval(this.refreshInterval);
        }
    }
}

// --- Backend Integration for Real-Time Updates ---
function sendBusUpdateToBackend(updateData) {
    return fetch('http://localhost:5000/update_bus', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updateData)
    })
    .then(res => res.json())
    .then(data => {
        console.log('Update sent to backend:', data);
        if (data.success) {
            // Show success notification
            showNotification(`Update successful: ${data.action || 'Data updated'}`, 'success');
            // Refetch data to sync UI
            fetchBusDataFromBackend();
        } else {
            showNotification(`Update failed: ${data.error}`, 'error');
        }
        return data;
    })
    .catch(err => {
        console.error('Failed to send update to backend:', err);
        showNotification('Failed to connect to backend server', 'error');
        return {success: false, error: err.message};
    });
}

// Function to fetch current bus data from backend
function fetchBusDataFromBackend() {
    fetch('http://localhost:5000/get_bus_data')
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            console.log('Bus data fetched:', data.data);
            // Update the app with real data from backend
            updateAppWithBackendData(data.data);
        } else {
            console.error('Failed to fetch bus data:', data.error);
        }
    })
    .catch(err => {
        console.error('Failed to fetch bus data:', err);
    });
}

// Helper function to normalize date string to YYYY-MM-DD
function normalizeDate(dateStr) {
    if (!dateStr) return '';
    
    // If already YYYY-MM-DD
    if (dateStr.length === 10 && dateStr.includes('-') && parseInt(dateStr.split('-')[0]) > 1900) {
        return dateStr;
    }
    
    // Handle DD-MM-YYYY
    const parts = dateStr.split('-');
    if (parts.length === 3) {
        return `${parts[2]}-${parts[1]}-${parts[0]}`;
    }
    
    return dateStr;
}

// Helper function to parse datetime string (date + time) to Date object
function parseDateTime(dateTimeStr) {
    if (!dateTimeStr) return new Date(0);
    
    const parts = dateTimeStr.split(' ');
    const datePart = parts[0];
    const timePart = parts[1] || '00:00:00';
    
    let date;
    const normDate = normalizeDate(datePart);
    if (normDate) {
        date = new Date(normDate + ' ' + timePart);
    } else {
        date = new Date(dateTimeStr);
    }
    
    return date;
}

function updateAppWithBackendData(backendData) {
    if (window.punBusApp) {
        window.punBusApp.backendData = backendData;

        // Update current bus positions crowd from backend
        backendData.forEach(trip => {
            if (window.punBusApp.busData.currentBusPositions[trip.bus_id]) {
                window.punBusApp.busData.currentBusPositions[trip.bus_id].crowd = trip.crowd_lev;
            }
        });

        // Sync trip status with backend data for current bus (driver mode)
        if (window.punBusApp.currentBusId) {
            const busId = window.punBusApp.currentBusId;
            const today = new Date().toISOString().slice(0, 10);
            
            // Prioritize today's trips (normalize dates for comparison)
            let todayTrips = backendData.filter(trip => {
                const normDate = normalizeDate(trip.trip_date);
                return trip.bus_id === busId && normDate === today;
            });
            let latestTrip;
            
            if (todayTrips.length > 0) {
                // Sort today's trips by start_time descending
                latestTrip = todayTrips
                    .sort((a, b) => {
                        const timeA = a.start_time || '00:00:00';
                        const timeB = b.start_time || '00:00:00';
                        const dateA = new Date(today + ' ' + timeA);
                        const dateB = new Date(today + ' ' + timeB);
                        return dateB - dateA;
                    })[0];
            } else {
                // Fallback to latest overall trip for the bus
                latestTrip = backendData.filter(trip => trip.bus_id === busId)
                    .sort((a, b) => {
                        const dateTimeA = parseDateTime(a.trip_date + ' ' + (a.start_time || '00:00:00'));
                        const dateTimeB = parseDateTime(b.trip_date + ' ' + (b.start_time || '00:00:00'));
                        return dateTimeB - dateTimeA;
                    })[0];
            }

            if (latestTrip) {
                if (latestTrip.end_time && latestTrip.end_time.trim() !== '') {
                    // Trip has ended
                    window.punBusApp.tripStatus.active = false;
                    window.punBusApp.tripStatus.startTime = latestTrip.start_time || null;
                    window.punBusApp.tripStatus.currentLocation = 'Trip Ended';
                } else if (latestTrip.start_time && latestTrip.start_time.trim() !== '') {
                    // Trip is active
                    window.punBusApp.tripStatus.active = true;
                    window.punBusApp.tripStatus.startTime = latestTrip.start_time;
                    window.punBusApp.tripStatus.currentLocation = 'Trip Started';
                } else {
                    // No active trip
                    window.punBusApp.tripStatus.active = false;
                    window.punBusApp.tripStatus.startTime = null;
                    window.punBusApp.tripStatus.currentLocation = 'Not Started';
                }
                window.punBusApp.updateTripStatusDisplay();
            }
        }

        // Trigger UI refresh for active screens
        const trackingBusSelect = document.getElementById('trackingBusSelect');
        const nextStopBusSelect = document.getElementById('nextStopBusSelect');
        const passengerApp = document.getElementById('passengerApp');

        if (passengerApp && passengerApp.classList.contains('active')) {
            // Refresh live tracking if active
            if (trackingBusSelect && trackingBusSelect.value) {
                window.punBusApp.updateLiveTracking(trackingBusSelect.value);
            }
            // Refresh next stops if active
            if (nextStopBusSelect && nextStopBusSelect.value) {
                window.punBusApp.updateNextStops(nextStopBusSelect.value);
            }
        }
    }
}

// Helper function to get stop name from stop ID
function getStopName(stopId) {
    const stopNames = {
        'SM01': 'Bathinda Bus Stand',
        'sd00': 'Civil Hospital',
        'sd01': 'Rose Garden',
        'sd02': 'Thermal Plant',
        'sd03': 'Maiser Khana',
        'sd04': 'Govt College',
        'SM02': 'Rampura Market'
    };
    return stopNames[stopId] || stopId;
}

// Show notification function (if not already defined)
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.textContent = message;
    
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '12px 16px',
        borderRadius: '8px',
        color: 'white',
        fontWeight: '500',
        zIndex: '1000',
        maxWidth: '300px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        backgroundColor: type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'
    });

    document.body.appendChild(notification);

    setTimeout(() => {
        if (notification && notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

// --- Role Selection and Login Logic ---
document.addEventListener('DOMContentLoaded', () => {
    // New login card tab logic
    const mainLoginCard = document.getElementById('mainLoginCard');
    const loginCardInner = document.getElementById('loginCardInner');
    const mainLoginBtn = document.getElementById('mainLoginBtn');
    const mainLoginError = document.getElementById('mainLoginError');
    const loginUsername = document.getElementById('loginUsername');
    const loginPassword = document.getElementById('loginPassword');
    const userTabBtn = document.getElementById('userTabBtn');
    const driverTabBtn = document.getElementById('driverTabBtn');
    const loginRoleIcon = document.getElementById('loginRoleIcon');
    const loginRoleHeading = document.getElementById('loginRoleHeading');
    const appContainer = document.querySelector('.app-container');
    const passengerApp = document.getElementById('passengerApp');
    const driverApp = document.getElementById('driverApp');
    const logoutBtn = document.getElementById('logoutBtn');
    let currentRole = 'user';

    function setTab(role) {
        if (role === 'user') {
            userTabBtn.classList.add('active');
            userTabBtn.classList.remove('driver-active');
            driverTabBtn.classList.remove('active', 'driver-active');
            loginUsername.placeholder = 'User Username';
            loginPassword.placeholder = 'User Password';
            mainLoginBtn.style.background = '#00bcd4';
            if (loginCardInner) loginCardInner.style.background = '#181f2a';
            if (loginRoleIcon) loginRoleIcon.textContent = '';
            if (loginRoleHeading) {
                loginRoleHeading.textContent = 'User Login';
                loginRoleHeading.style.color = '#00bcd4';
            }
            currentRole = 'user';
        } else {
            driverTabBtn.classList.add('active', 'driver-active');
            userTabBtn.classList.remove('active', 'driver-active');
            loginUsername.placeholder = 'Driver Username';
            loginPassword.placeholder = 'Driver Password';
            mainLoginBtn.style.background = '#ff5722';
            if (loginCardInner) loginCardInner.style.background = '#2d1a0b';
            if (loginRoleIcon) loginRoleIcon.textContent = '';
            if (loginRoleHeading) {
                loginRoleHeading.textContent = 'Driver Login';
                loginRoleHeading.style.color = '#ff5722';
            }
            currentRole = 'driver';
        }
        mainLoginError.style.display = 'none';
        loginUsername.value = '';
        loginPassword.value = '';
    }
    userTabBtn.addEventListener('click', () => setTab('user'));
    driverTabBtn.addEventListener('click', () => setTab('driver'));
    setTab('user');

    function showApp(role) {
        mainLoginCard.style.display = 'none';
        document.getElementById('landingHeader').style.display = 'none';
        appContainer.style.display = '';
        
        // Update user role display
        const currentUserRole = document.getElementById('currentUserRole');
        if (currentUserRole) {
            currentUserRole.textContent = role === 'user' ? 'User Mode' : 'Driver Mode';
        }
        
        if (role === 'user') {
            passengerApp.classList.add('active');
            driverApp.classList.remove('active');
        } else {
            driverApp.classList.add('active');
            passengerApp.classList.remove('active');
        }
    }
    mainLoginBtn.addEventListener('click', () => {
        const username = loginUsername.value.trim();
        const password = loginPassword.value;
        if (currentRole === 'user' && username === 'user' && password === 'user123') {
            sessionStorage.setItem('role', 'user');
            showApp('user');
        } else if (currentRole === 'driver' && username === 'driver' && password === 'driver123') {
            sessionStorage.setItem('role', 'driver');
            showApp('driver');
        } else {
            mainLoginError.style.display = 'block';
        }
    });
    // Session persistence
    let savedRole = sessionStorage.getItem('role');
    if (savedRole === 'user') {
        showApp('user');
    } else if (savedRole === 'driver') {
        showApp('driver');
    } else {
        mainLoginCard.style.display = 'flex';
        appContainer.style.display = 'none';
    }
    
    // Initialize app and fetch backend data
    window.punBusApp = new PunBusApp();
    
    // Fetch initial data from backend
    fetchBusDataFromBackend();
    
    // Set up periodic data fetching every 30 seconds
    setInterval(() => {
        fetchBusDataFromBackend();
    }, 30000);
    // Logout
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            sessionStorage.removeItem('role');
            appContainer.style.display = 'none';
            document.getElementById('landingHeader').style.display = 'block';
            mainLoginCard.style.display = 'flex';
            setTab('user');
        });
    }
    // Navigation logic for User (Passenger)
    const passengerNavBtns = document.querySelectorAll('.passenger-nav .nav-btn');
    const passengerScreens = document.querySelectorAll('#passengerApp .screen');
    passengerNavBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const screen = btn.getAttribute('data-screen');
            passengerNavBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            passengerScreens.forEach(s => s.classList.remove('active'));
            const targetScreen = document.getElementById(screen);
            if (targetScreen) targetScreen.classList.add('active');
        });
    });
    // Navigation logic for Driver
    const driverNavBtns = document.querySelectorAll('.driver-nav .nav-btn');
    const driverScreens = document.querySelectorAll('#driverApp .screen');
    driverNavBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const screen = btn.getAttribute('data-screen');
            driverNavBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            driverScreens.forEach(s => s.classList.remove('active'));
            const targetScreen = document.getElementById(screen);
            if (targetScreen) targetScreen.classList.add('active');
        });
    });
    // Remove Update Status at Stop button logic if present
    const updateLocationBtn = document.getElementById('updateLocationBtn');
    if (updateLocationBtn) {
        updateLocationBtn.remove();
    }
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (window.punBusApp) {
        window.punBusApp.destroy();
    }
});