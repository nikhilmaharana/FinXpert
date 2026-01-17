// Utility function to create gradient backgrounds
function createGradient(ctx, colors) {
    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
    colors.forEach((color, index) => {
        gradient.addColorStop(index / (colors.length - 1), color);
    });
    return gradient;
}

// Fetch data from backend API
async function fetchData(endpoint) {
    try {
        const response = await fetch(`/api/market-insights/${endpoint}`);
        return await response.json();
    } catch (error) {
        console.error(`Error fetching ${endpoint} data:`, error);
        return null;
    }
}

// Add click handlers to charts
function addChartClickHandler(chart, data) {
    chart.canvas.onclick = function(event) {
        const activePoint = chart.getElementsAtEventForMode(event, 'nearest', { intersect: true }, true)[0];
        if (activePoint) {
            const datasetIndex = activePoint.datasetIndex;
            const index = activePoint.index;
            const details = {
                label: chart.data.labels[index],
                dataset: chart.data.datasets[datasetIndex].label,
                value: chart.data.datasets[datasetIndex].data[index],
                metadata: data.metadata || {}
            };
            document.getElementById('graphDetailsContent').textContent = JSON.stringify(details, null, 2);
            new bootstrap.Modal(document.getElementById('graphDetailsModal')).show();
        }
    };
}

// GDP Growth Trends Chart
async function initGDPChart() {
    const data = await fetchData('gdp');
    if (!data) return;

    const ctx = document.getElementById('gdpChart').getContext('2d');
    const gradient = createGradient(ctx, ['rgba(54, 162, 235, 0.2)', 'rgba(54, 162, 235, 0)']);
    const chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.years,
            datasets: [{
                label: 'GDP Growth Rate (%)',
                data: data.growth_rates,
                borderColor: 'rgb(54, 162, 235)',
                backgroundColor: gradient,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'India GDP Growth Trends'
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Growth Rate (%)'
                    }
                }
            }
        }
    });
    addChartClickHandler(chart, data);
}

// Sector-wise GDP Contributions
async function initSectorChart() {
    const data = await fetchData('sectors');
    if (!data) return;
    
    const ctx = document.getElementById('sectorChart').getContext('2d');
    const chart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: data.sectors,
            datasets: [{
                data: data.contributions,
                backgroundColor: [
                    'rgb(255, 99, 132)',
                    'rgb(54, 162, 235)',
                    'rgb(75, 192, 192)',
                    'rgb(255, 205, 86)',
                    'rgb(153, 102, 255)'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Sector-wise GDP Distribution (%)'
                },
                legend: {
                    position: 'right'
                }
            }
        }
    });
    addChartClickHandler(chart, data);
}

// CPI and Inflation Analysis
async function initInflationChart() {
    const data = await fetchData('inflation');
    if (!data) return;
    
    const ctx = document.getElementById('inflationChart').getContext('2d');
    const chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.months,
            datasets: [{
                label: 'CPI YoY (%)',
                data: data.actual,
                borderColor: 'rgb(255, 99, 132)',
                tension: 0.4
            }, {
                label: 'Predicted Inflation',
                data: data.predicted,
                borderColor: 'rgb(75, 192, 192)',
                borderDash: [5, 5],
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'CPI Inflation Trends with Forecast'
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    title: {
                        display: true,
                        text: 'Inflation Rate (%)'
                    }
                }
            }
        }
    });
    addChartClickHandler(chart, data);
}

// Budget Allocation Comparison
async function initBudgetChart() {
    const data = await fetchData('budget');
    if (!data) return;
    
    const ctx = document.getElementById('budgetChart').getContext('2d');
    const chart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: data.sectors,
            datasets: [{
                label: 'FY 2023',
                data: data.fy2023,
                backgroundColor: 'rgba(54, 162, 235, 0.7)'
            }, {
                label: 'FY 2024',
                data: data.fy2024,
                backgroundColor: 'rgba(75, 192, 192, 0.7)'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Budget Allocation by Sector'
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
    addChartClickHandler(chart, data);
}

// Forex Reserves and Trade Balance
async function initForexChart() {
    const data = await fetchData('forex');
    if (!data) return;
    
    const ctx = document.getElementById('forexChart').getContext('2d');
    const chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.quarters,
            datasets: [{
                label: 'Forex Reserves (Billion USD)',
                data: data.forex_reserves,
                borderColor: 'rgb(54, 162, 235)',
                yAxisID: 'y'
            }, {
                label: 'Trade Balance (Billion USD)',
                data: data.trade_balance,
                borderColor: 'rgb(255, 99, 132)',
                yAxisID: 'y1'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Forex Reserves & Trade Balance'
                }
            },
            scales: {
                y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    title: {
                        display: true,
                        text: 'Forex Reserves (Billion USD)'
                    }
                },
                y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: {
                        display: true,
                        text: 'Trade Balance (Billion USD)'
                    },
                    grid: {
                        drawOnChartArea: false
                    }
                }
            }
        }
    });
    addChartClickHandler(chart, data);
}

// Initialize Market Intelligence Charts
async function initStockCorrelationChart() {
    const data = await fetchData('stock-correlation');
    if (!data) return;

    const ctx = document.getElementById('stockCorrelationChart').getContext('2d');
    const chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.labels,
            datasets: data.datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Stock Market Performance Correlations'
                }
            }
        }
    });
    addChartClickHandler(chart, data);
}

async function initSectorMarketCapChart() {
    const data = await fetchData('sector-market-cap');
    if (!data) return;

    const ctx = document.getElementById('sectorMarketCapChart').getContext('2d');
    const chart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: data.sectors,
            datasets: [{
                label: 'Market Cap',
                data: data.marketCaps,
                backgroundColor: 'rgba(75, 192, 192, 0.7)'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Sector-wise Market Capitalization'
                }
            }
        }
    });
    addChartClickHandler(chart, data);
}

async function initInterestRateChart() {
    const data = await fetchData('interest-rates');
    if (!data) return;

    const ctx = document.getElementById('interestRateChart').getContext('2d');
    const chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.labels,
            datasets: data.datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Interest Rate Impacts'
                }
            }
        }
    });
    addChartClickHandler(chart, data);
}

async function initInvestmentFlowChart() {
    const data = await fetchData('investment-flows');
    if (!data) return;

    const ctx = document.getElementById('investmentFlowChart').getContext('2d');
    const chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.labels,
            datasets: data.datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Investment Flow Patterns'
                }
            }
        }
    });
    addChartClickHandler(chart, data);
}

// Initialize all charts when the page loads
document.addEventListener('DOMContentLoaded', async () => {
    await Promise.all([
        initGDPChart(),
        initSectorChart(),
        initInflationChart(),
        initBudgetChart(),
        initForexChart(),
        initStockCorrelationChart(),
        initSectorMarketCapChart(),
        initInterestRateChart(),
        initInvestmentFlowChart()
    ]);
});
