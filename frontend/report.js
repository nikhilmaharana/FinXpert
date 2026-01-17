// Initialization for all charts and UI components
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Bootstrap components
    initializeTabs();
    
    // Initialize all charts
    initializeEconomicCharts();
    initializeSectorCharts();
    initializeBudgetCharts();
    initializeInvestmentCharts();
    
    // Set up event listeners
    setupCustomReportGenerator();
    
    // Legacy code for news cards if they're still used
    populateNewsCards(sampleNews);
});

// Initialize Bootstrap tabs
function initializeTabs() {
    const triggerTabList = document.querySelectorAll('#reportTabs button');
    triggerTabList.forEach(triggerEl => {
        triggerEl.addEventListener('click', event => {
            event.preventDefault();
            const tab = new bootstrap.Tab(triggerEl);
            tab.show();
        });
    });
}

// Economic Outlook Charts
function initializeEconomicCharts() {
    // Economic Forecast Chart (Q1 2025)
    const economicForecastCtx = document.getElementById('economicForecastChart');
    if (economicForecastCtx) {
        new Chart(economicForecastCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar'],
                datasets: [{
                    label: 'GDP Growth (%)',
                    data: [6.8, 6.9, 7.0],
                    borderColor: 'rgba(54, 162, 235, 1)',
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    tension: 0.4
                }, {
                    label: 'Inflation (%)',
                    data: [5.1, 4.9, 4.8],
                    borderColor: 'rgba(255, 99, 132, 1)',
                    backgroundColor: 'rgba(255, 99, 132, 0.2)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Q1 2025 Key Metrics'
                    }
                }
            }
        });
    }

    // GDP Forecast Chart (Long-term)
    const gdpForecastCtx = document.getElementById('gdpForecastChart');
    if (gdpForecastCtx) {
        new Chart(gdpForecastCtx, {
            type: 'line',
            data: {
                labels: ['Q2-2025', 'Q3-2025', 'Q4-2025', 'Q1-2026', 'Q2-2026'],
                datasets: [{
                    label: 'GDP Growth Forecast (%)',
                    data: [7.2, 7.3, 7.4, 7.5, 7.6],
                    borderColor: 'rgba(54, 162, 235, 1)',
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'GDP Growth Forecast 2025-2026'
                    }
                }
            }
        });
    }

    // Inflation Forecast Chart (Long-term)
    const inflationForecastCtx = document.getElementById('inflationForecastChart');
    if (inflationForecastCtx) {
        new Chart(inflationForecastCtx, {
            type: 'line',
            data: {
                labels: ['Q2-2025', 'Q3-2025', 'Q4-2025', 'Q1-2026', 'Q2-2026'],
                datasets: [{
                    label: 'Inflation Forecast (%)',
                    data: [4.7, 4.6, 4.5, 4.4, 4.3],
                    borderColor: 'rgba(255, 99, 132, 1)',
                    backgroundColor: 'rgba(255, 99, 132, 0.2)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Inflation Forecast 2025-2026'
                    }
                }
            }
        });
    }
}

// Sector Performance Charts
function initializeSectorCharts() {
    // Sector Performance Chart
    const sectorPerformanceCtx = document.getElementById('sectorPerformanceChart');
    if (sectorPerformanceCtx) {
        new Chart(sectorPerformanceCtx, {
            type: 'bar',
            data: {
                labels: ['IT & Tech', 'Banking', 'Pharma', 'Manufacturing', 'Auto', 'Energy', 'FMCG'],
                datasets: [{
                    label: 'Growth Rate (%)',
                    data: [18.5, 15.3, 14.2, 12.8, 10.5, 9.3, 8.7],
                    backgroundColor: [
                        'rgba(54, 162, 235, 0.7)',
                        'rgba(75, 192, 192, 0.7)',
                        'rgba(153, 102, 255, 0.7)',
                        'rgba(255, 159, 64, 0.7)',
                        'rgba(255, 99, 132, 0.7)',
                        'rgba(255, 205, 86, 0.7)',
                        'rgba(201, 203, 207, 0.7)'
                    ],
                    borderColor: [
                        'rgb(54, 162, 235)',
                        'rgb(75, 192, 192)',
                        'rgb(153, 102, 255)',
                        'rgb(255, 159, 64)',
                        'rgb(255, 99, 132)',
                        'rgb(255, 205, 86)',
                        'rgb(201, 203, 207)'
                    ],
                    borderWidth: 1
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Sector-wise Growth Rates (2025 Projection)'
                    },
                    legend: {
                        display: false
                    }
                }
            }
        });
    }
}

// Budget Impact Charts
function initializeBudgetCharts() {
    // Budget Impact Chart
    const budgetImpactCtx = document.getElementById('budgetImpactChart');
    if (budgetImpactCtx) {
        new Chart(budgetImpactCtx, {
            type: 'radar',
            data: {
                labels: ['Infrastructure', 'Agriculture', 'Defense', 'Healthcare', 'Education', 'Technology', 'Social Welfare'],
                datasets: [{
                    label: '2024 Budget',
                    data: [90, 121, 588, 217, 107, 80, 175],
                    fill: true,
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    borderColor: 'rgb(54, 162, 235)',
                    pointBackgroundColor: 'rgb(54, 162, 235)',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: 'rgb(54, 162, 235)'
                }, {
                    label: '2025 Budget',
                    data: [105, 132, 621, 244, 116, 95, 183],
                    fill: true,
                    backgroundColor: 'rgba(255, 99, 132, 0.2)',
                    borderColor: 'rgb(255, 99, 132)',
                    pointBackgroundColor: 'rgb(255, 99, 132)',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: 'rgb(255, 99, 132)'
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Budget Allocation by Sector (₹ \'000 Crores)'
                    }
                }
            }
        });
    }
}

// Investment Opportunity Charts
function initializeInvestmentCharts() {
    // Investment Opportunity Chart
    const investmentOpportunityCtx = document.getElementById('investmentOpportunityChart');
    if (investmentOpportunityCtx) {
        new Chart(investmentOpportunityCtx, {
            type: 'bubble',
            data: {
                datasets: [{
                    label: 'Renewable Energy',
                    data: [{
                        x: 7.5, // Risk (1-10)
                        y: 18.7, // Return (%)
                        r: 15 // Market Size
                    }],
                    backgroundColor: 'rgba(75, 192, 192, 0.7)'
                }, {
                    label: 'Digital Finance',
                    data: [{
                        x: 8.2,
                        y: 24.3,
                        r: 18
                    }],
                    backgroundColor: 'rgba(54, 162, 235, 0.7)'
                }, {
                    label: 'Manufacturing',
                    data: [{
                        x: 6.5,
                        y: 16.9,
                        r: 20
                    }],
                    backgroundColor: 'rgba(255, 159, 64, 0.7)'
                }, {
                    label: 'Healthcare Tech',
                    data: [{
                        x: 7.8,
                        y: 21.2,
                        r: 16
                    }],
                    backgroundColor: 'rgba(153, 102, 255, 0.7)'
                }, {
                    label: 'Green Construction',
                    data: [{
                        x: 6.2,
                        y: 15.8,
                        r: 14
                    }],
                    backgroundColor: 'rgba(255, 205, 86, 0.7)'
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Investment Opportunities (Risk vs Return)'
                    }
                },
                scales: {
                    x: {
                        title: {
                            display: true,
                            text: 'Risk (1-10)'
                        },
                        min: 5,
                        max: 10
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'Expected Return (%)'
                        },
                        min: 10,
                        max: 30
                    }
                }
            }
        });
    }

    // FDI Trends Chart
    const fdiTrendsCtx = document.getElementById('fdiTrendsChart');
    if (fdiTrendsCtx) {
        new Chart(fdiTrendsCtx, {
            type: 'line',
            data: {
                labels: ['2020', '2021', '2022', '2023', '2024', '2025 (Proj.)'],
                datasets: [{
                    label: 'FDI Inflow (USD Billion)',
                    data: [58.3, 64.8, 70.6, 75.2, 83.6, 94.2],
                    borderColor: 'rgba(75, 192, 192, 1)',
                    backgroundColor: 'rgba(75, 192, 192, 0.2)',
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'FDI Inflow Trends (2020-2025)'
                    }
                }
            }
        });
    }

    // Risk-Return Chart
    const riskReturnCtx = document.getElementById('riskReturnChart');
    if (riskReturnCtx) {
        new Chart(riskReturnCtx, {
            type: 'scatter',
            data: {
                datasets: [{
                    label: 'Investment Options',
                    data: [
                        { x: 3, y: 7.8 }, // Govt Bonds
                        { x: 5, y: 12.5 }, // Blue-chip
                        { x: 8, y: 25 }, // Clean energy
                        { x: 4, y: 10.2 }, // FMCG
                        { x: 6, y: 14.8 }, // IT Mid-caps
                        { x: 7, y: 18.3 } // Pharma
                    ],
                    backgroundColor: [
                        'rgba(75, 192, 192, 0.7)',
                        'rgba(54, 162, 235, 0.7)',
                        'rgba(255, 99, 132, 0.7)',
                        'rgba(255, 205, 86, 0.7)',
                        'rgba(153, 102, 255, 0.7)',
                        'rgba(255, 159, 64, 0.7)'
                    ],
                    pointRadius: 8,
                    pointHoverRadius: 10
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    title: {
                        display: true,
                        text: 'Risk vs Return Analysis'
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const labels = ['Govt Bonds', 'Blue-chip Stocks', 'Clean Energy', 'FMCG', 'IT Mid-caps', 'Pharma'];
                                return labels[context.dataIndex] + ': Risk ' + context.parsed.x + ', Return ' + context.parsed.y + '%';
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        title: {
                            display: true,
                            text: 'Risk (1-10)'
                        },
                        min: 0,
                        max: 10
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'Expected Return (%)'
                        },
                        min: 0,
                        max: 30
                    }
                }
            }
        });
    }
}

// Setup Custom Report Generator
function setupCustomReportGenerator() {
    const generateReportBtn = document.getElementById('generateReportBtn');
    if (generateReportBtn) {
        generateReportBtn.addEventListener('click', generateCustomReport);
    }
}

// Function to generate a custom report based on selected parameters
function generateCustomReport() {
    // Show the result section
    document.getElementById('customReportResult').style.display = 'block';
    
    // Simulate report generation with loading indicator
    setTimeout(() => {
        const parameters = getSelectedParameters();
        const reportContent = document.getElementById('customReportContent');
        
        // Generate HTML content for the custom report
        let html = `
            <h4 class="mb-3">Custom Financial Report</h4>
            <p><strong>Generated on:</strong> ${new Date().toLocaleDateString()}</p>
            <p><strong>Time Period:</strong> ${document.getElementById('timePeriodSelect').value}</p>
            <p><strong>Date Range:</strong> ${document.getElementById('startDate').value} to ${document.getElementById('endDate').value}</p>
            <p><strong>Selected Parameters:</strong> ${parameters.join(', ')}</p>
            
            <hr class="my-4">
            
            <div class="row">
                <div class="col-md-8">
                    <canvas id="customReportChart" height="300"></canvas>
                </div>
                <div class="col-md-4">
                    <h6>Key Insights:</h6>
                    <ul>
                        <li>GDP growth shows an upward trend over the selected period</li>
                        <li>Inflation has remained within the target range</li>
                        <li>Strong correlation between GDP growth and market performance</li>
                    </ul>
                    
                    <div class="mt-4">
                        <button class="btn btn-primary">Download PDF Report</button>
                    </div>
                </div>
            </div>
        `;
        
        reportContent.innerHTML = html;
        
        // Create a custom chart
        createCustomReportChart(parameters);
    }, 1500);
}

// Create a custom chart based on selected parameters
function createCustomReportChart(parameters) {
    const ctx = document.getElementById('customReportChart');
    if (!ctx) return;
    
    const labels = ['2020', '2021', '2022', '2023', '2024', '2025 (Proj.)'];
    const datasets = [];
    
    if (parameters.includes('GDP Growth')) {
        datasets.push({
            label: 'GDP Growth (%)',
            data: [4.2, 5.7, 6.3, 6.7, 6.9, 7.2],
            borderColor: 'rgba(54, 162, 235, 1)',
            backgroundColor: 'rgba(54, 162, 235, 0.2)',
            tension: 0.4
        });
    }
    
    if (parameters.includes('Inflation')) {
        datasets.push({
            label: 'Inflation (%)',
            data: [6.2, 5.8, 5.5, 5.3, 5.1, 4.8],
            borderColor: 'rgba(255, 99, 132, 1)',
            backgroundColor: 'rgba(255, 99, 132, 0.2)',
            tension: 0.4
        });
    }
    
    if (parameters.includes('Interest Rates')) {
        datasets.push({
            label: 'Interest Rates (%)',
            data: [6.5, 6.0, 6.25, 6.5, 6.25, 6.0],
            borderColor: 'rgba(255, 205, 86, 1)',
            backgroundColor: 'rgba(255, 205, 86, 0.2)',
            tension: 0.4
        });
    }
    
    if (parameters.includes('Forex Reserves')) {
        datasets.push({
            label: 'Forex Reserves (USD Billion)',
            data: [542, 570, 585, 601, 624, 645],
            borderColor: 'rgba(75, 192, 192, 1)',
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
            tension: 0.4,
            yAxisID: 'y1'
        });
    }
    
    if (parameters.includes('Stock Market')) {
        datasets.push({
            label: 'Stock Market Index (Normalized)',
            data: [100, 115, 125, 140, 160, 175],
            borderColor: 'rgba(153, 102, 255, 1)',
            backgroundColor: 'rgba(153, 102, 255, 0.2)',
            tension: 0.4,
            yAxisID: 'y1'
        });
    }
    
    // If no parameters selected, show default chart
    if (datasets.length === 0) {
        datasets.push({
            label: 'GDP Growth (%)',
            data: [4.2, 5.7, 6.3, 6.7, 6.9, 7.2],
            borderColor: 'rgba(54, 162, 235, 1)',
            backgroundColor: 'rgba(54, 162, 235, 0.2)',
            tension: 0.4
        });
    }
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: datasets
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Custom Financial Report'
                }
            },
            scales: {
                y: {
                    display: true,
                    position: 'left',
                    title: {
                        display: true,
                        text: 'Percentage (%)'
                    }
                },
                y1: {
                    display: datasets.some(d => d.yAxisID === 'y1'),
                    position: 'right',
                    grid: {
                        drawOnChartArea: false
                    },
                    title: {
                        display: true,
                        text: 'Value'
                    }
                }
            }
        }
    });
}

// Get selected parameters from the form
function getSelectedParameters() {
    const parameters = [];
    
    if (document.getElementById('gdpCheck').checked) {
        parameters.push('GDP Growth');
    }
    
    if (document.getElementById('inflationCheck').checked) {
        parameters.push('Inflation');
    }
    
    if (document.getElementById('interestCheck').checked) {
        parameters.push('Interest Rates');
    }
    
    if (document.getElementById('forexCheck').checked) {
        parameters.push('Forex Reserves');
    }
    
    if (document.getElementById('stockCheck').checked) {
        parameters.push('Stock Market');
    }
    
    return parameters;
}

// Legacy code for news cards - Fixed string interpolation
// Simulated company data for demonstration purposes
const companyDetails = {
    'Company XYZ': {
        name: 'Company XYZ',
        description: 'A leading company in the finance sector.',
        website: 'https://www.companyxyz.com',
        industry: 'Finance',
        ceo: 'Jane Doe',
        founded: '1999'
    },
    'Company ABC': {
        name: 'Company ABC',
        description: 'Innovators in technology solutions.',
        website: 'https://www.companyabc.com',
        industry: 'Technology',
        ceo: 'John Smith',
        founded: '2005'
    }
    // Add more companies as needed
};

// Function to populate and display news cards
function populateNewsCards(newsItems) {
    const container = document.getElementById('cardscontainer');
    if (!container) return; // Skip if container doesn't exist in the new layout
    
    const template = document.getElementById('template-news-card');
    if (!template) return; // Skip if template doesn't exist in the new layout

    newsItems.forEach(newsItem => {
        const clone = template.content.cloneNode(true);

        // Assign data to the card elements
        clone.querySelector('#news-title').textContent = newsItem.title;
        clone.querySelector('#news-source').textContent = `${newsItem.source} ${newsItem.date}`;
        clone.querySelector('#news-desc').textContent = newsItem.description;
        clone.querySelector('#company-name').textContent = newsItem.company;
        clone.querySelector('#industry').textContent = newsItem.industry;

        // Append the new card to the container
        container.appendChild(clone);
    });
}

// Function to open more details about the company
function openCompanyDetails(event) {
    const companyName = event.target.closest('.card').querySelector('#company-name').textContent;
    const details = companyDetails[companyName];

    if (details) {
        alert(`Company: ${details.name}\nIndustry: ${details.industry}\nCEO: ${details.ceo}\nFounded: ${details.founded}\nDescription: ${details.description}\nWebsite: ${details.website}`);
    } else {
        alert('Company details not available.');
    }
}

// Sample data for demonstration purposes
const sampleNews = [
    {
        title: 'Stock Market Hits New Highs',
        source: 'NewsCorp',
        date: '03/20/2025',
        description: 'The stock market has reached new heights due to strong performances from major companies.',
        company: 'Company XYZ',
        industry: 'Finance'
    },
    {
        title: 'Tech Innovations: AI and the Future',
        source: 'TechTimes',
        date: '03/20/2025',
        description: 'AI continues to revolutionize various industries, and the future looks bright.',
        company: 'Company ABC',
        industry: 'Technology'
    }
];