/**
 * DoD 8570/8140 Certification Lookup Tool
 * JavaScript Controller
 */

// DOM Elements
const categorySelect = document.getElementById('category-select');
const resultsSection = document.getElementById('results-section');
const emptyState = document.getElementById('empty-state');
const categoryTitle = document.getElementById('category-title');
const categoryDescription = document.getElementById('category-description');
const certificationsGrid = document.getElementById('certifications-grid');

// Store loaded data
let certificationData = null;

/**
 * Initialize the application
 */
async function init() {
    try {
        // Load certification data
        const response = await fetch('data/certifications.json');
        if (!response.ok) {
            throw new Error('Failed to load certification data');
        }
        certificationData = await response.json();
        
        // Set up event listener
        categorySelect.addEventListener('change', handleCategoryChange);
        
        console.log('Application initialized successfully');
    } catch (error) {
        console.error('Error initializing application:', error);
        showError('Unable to load certification data. Please try refreshing the page.');
    }
}

/**
 * Handle dropdown selection change
 */
function handleCategoryChange(event) {
    const selectedCategory = event.target.value;
    
    if (!selectedCategory) {
        // Show empty state if no selection
        resultsSection.classList.add('hidden');
        emptyState.classList.remove('hidden');
        return;
    }
    
    // Get data for selected category
    const categoryData = certificationData[selectedCategory];
    
    if (!categoryData) {
        showError(`No data found for ${selectedCategory}`);
        return;
    }
    
    // Update the UI
    renderCategory(selectedCategory, categoryData);
}

/**
 * Render the category data to the page
 */
function renderCategory(categoryName, data) {
    // Hide empty state, show results
    emptyState.classList.add('hidden');
    resultsSection.classList.remove('hidden');
    
    // Update header
    categoryTitle.textContent = categoryName;
    categoryDescription.textContent = data.description;
    
    // Clear existing cards
    certificationsGrid.innerHTML = '';
    
    // Create certification cards
    data.certifications.forEach(cert => {
        const card = createCertificationCard(cert);
        certificationsGrid.appendChild(card);
    });
}

/**
 * Create a certification card element
 */
function createCertificationCard(cert) {
    const card = document.createElement('div');
    card.className = 'cert-card';
    
    // Build training list HTML
    const trainingItems = cert.training.map(item => {
        // Check if item is a string or object with URL
        if (typeof item === 'object' && item.url) {
            return `<li class="training-item"><a href="${item.url}" target="_blank" rel="noopener noreferrer">${item.name}</a></li>`;
        }
        return `<li class="training-item">${item}</li>`;
    }).join('');
    
    card.innerHTML = `
        <div class="cert-card-header">
            <div class="cert-name">${cert.name}</div>
            <div class="cert-full-name">${cert.fullName}</div>
        </div>
        <div class="cert-card-body">
            <div class="cert-meta">
                <div class="cert-vendor">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5m-4 0h4"/>
                    </svg>
                    ${cert.vendor}
                </div>
                <div class="cert-exam-cost">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                    </svg>
                    ${cert.examCost}
                </div>
                <div class="cert-study-time">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"/>
                        <path d="M12 6v6l4 2"/>
                    </svg>
                    ${cert.studyTime}
                </div>
            </div>
            <div class="training-section">
                <h4>Recommended Training</h4>
                <ul class="training-list">
                    ${trainingItems}
                </ul>
            </div>
        </div>
    `;
    
    return card;
}

/**
 * Show error message
 */
function showError(message) {
    emptyState.classList.remove('hidden');
    resultsSection.classList.add('hidden');
    
    emptyState.innerHTML = `
        <div class="empty-icon" style="color: #ef4444;">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
        </div>
        <h3>Error Loading Data</h3>
        <p>${message}</p>
    `;
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', init);