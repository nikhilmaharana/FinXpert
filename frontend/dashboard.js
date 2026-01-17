// FinXpert Dashboard JavaScript
// Using the global dashboardData variable from dashboard-data.js

document.addEventListener('DOMContentLoaded', function () {
    // Smooth scrolling for section links
    const scrollLinks = document.querySelectorAll('.scroll-link');
    scrollLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80, // Adjust for header height
                    behavior: 'smooth'
                });
                
                // Close the dropdown menu after clicking
                const dropdownMenu = document.querySelector('.dropdown-menu');
                if (dropdownMenu) {
                    dropdownMenu.classList.remove('show');
                }
            }
        });
    });

    // Toggle dropdown menu
    const dropdownToggle = document.querySelector('.dropdown-toggle');
    if (dropdownToggle) {
        dropdownToggle.addEventListener('click', function (e) {
            e.preventDefault();
            const dropdownMenu = document.querySelector('.dropdown-menu');
            dropdownMenu.classList.toggle('show');
        });
    }

    // Close dropdown when clicking outside
    document.addEventListener('click', function (e) {
        if (!e.target.closest('.dropdown')) {
            const dropdownMenu = document.querySelector('.dropdown-menu');
            if (dropdownMenu && dropdownMenu.classList.contains('show')) {
                dropdownMenu.classList.remove('show');
            }
        }
    });

    // Initialize charts
    initMarketInsightsCharts();
    initAIPredictionCharts();
    initDataVisualizationCharts();
    setupSentimentGauge();

    // Setup visualization selector
    const vizTypeSelector = document.getElementById('vizType');
    if (vizTypeSelector) {
        vizTypeSelector.addEventListener('change', function() {
            updateVisualization(this.value);
        });
    }

    const vizPeriodSelector = document.getElementById('vizPeriod');
    if (vizPeriodSelector) {
        vizPeriodSelector.addEventListener('change', function() {
            const vizType = document.getElementById('vizType').value;
            updateVisualization(vizType, this.value);
        });
    }

    // Setup report generator
    setupReportGenerator();

    // Initialize first visualization
    updateVisualization('gdp', '3y');
});

// Market Insights Charts
function initMarketInsightsCharts() {
    // GDP Growth Chart
    if (document.getElementById('gdpGrowthChart')) {
        const gdpCtx = document.getElementById('gdpGrowthChart').getContext('2d');
        const gdpData = dashboardData.marketInsights.gdpGrowth;
        
        new Chart(gdpCtx, {
            type: 'line',
            data: {
                labels: gdpData.labels,
                datasets: gdpData.datasets
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        title: {
                            display: true,
                            text: 'Growth (%)'
                        }
                    }
                }
            }
        });
        
        // Update insight text
        const gdpInsightElement = document.getElementById('gdpGrowthInsight');
        if (gdpInsightElement) {
            gdpInsightElement.textContent = gdpData.insights;
        }
    }

    // Sector Contributions Chart
    if (document.getElementById('sectorContributionsChart')) {
        const sectorCtx = document.getElementById('sectorContributionsChart').getContext('2d');
        const sectorData = dashboardData.marketInsights.sectorContributions;
        
        new Chart(sectorCtx, {
            type: 'doughnut',
            data: {
                labels: sectorData.labels,
                datasets: sectorData.datasets
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'right',
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return `${context.label}: ${context.raw}%`;
                            }
                        }
                    }
                }
            }
        });
        
        // Update insight text
        const sectorInsightElement = document.getElementById('sectorContributionsInsight');
        if (sectorInsightElement) {
            sectorInsightElement.textContent = sectorData.insights;
        }
    }

    // Inflation Chart
    if (document.getElementById('inflationChart')) {
        const inflationCtx = document.getElementById('inflationChart').getContext('2d');
        const inflationData = dashboardData.marketInsights.inflation;
        
        new Chart(inflationCtx, {
            type: 'line',
            data: {
                labels: inflationData.labels,
                datasets: inflationData.datasets
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        title: {
                            display: true,
                            text: 'Rate (%)'
                        }
                    }
                }
            }
        });
        
        // Update insight text
        const inflationInsightElement = document.getElementById('inflationInsight');
        if (inflationInsightElement) {
            inflationInsightElement.textContent = inflationData.insights;
        }
    }

    // Budget Allocation Chart
    if (document.getElementById('budgetAllocationChart')) {
        const budgetCtx = document.getElementById('budgetAllocationChart').getContext('2d');
        const budgetData = dashboardData.marketInsights.budgetAllocation;
        
        new Chart(budgetCtx, {
            type: 'bar',
            data: {
                labels: budgetData.labels,
                datasets: budgetData.datasets
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Allocation (%)'
                        }
                    }
                }
            }
        });
        
        // Update insight text
        const budgetInsightElement = document.getElementById('budgetAllocationInsight');
        if (budgetInsightElement) {
            budgetInsightElement.textContent = budgetData.insights;
        }
    }
    
    // Stock Market Performance Chart
    if (document.getElementById('stockMarketChart')) {
        const stockCtx = document.getElementById('stockMarketChart').getContext('2d');
        const stockData = dashboardData.marketInsights.stockMarket;
        
        new Chart(stockCtx, {
            type: 'line',
            data: {
                labels: stockData.labels,
                datasets: stockData.datasets
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        title: {
                            display: true,
                            text: 'Index Value'
                        }
                    }
                }
            }
        });
        
        // Update insight text
        const stockInsightElement = document.getElementById('stockMarketInsight');
        if (stockInsightElement) {
            stockInsightElement.textContent = stockData.insights;
        }
    }
    
    // Sector Performance Chart
    if (document.getElementById('sectorPerformanceChart')) {
        const sectorPerfCtx = document.getElementById('sectorPerformanceChart').getContext('2d');
        const sectorPerfData = dashboardData.marketInsights.sectorPerformance;
        
        new Chart(sectorPerfCtx, {
            type: 'bar',
            data: {
                labels: sectorPerfData.labels,
                datasets: sectorPerfData.datasets
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false,
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return `Growth: ${context.raw}%`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Growth (%)'
                        }
                    }
                }
            }
        });
        
        // Update insight text
        const sectorPerfInsightElement = document.getElementById('sectorPerformanceInsight');
        if (sectorPerfInsightElement) {
            sectorPerfInsightElement.textContent = sectorPerfData.insights;
        }
    }
    
    // Interest Rate Trends Chart
    if (document.getElementById('interestRateChart')) {
        const interestCtx = document.getElementById('interestRateChart').getContext('2d');
        const interestData = dashboardData.marketInsights.interestRates;
        
        new Chart(interestCtx, {
            type: 'line',
            data: {
                labels: interestData.labels,
                datasets: interestData.datasets
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        title: {
                            display: true,
                            text: 'Rate (%)'
                        }
                    }
                }
            }
        });
        
        // Update insight text
        const interestInsightElement = document.getElementById('interestRateInsight');
        if (interestInsightElement) {
            interestInsightElement.textContent = interestData.insights;
        }
    }
}

// AI Prediction Charts
function initAIPredictionCharts() {
    // GDP Forecast Chart
    if (document.getElementById('gdpForecastChart')) {
        const gdpCtx = document.getElementById('gdpForecastChart').getContext('2d');
        const gdpData = dashboardData.aiPredictions.gdpForecast;
        
        new Chart(gdpCtx, {
            type: 'line',
            data: {
                labels: gdpData.labels,
                datasets: gdpData.datasets
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        title: {
                            display: true,
                            text: 'Growth (%)'
                        }
                    }
                }
            }
        });
        
        // Update confidence badge
        const confidenceElement = document.getElementById('gdpConfidence');
        if (confidenceElement) {
            confidenceElement.textContent = `${gdpData.confidence}% Confidence`;
            
            // Set confidence badge color based on value
            if (gdpData.confidence >= 80) {
                confidenceElement.className = 'badge bg-success';
            } else if (gdpData.confidence >= 60) {
                confidenceElement.className = 'badge bg-warning text-dark';
            } else {
                confidenceElement.className = 'badge bg-danger';
            }
        }
        
        // Update insight text
        const insightElement = document.getElementById('gdpForecastInsight');
        if (insightElement) {
            insightElement.textContent = gdpData.insights;
        }
        
        // Update factors
        const factorsElement = document.getElementById('gdpFactors');
        if (factorsElement) {
            factorsElement.innerHTML = '';
            gdpData.factors.forEach(factor => {
                const span = document.createElement('span');
                span.className = 'factor-badge';
                
                let icon = 'arrow-right';
                let colorClass = 'neutral';
                
                if (factor.trend === 'up') {
                    icon = 'arrow-up';
                    colorClass = 'positive';
                } else if (factor.trend === 'down') {
                    icon = 'arrow-down';
                    colorClass = 'negative';
                }
                
                span.className += ` ${colorClass}`;
                span.innerHTML = `${factor.name} <i class="fas fa-${icon}"></i>`;
                factorsElement.appendChild(span);
            });
        }
    }

    // Inflation Forecast Chart
    if (document.getElementById('inflationForecastChart')) {
        const inflationCtx = document.getElementById('inflationForecastChart').getContext('2d');
        const inflationData = dashboardData.aiPredictions.inflationForecast;
        
        new Chart(inflationCtx, {
            type: 'line',
            data: {
                labels: inflationData.labels,
                datasets: inflationData.datasets
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        title: {
                            display: true,
                            text: 'Rate (%)'
                        }
                    }
                }
            }
        });
        
        // Update confidence badge
        const confidenceElement = document.getElementById('inflationConfidence');
        if (confidenceElement) {
            confidenceElement.textContent = `${inflationData.confidence}% Confidence`;
            
            // Set confidence badge color based on value
            if (inflationData.confidence >= 80) {
                confidenceElement.className = 'badge bg-success';
            } else if (inflationData.confidence >= 60) {
                confidenceElement.className = 'badge bg-warning text-dark';
            } else {
                confidenceElement.className = 'badge bg-danger';
            }
        }
        
        // Update insight text
        const insightElement = document.getElementById('inflationForecastInsight');
        if (insightElement) {
            insightElement.textContent = inflationData.insights;
        }
        
        // Update factors
        const factorsElement = document.getElementById('inflationFactors');
        if (factorsElement) {
            factorsElement.innerHTML = '';
            inflationData.factors.forEach(factor => {
                const span = document.createElement('span');
                span.className = 'factor-badge';
                
                let icon = 'arrow-right';
                let colorClass = 'neutral';
                
                if (factor.trend === 'up') {
                    icon = 'arrow-up';
                    colorClass = 'positive';
                } else if (factor.trend === 'down') {
                    icon = 'arrow-down';
                    colorClass = 'negative';
                }
                
                span.className += ` ${colorClass}`;
                span.innerHTML = `${factor.name} <i class="fas fa-${icon}"></i>`;
                factorsElement.appendChild(span);
            });
        }
    }

    // Currency Trends Chart
    if (document.getElementById('currencyTrendsChart')) {
        const currencyCtx = document.getElementById('currencyTrendsChart').getContext('2d');
        const currencyData = dashboardData.aiPredictions.currencyTrends;
        
        new Chart(currencyCtx, {
            type: 'line',
            data: {
                labels: currencyData.labels,
                datasets: currencyData.datasets
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        title: {
                            display: true,
                            text: 'INR/USD'
                        }
                    }
                }
            }
        });
        
        // Update confidence badge
        const confidenceElement = document.getElementById('currencyConfidence');
        if (confidenceElement) {
            confidenceElement.textContent = `${currencyData.confidence}% Confidence`;
            
            // Set confidence badge color based on value
            if (currencyData.confidence >= 80) {
                confidenceElement.className = 'badge bg-success';
            } else if (currencyData.confidence >= 60) {
                confidenceElement.className = 'badge bg-warning text-dark';
            } else {
                confidenceElement.className = 'badge bg-danger';
            }
        }
        
        // Update insight text
        const insightElement = document.getElementById('currencyInsight');
        if (insightElement) {
            insightElement.textContent = currencyData.insights;
        }
        
        // Update factors
        const factorsElement = document.getElementById('currencyFactors');
        if (factorsElement) {
            factorsElement.innerHTML = '';
            currencyData.factors.forEach(factor => {
                const span = document.createElement('span');
                span.className = 'factor-badge';
                
                let icon = 'arrow-right';
                let colorClass = 'neutral';
                
                if (factor.trend === 'up') {
                    icon = 'arrow-up';
                    colorClass = 'positive';
                } else if (factor.trend === 'down') {
                    icon = 'arrow-down';
                    colorClass = 'negative';
                }
                
                span.className += ` ${colorClass}`;
                span.innerHTML = `${factor.name} <i class="fas fa-${icon}"></i>`;
                factorsElement.appendChild(span);
            });
        }
    }
    
    // Setup the market sentiment gauge
    setupSentimentGauge();
}

// Setup the sentiment gauge
function setupSentimentGauge() {
    const sentimentElement = document.getElementById('sentimentGauge');
    if (sentimentElement) {
        const sentimentData = dashboardData.aiPredictions.marketSentiment;
        const sentimentValue = sentimentData.value; // 0-100 scale
        
        // Create gauge
        const gauge = new JustGage({
            id: "sentimentGauge",
            value: sentimentValue,
            min: 0,
            max: 100,
            title: "Market Sentiment",
            label: getMarketSentimentLabel(sentimentValue),
            pointer: true,
            pointerOptions: {
                toplength: -15,
                bottomlength: 10,
                bottomwidth: 12,
                stroke: 'none',
                stroke_width: 0,
                stroke_linecap: 'round',
                color: '#8e8e93'
            },
            customSectors: [{
                color: "#ff4e4e",
                lo: 0,
                hi: 30
            }, {
                color: "#ffa500",
                lo: 30,
                hi: 50
            }, {
                color: "#fffa50",
                lo: 50,
                hi: 70
            }, {
                color: "#5dca67",
                lo: 70,
                hi: 100
            }],
            counter: true
        });
        
        // Update sentiment factors
        const factorsElement = document.getElementById('sentimentFactors');
        if (factorsElement && sentimentData.factors) {
            factorsElement.innerHTML = '';
            sentimentData.factors.forEach(factor => {
                const span = document.createElement('span');
                span.className = 'factor-badge';
                
                let icon = 'arrow-right';
                let colorClass = 'neutral';
                
                if (factor.trend === 'up') {
                    icon = 'arrow-up';
                    colorClass = 'positive';
                } else if (factor.trend === 'down') {
                    icon = 'arrow-down';
                    colorClass = 'negative';
                }
                
                span.className += ` ${colorClass}`;
                span.innerHTML = `${factor.name} <i class="fas fa-${icon}"></i>`;
                factorsElement.appendChild(span);
            });
        }
        
        // Update sector outlook
        const sectorOutlookElement = document.getElementById('sectorOutlook');
        if (sectorOutlookElement && sentimentData.sectorOutlook) {
            sectorOutlookElement.innerHTML = '';
            
            sentimentData.sectorOutlook.forEach(item => {
                const div = document.createElement('div');
                div.className = 'sector-outlook-item';
                
                const sectorName = document.createElement('span');
                sectorName.className = 'sector-name';
                sectorName.textContent = item.sector;
                
                const progress = document.createElement('div');
                progress.className = 'progress';
                
                const progressBar = document.createElement('div');
                progressBar.className = 'progress-bar';
                progressBar.style.width = `${item.sentiment}%`;
                progressBar.setAttribute('role', 'progressbar');
                progressBar.setAttribute('aria-valuenow', item.sentiment);
                progressBar.setAttribute('aria-valuemin', '0');
                progressBar.setAttribute('aria-valuemax', '100');
                
                // Set color based on sentiment value
                if (item.sentiment >= 75) {
                    progressBar.classList.add('bg-success');
                } else if (item.sentiment >= 60) {
                    progressBar.classList.add('bg-info');
                } else if (item.sentiment >= 40) {
                    progressBar.classList.add('bg-warning');
                } else {
                    progressBar.classList.add('bg-danger');
                }
                
                progress.appendChild(progressBar);
                
                const sentimentValue = document.createElement('span');
                sentimentValue.className = 'sentiment-value';
                sentimentValue.textContent = item.sentiment;
                
                div.appendChild(sectorName);
                div.appendChild(progress);
                div.appendChild(sentimentValue);
                
                sectorOutlookElement.appendChild(div);
            });
        }
    }
}

// Get sentiment label based on value
function getMarketSentimentLabel(value) {
    if (value >= 75) return "Bullish";
    if (value >= 60) return "Moderately Bullish";
    if (value >= 50) return "Neutral";
    if (value >= 35) return "Moderately Bearish";
    return "Bearish";
}

// Data Visualization Charts
function initDataVisualizationCharts() {
    // Populate visualization type selector
    const vizTypeSelector = document.getElementById('vizType');
    if (vizTypeSelector) {
        vizTypeSelector.innerHTML = '';
        
        const vizData = dashboardData.visualizations.economicIndicators;
        vizData.types.forEach(type => {
            const option = document.createElement('option');
            option.value = type.id;
            option.textContent = type.name;
            vizTypeSelector.appendChild(option);
        });
    }
    
    // Populate period selector
    const vizPeriodSelector = document.getElementById('vizPeriod');
    if (vizPeriodSelector) {
        vizPeriodSelector.innerHTML = '';
        
        const vizData = dashboardData.visualizations.economicIndicators;
        vizData.periods.forEach(period => {
            const option = document.createElement('option');
            option.value = period.id;
            option.textContent = period.name;
            vizPeriodSelector.appendChild(option);
        });
    }
}

// Update main visualization based on selection
function updateVisualization(vizType = 'gdp', period = '3y') {
    const vizContainer = document.getElementById('mainVisualizationContainer');
    if (!vizContainer) return;
    
    const vizData = dashboardData.visualizations.economicIndicators.data;
    
    // Check if data exists for the selected type and period
    if (!vizData[vizType] || !vizData[vizType][period]) {
        vizContainer.innerHTML = '<div class="alert alert-warning">No data available for the selected options.</div>';
        return;
    }
    
    // Get data for the selected visualization and period
    const data = vizData[vizType][period];
    
    // Clear previous chart
    vizContainer.innerHTML = '';
    
    // Create canvas for new chart
    const canvas = document.createElement('canvas');
    canvas.id = 'mainVisualizationChart';
    vizContainer.appendChild(canvas);
    
    // Create insight container
    const insightContainer = document.createElement('div');
    insightContainer.className = 'visualization-insight';
    insightContainer.textContent = data.insights;
    vizContainer.appendChild(insightContainer);
    
    // Get chart context
    const ctx = canvas.getContext('2d');
    
    // Determine chart type based on visualization type
    let chartType = 'line';
    if (vizType === 'sectors' || vizType === 'budget') {
        chartType = 'doughnut';
    }
    
    // Create dataset structure
    let datasets = [];
    if (Array.isArray(data.data)) {
        // Single dataset
        datasets = [{
            label: getVizTypeLabel(vizType),
            data: data.data,
            backgroundColor: getBackgroundColors(data.data.length),
            borderColor: getPrimaryColor(),
            borderWidth: 1,
            fill: chartType === 'line',
            tension: 0.4
        }];
    } else if (typeof data.data === 'object') {
        // Multiple datasets
        datasets = Object.keys(data.data).map((key, index) => {
            return {
                label: key,
                data: data.data[key],
                backgroundColor: getBackgroundColor(index),
                borderColor: getBorderColor(index),
                borderWidth: 1,
                fill: false,
                tension: 0.4
            };
        });
    }
    
    // Create chart
    new Chart(ctx, {
        type: chartType,
        data: {
            labels: data.labels,
            datasets: datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: chartType === 'doughnut' ? 'right' : 'top',
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                }
            },
            scales: chartType === 'doughnut' ? {} : {
                y: {
                    beginAtZero: vizType === 'trade' ? false : true,
                    title: {
                        display: true,
                        text: getVizYAxisLabel(vizType)
                    }
                }
            }
        }
    });
    
    // Update title
    const vizTitle = document.getElementById('visualizationTitle');
    if (vizTitle) {
        const typeLabel = dashboardData.visualizations.economicIndicators.types.find(t => t.id === vizType)?.name || vizType;
        const periodLabel = dashboardData.visualizations.economicIndicators.periods.find(p => p.id === period)?.name || period;
        vizTitle.textContent = `${typeLabel} - ${periodLabel}`;
    }
}

// Get visualization type label
function getVizTypeLabel(vizType) {
    switch (vizType) {
        case 'gdp': return 'GDP Growth (%)';
        case 'inflation': return 'Inflation Rate (%)';
        case 'forex': return 'Forex Reserves ($ Billion)';
        case 'trade': return 'Trade Balance ($ Billion)';
        case 'budget': return 'Budget Allocation (%)';
        case 'sectors': return 'Sector Growth (%)';
        default: return vizType;
    }
}

// Get visualization Y-axis label
function getVizYAxisLabel(vizType) {
    switch (vizType) {
        case 'gdp': return 'Growth (%)';
        case 'inflation': return 'Rate (%)';
        case 'forex': return '$ Billion';
        case 'trade': return '$ Billion';
        case 'budget': return 'Allocation (%)';
        case 'sectors': return 'Growth (%)';
        default: return '';
    }
}

// Helper function to get background colors
function getBackgroundColors(count) {
    const colors = [
        'rgba(52, 152, 219, 0.7)',  // Blue
        'rgba(46, 204, 113, 0.7)',  // Green
        'rgba(155, 89, 182, 0.7)',  // Purple
        'rgba(241, 196, 15, 0.7)',  // Yellow
        'rgba(230, 126, 34, 0.7)',  // Orange
        'rgba(231, 76, 60, 0.7)',   // Red
        'rgba(26, 188, 156, 0.7)',  // Turquoise
        'rgba(149, 165, 166, 0.7)'  // Gray
    ];
    
    // If we need more colors than available, repeat the sequence
    let result = [];
    for (let i = 0; i < count; i++) {
        result.push(colors[i % colors.length]);
    }
    
    return result;
}

// Get a single background color
function getBackgroundColor(index) {
    return getBackgroundColors(8)[index % 8];
}

// Get a border color
function getBorderColor(index) {
    const bgColor = getBackgroundColor(index);
    return bgColor.replace('0.7', '1.0');
}

// Get primary color from CSS variables
function getPrimaryColor() {
    return getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim();
}

// Setup Report Generator
function setupReportGenerator() {
    // Populate report templates
    const reportTemplateContainer = document.getElementById('reportTemplates');
    if (reportTemplateContainer) {
        reportTemplateContainer.innerHTML = '';
        
        dashboardData.reportTemplates.forEach(template => {
            const card = document.createElement('div');
            card.className = 'report-template-card';
            card.setAttribute('data-report-id', template.id);
            
            const icon = document.createElement('div');
            icon.className = 'template-icon';
            icon.innerHTML = `<i class="fas fa-${template.icon}"></i>`;
            
            const content = document.createElement('div');
            content.className = 'template-content';
            
            const title = document.createElement('h4');
            title.textContent = template.name;
            
            const description = document.createElement('p');
            description.textContent = template.description;
            
            content.appendChild(title);
            content.appendChild(description);
            
            card.appendChild(icon);
            card.appendChild(content);
            
            card.addEventListener('click', function() {
                selectReportTemplate(this);
            });
            
            reportTemplateContainer.appendChild(card);
        });
    }
    
    // Setup report generation button
    const generateButton = document.getElementById('generateReport');
    if (generateButton) {
        generateButton.addEventListener('click', function() {
            generateReport();
        });
    }
}

// Select report template
function selectReportTemplate(element) {
    const templates = document.querySelectorAll('.report-template-card');
    templates.forEach(t => t.classList.remove('selected'));
    
    element.classList.add('selected');
    
    // Enable generate button
    const generateButton = document.getElementById('generateReport');
    if (generateButton) {
        generateButton.disabled = false;
    }
}

// Generate report based on selected template
function generateReport() {
    const selectedTemplate = document.querySelector('.report-template-card.selected');
    if (!selectedTemplate) {
        showAlert('Please select a report template first', 'warning');
        return;
    }
    
    const reportId = selectedTemplate.getAttribute('data-report-id');
    const template = dashboardData.reportTemplates.find(t => t.id === reportId);
    
    if (!template) {
        showAlert('Invalid template selected', 'danger');
        return;
    }
    
    // Show loading indicator
    const reportOutput = document.getElementById('reportOutput');
    if (reportOutput) {
        reportOutput.innerHTML = '<div class="loading-spinner"><i class="fas fa-spinner fa-spin"></i> Generating report...</div>';
        
        // Simulate report generation (would be server-side in real app)
        setTimeout(() => {
            // Create dummy report based on template
            const reportContent = createDummyReport(template);
            reportOutput.innerHTML = reportContent;
            
            // Scroll to report
            reportOutput.scrollIntoView({ behavior: 'smooth' });
            
            // Show success message
            showAlert(`${template.name} generated successfully`, 'success');
        }, 1500);
    }
}

// Create a dummy report for demonstration purposes
function createDummyReport(template) {
    let content = `
        <div class="report-header">
            <h3>${template.name}</h3>
            <div class="report-metadata">
                <span>Generated: ${new Date().toLocaleDateString()}</span>
                <span>Data period: Jan 2024 - Dec 2024</span>
            </div>
        </div>
        <div class="report-body">
    `;
    
    // Add different content based on report type
    switch (template.id) {
        case 'economic-outlook':
            content += createEconomicOutlookReport();
            break;
        case 'sector-performance':
            content += createSectorPerformanceReport();
            break;
        case 'budget-impact':
            content += createBudgetImpactReport();
            break;
        case 'market-trends':
            content += createMarketTrendsReport();
            break;
        case 'policy-analysis':
            content += createPolicyAnalysisReport();
            break;
        default:
            content += '<p>Report content not available</p>';
    }
    
    content += `
        </div>
        <div class="report-actions">
            <button class="btn btn-primary"><i class="fas fa-download"></i> Download PDF</button>
            <button class="btn btn-outline-primary"><i class="fas fa-share-alt"></i> Share</button>
            <button class="btn btn-outline-secondary"><i class="fas fa-print"></i> Print</button>
        </div>
    `;
    
    return content;
}

// Show alert message
function showAlert(message, type = 'info') {
    const alertsContainer = document.getElementById('alertsContainer');
    if (!alertsContainer) return;
    
    const alert = document.createElement('div');
    alert.className = `alert alert-${type} alert-dismissible fade show`;
    alert.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    
    alertsContainer.appendChild(alert);
    
    // Auto dismiss after 5 seconds
    setTimeout(() => {
        alert.classList.remove('show');
        setTimeout(() => {
            alertsContainer.removeChild(alert);
        }, 150);
    }, 5000);
}

// Create economic outlook report content
function createEconomicOutlookReport() {
    return `
        <div class="report-section">
            <h4>Executive Summary</h4>
            <p>India's economic outlook for the next 12 months remains robust, with GDP growth projected to reach 8.0% by year-end. Inflation is expected to moderate to 3.8%, creating a favorable environment for investment and consumption. The external sector shows improvement with the trade deficit narrowing and the rupee showing stability against major currencies.</p>
        </div>
        
        <div class="report-section">
            <h4>GDP Growth Forecast</h4>
            <p>GDP growth is on an accelerating trajectory, supported by infrastructure spending, manufacturing output expansion, and strong services exports. The projection indicates continued momentum into 2025, potentially reaching 8.2% by Q2 2026, assuming policy continuity and global economic recovery.</p>
            <div class="report-chart-container" id="reportGDPChart"></div>
        </div>
        
        <div class="report-section">
            <h4>Inflation Outlook</h4>
            <p>Inflation has moderated considerably and is projected to continue its downward trend, with core inflation expected to stabilize around 3.6% by mid-2025. This will create space for monetary policy adjustments and boost real incomes.</p>
            <div class="report-chart-container" id="reportInflationChart"></div>
        </div>
        
        <div class="report-section">
            <h4>Key Recommendations</h4>
            <ul>
                <li>Prioritize infrastructure investment to sustain growth momentum</li>
                <li>Enhance export competitiveness through production-linked incentives</li>
                <li>Accelerate financial sector reforms to improve credit transmission</li>
                <li>Focus on skill development to address emerging job market needs</li>
                <li>Continue policy support for manufacturing sector to boost employment</li>
            </ul>
        </div>
    `;
}

// Create sector performance report content
function createSectorPerformanceReport() {
    return `
        <div class="report-section">
            <h4>Sector Overview</h4>
            <p>Analysis of major economic sectors reveals varied growth patterns. Technology, healthcare, and financial services sectors continue to lead growth with rates exceeding 7%, while traditional sectors like manufacturing are showing signs of revival with targeted policy support.</p>
        </div>
        
        <div class="report-section">
            <h4>Top Performing Sectors</h4>
            <div class="report-table">
                <table class="table table-striped">
                    <thead>
                        <tr>
                            <th>Sector</th>
                            <th>Growth Rate (%)</th>
                            <th>Key Drivers</th>
                            <th>Outlook</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Information Technology</td>
                            <td>12.5%</td>
                            <td>Cloud services, Digital transformation, AI adoption</td>
                            <td>Highly Positive</td>
                        </tr>
                        <tr>
                            <td>Pharmaceuticals</td>
                            <td>9.8%</td>
                            <td>R&D investment, Export growth, Domestic market expansion</td>
                            <td>Positive</td>
                        </tr>
                        <tr>
                            <td>Telecom</td>
                            <td>11.2%</td>
                            <td>5G rollout, Data consumption growth, IoT expansion</td>
                            <td>Positive</td>
                        </tr>
                        <tr>
                            <td>Financial Services</td>
                            <td>8.7%</td>
                            <td>Digital banking, Credit growth, Fintech innovation</td>
                            <td>Positive</td>
                        </tr>
                        <tr>
                            <td>Renewable Energy</td>
                            <td>14.2%</td>
                            <td>Policy support, Investment inflow, Technology advancement</td>
                            <td>Highly Positive</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
        
        <div class="report-section">
            <h4>Sector-wise Challenges & Opportunities</h4>
            <div class="report-chart-container" id="reportSectorChart"></div>
            <p>The manufacturing sector is exhibiting signs of revival (6.5% growth) with the PLI scheme showing results, particularly in electronics and pharmaceuticals. Agriculture (5.5% growth) remains resilient with increased mechanization and improved irrigation infrastructure. The services sector continues to be the primary growth driver at 9.2% growth, led by IT, financial services, and healthcare.</p>
        </div>
    `;
}

// Create budget impact report content
function createBudgetImpactReport() {
    return `
        <div class="report-section">
            <h4>Budget Highlights</h4>
            <p>The FY 2024-25 Union Budget maintains fiscal consolidation while prioritizing capital expenditure, with a focus on infrastructure development, healthcare, and education. The budget deficit is targeted at 5.1% of GDP, continuing the gradual path toward the medium-term target of 4.5%.</p>
        </div>
        
        <div class="report-section">
            <h4>Allocation Analysis</h4>
            <div class="report-chart-container" id="reportBudgetChart"></div>
            <p>Significant increases in allocation are seen in infrastructure (16.5%), education (12.3%), and healthcare (11.5%), reflecting the government's emphasis on developing physical and social infrastructure. Defense spending has seen a moderate decrease to 12.8% of the total budget.</p>
        </div>
        
        <div class="report-section">
            <h4>Economic Impact Assessment</h4>
            <ul>
                <li><strong>Growth Impact:</strong> The budget is expected to contribute 0.6-0.8 percentage points to GDP growth through the multiplier effect of capital expenditure.</li>
                <li><strong>Employment Generation:</strong> Infrastructure push likely to create approximately 1.8 million direct and indirect jobs.</li>
                <li><strong>Inflation Effect:</strong> Minimal inflationary pressure expected as spending is focused on addressing supply-side constraints.</li>
                <li><strong>Sectoral Benefits:</strong> Construction, cement, steel, and engineering sectors to gain from infrastructure focus; education and healthcare companies to benefit from social sector spending.</li>
            </ul>
        </div>
    `;
}

// Create market trends report content
function createMarketTrendsReport() {
    return `
        <div class="report-section">
            <h4>Equity Market Performance</h4>
            <p>Indian equity markets have shown remarkable resilience and growth, with the Sensex gaining 10.16% and Nifty 50 up by 10.44% over the year. This performance has outpaced several global peers, supported by strong domestic investor participation and strategic foreign investments.</p>
            <div class="report-chart-container" id="reportEquityChart"></div>
        </div>
        
        <div class="report-section">
            <h4>Sector-wise Market Performance</h4>
            <div class="report-table">
                <table class="table table-striped">
                    <thead>
                        <tr>
                            <th>Sector Index</th>
                            <th>YTD Return (%)</th>
                            <th>1-Month Return (%)</th>
                            <th>Outlook</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Nifty IT</td>
                            <td>15.2%</td>
                            <td>3.2%</td>
                            <td>Positive</td>
                        </tr>
                        <tr>
                            <td>Nifty Pharma</td>
                            <td>18.4%</td>
                            <td>4.1%</td>
                            <td>Highly Positive</td>
                        </tr>
                        <tr>
                            <td>Nifty Bank</td>
                            <td>9.8%</td>
                            <td>1.8%</td>
                            <td>Neutral to Positive</td>
                        </tr>
                        <tr>
                            <td>Nifty Auto</td>
                            <td>11.2%</td>
                            <td>2.8%</td>
                            <td>Positive</td>
                        </tr>
                        <tr>
                            <td>Nifty Energy</td>
                            <td>-2.3%</td>
                            <td>-0.7%</td>
                            <td>Neutral</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
        
        <div class="report-section">
            <h4>Investment Strategy Recommendations</h4>
            <ul>
                <li><strong>Equity Allocation:</strong> Maintain moderate overweight position with focus on quality large and mid-cap stocks.</li>
                <li><strong>Sector Preference:</strong> Overweight on IT, Pharma, and Manufacturing; Neutral on Financial Services and Consumer; Underweight on Energy.</li>
                <li><strong>Fixed Income Strategy:</strong> Focus on short to medium duration funds as interest rate cycle appears to be turning.</li>
                <li><strong>Alternative Investments:</strong> Consider selective allocation to REITs and InvITs for diversification and yield.</li>
            </ul>
        </div>
    `;
}

// Create policy analysis report content
function createPolicyAnalysisReport() {
    return `
        <div class="report-section">
            <h4>Policy Environment Overview</h4>
            <p>India's economic policy framework has maintained a delicate balance between growth support and inflation management. Recent policy initiatives focus on enhancing manufacturing competitiveness, infrastructure development, and social sector strengthening, with potential positive impacts on medium-term growth prospects.</p>
        </div>
        
        <div class="report-section">
            <h4>Monetary Policy Analysis</h4>
            <p>The RBI has pivoted toward a more accommodative stance with a 75 basis point cumulative reduction in the repo rate during 2024, bringing it to 5.75%. This shift has been enabled by declining inflation, which has consistently remained within the target band of 2-6%. The monetary policy transmission remains reasonably effective, with lending rates declining across commercial banks.</p>
            <div class="report-chart-container" id="reportMonetaryChart"></div>
        </div>
        
        <div class="report-section">
            <h4>Key Policy Initiatives Impact Assessment</h4>
            <div class="report-table">
                <table class="table table-striped">
                    <thead>
                        <tr>
                            <th>Policy Initiative</th>
                            <th>Objective</th>
                            <th>Implementation Status</th>
                            <th>Economic Impact</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Production Linked Incentive Scheme</td>
                            <td>Boost manufacturing output and exports</td>
                            <td>Active implementation across 14 sectors</td>
                            <td>Positive - 2.1% boost to manufacturing GDP</td>
                        </tr>
                        <tr>
                            <td>National Infrastructure Pipeline</td>
                            <td>Enhance infrastructure development</td>
                            <td>Ongoing, 40% projects under implementation</td>
                            <td>Positive - 0.8% contribution to GDP growth</td>
                        </tr>
                        <tr>
                            <td>PM Gati Shakti</td>
                            <td>Integrated infrastructure development</td>
                            <td>Implementation phase, coordination improving</td>
                            <td>Long-term positive for logistics efficiency</td>
                        </tr>
                        <tr>
                            <td>Digital India Initiatives</td>
                            <td>Enhance digital economy penetration</td>
                            <td>Substantial progress in payments, identity, and services</td>
                            <td>Positive - 1.2% contribution to services GDP</td>
                        </tr>
                        <tr>
                            <td>New Education Policy</td>
                            <td>Improve human capital development</td>
                            <td>Early implementation phase</td>
                            <td>Long-term positive for skill enhancement</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

// Theme mode toggle animation
document.addEventListener('DOMContentLoaded', function() {
    const themeSwitch = document.querySelector('.theme-switch input[type="checkbox"]');
    if (themeSwitch) {
        themeSwitch.addEventListener('change', function() {
            // Add transition class to body
            document.body.classList.add('theme-transition');
            
            // Remove it after transition completes
            setTimeout(() => {
                document.body.classList.remove('theme-transition');
            }, 1000);
            
            // Refresh charts with new theme colors
            setTimeout(() => {
                if (window.mainVizChart) {
                    window.mainVizChart.update();
                }
            }, 500);
        });
    }
});
