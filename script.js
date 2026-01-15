// Sample inventory data
const inventoryData = {
    sauce: 42,
    syrup: 35,
    hotCups: 120,
    coldCups: 95,
    hotLids: 110,
    domeLids: 85,
    lastUpdated: new Date().toLocaleString()
};

// DOM Elements
const dashboard = document.getElementById('dashboard');
const authModalTrigger = document.getElementById('auth-modal-trigger');
const inventoryTableBody = document.getElementById('inventory-table-body');

// Check authentication status
function checkAuth() {
    const isAuthenticated = localStorage.getItem('authenticated') === 'true';
    const isAdmin = localStorage.getItem('admin') === 'true';
    
    if (isAuthenticated) {
        dashboard.classList.remove('hidden');
        initializeDashboard();
    } else {
        authModalTrigger.click();
    }
}

// Initialize dashboard
function initializeDashboard() {
    // Update summary counts
    document.getElementById('sauce-count').textContent = inventoryData.sauce;
    document.getElementById('syrup-count').textContent = inventoryData.syrup;
    document.getElementById('hot-cups-count').textContent = inventoryData.hotCups;
    document.getElementById('cold-cups-count').textContent = inventoryData.coldCups;
    
    // Create charts
    createCharts();
    
    // Populate inventory table
    populateInventoryTable();
}

// Create charts
function createCharts() {
    // Sauce & Syrup Chart
    const sauceSyrupCtx = document.getElementById('sauce-syrup-chart').getContext('2d');
    new Chart(sauceSyrupCtx, {
        type: 'bar',
        data: {
            labels: ['Sauce', 'Syrup'],
            datasets: [{
                label: 'Quantity',
                data: [inventoryData.sauce, inventoryData.syrup],
                backgroundColor: [
                    'rgba(59, 130, 246, 0.7)',
                    'rgba(16, 185, 129, 0.7)'
                ],
                borderColor: [
                    'rgba(59, 130, 246, 1)',
                    'rgba(16, 185, 129, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
    
    // Cups & Lids Chart
    const cupsLidsCtx = document.getElementById('cups-lids-chart').getContext('2d');
    new Chart(cupsLidsCtx, {
        type: 'bar',
        data: {
            labels: ['Hot Cups', 'Cold Cups', 'Hot Lids', 'Dome Lids'],
            datasets: [{
                label: 'Quantity',
                data: [
                    inventoryData.hotCups, 
                    inventoryData.coldCups, 
                    inventoryData.hotLids, 
                    inventoryData.domeLids
                ],
                backgroundColor: [
                    'rgba(234, 179, 8, 0.7)',
                    'rgba(168, 85, 247, 0.7)',
                    'rgba(239, 68, 68, 0.7)',
                    'rgba(6, 182, 212, 0.7)'
                ],
                borderColor: [
                    'rgba(234, 179, 8, 1)',
                    'rgba(168, 85, 247, 1)',
                    'rgba(239, 68, 68, 1)',
                    'rgba(6, 182, 212, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// Populate inventory table
function populateInventoryTable() {
    const items = [
        { name: 'Sauce', quantity: inventoryData.sauce, lastUpdated: inventoryData.lastUpdated, status: inventoryData.sauce < 20 ? 'Low' : 'Good' },
        { name: 'Syrup', quantity: inventoryData.syrup, lastUpdated: inventoryData.lastUpdated, status: inventoryData.syrup < 15 ? 'Low' : 'Good' },
        { name: 'Hot Cups', quantity: inventoryData.hotCups, lastUpdated: inventoryData.lastUpdated, status: inventoryData.hotCups < 50 ? 'Low' : 'Good' },
        { name: 'Cold Cups', quantity: inventoryData.coldCups, lastUpdated: inventoryData.lastUpdated, status: inventoryData.coldCups < 50 ? 'Low' : 'Good' },
        { name: 'Hot Lids', quantity: inventoryData.hotLids, lastUpdated: inventoryData.lastUpdated, status: inventoryData.hotLids < 50 ? 'Low' : 'Good' },
        { name: 'Dome Lids', quantity: inventoryData.domeLids, lastUpdated: inventoryData.lastUpdated, status: inventoryData.domeLids < 50 ? 'Low' : 'Good' }
    ];
    
    inventoryTableBody.innerHTML = '';
    
    items.forEach(item => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">${item.name}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${item.quantity}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${item.lastUpdated}</td>
            <td class="px-6 py-4 whitespace-nowrap">
                <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${item.status === 'Good' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
                    ${item.status}
                </span>
            </td>
        `;
        inventoryTableBody.appendChild(row);
    });
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    
    // Listen for auth success event
    document.addEventListener('auth-success', () => {
        dashboard.classList.remove('hidden');
        initializeDashboard();
    });
});
