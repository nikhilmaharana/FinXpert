/**
 * FinXpert Dashboard Data API
 * Provides data for dashboard visualizations and insights
 */

// Create a single global dashboard data object
window.dashboardData = {
    marketInsights: {
        // GDP Growth Trends
        gdpGrowth: {
            labels: ['Q1 2023', 'Q2 2023', 'Q3 2023', 'Q4 2023', 'Q1 2024', 'Q2 2024', 'Q3 2024', 'Q4 2024'],
            datasets: [
                {
                    label: 'India GDP Growth (%)',
                    data: [6.9, 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.8],
                    backgroundColor: 'rgba(52, 152, 219, 0.2)',
                    borderColor: '#3498db',
                    borderWidth: 2,
                    pointBackgroundColor: '#3498db',
                    tension: 0.4
                },
                {
                    label: 'Global Average (%)',
                    data: [2.8, 2.9, 3.0, 3.1, 3.2, 3.3, 3.4, 3.5],
                    backgroundColor: 'rgba(46, 204, 113, 0.2)',
                    borderColor: '#2ecc71',
                    borderWidth: 2,
                    pointBackgroundColor: '#2ecc71',
                    tension: 0.4
                }
            ],
            insights: "India's GDP has shown strong recovery post-pandemic, outperforming global averages. The projected 7.8% growth in Q4 2024 positions India as one of the fastest-growing major economies."
        },
        
        // Sector Contributions to GDP
        sectorContributions: {
            labels: ['Services', 'Industry', 'Agriculture', 'IT & Communication', 'Financial Services', 'Others'],
            datasets: [
                {
                    data: [54, 26, 14, 8, 6, 2],
                    backgroundColor: [
                        '#3498db', '#2ecc71', '#e74c3c', '#f39c12', '#9b59b6', '#34495e'
                    ],
                    borderWidth: 1
                }
            ],
            insights: "The services sector continues to be the largest contributor to India's GDP at 54%, followed by industry (26%) and agriculture (14%). The IT sector is showing strong growth trends."
        },
        
        // CPI & Inflation
        inflation: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [
                {
                    label: 'CPI Inflation (%)',
                    data: [5.7, 5.5, 5.4, 5.2, 5.0, 4.9, 4.8, 4.7, 4.7, 4.6, 4.5, 4.5],
                    backgroundColor: 'rgba(231, 76, 60, 0.2)',
                    borderColor: '#e74c3c',
                    borderWidth: 2,
                    pointBackgroundColor: '#e74c3c',
                    tension: 0.4
                },
                {
                    label: 'Core Inflation (%)',
                    data: [4.8, 4.7, 4.6, 4.5, 4.4, 4.3, 4.2, 4.1, 4.0, 3.9, 3.8, 3.8],
                    backgroundColor: 'rgba(243, 156, 18, 0.2)',
                    borderColor: '#f39c12',
                    borderWidth: 2,
                    pointBackgroundColor: '#f39c12',
                    tension: 0.4
                }
            ],
            insights: "Inflation shows a moderate declining trend throughout 2024, with CPI inflation at 4.5% by December, within the RBI's target range. Core inflation has stabilized below 4%."
        },
        
        // Budget Allocation
        budgetAllocation: {
            labels: ['Infrastructure', 'Defense', 'Healthcare', 'Education', 'Agriculture', 'IT & Digital', 'Others'],
            datasets: [
                {
                    label: '2023 (%)',
                    data: [18, 13, 10, 9, 8, 5, 37],
                    backgroundColor: 'rgba(52, 152, 219, 0.6)',
                    borderColor: '#3498db',
                    borderWidth: 1
                },
                {
                    label: '2024 (%)',
                    data: [20, 14, 11, 10, 9, 7, 29],
                    backgroundColor: 'rgba(155, 89, 182, 0.6)',
                    borderColor: '#9b59b6',
                    borderWidth: 1
                }
            ],
            insights: "The 2024 budget shows increased allocation to infrastructure (20%), healthcare (11%), and digital initiatives (7%) compared to 2023, reflecting the government's focus on development and digitalization."
        },
        
        // Stock Market Performance
        stockMarket: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [
                {
                    label: 'Sensex',
                    data: [71865, 72952, 74245, 75632, 77024, 78562, 79842, 81357, 82674, 83912, 85243, 86784],
                    backgroundColor: 'rgba(52, 152, 219, 0.2)',
                    borderColor: '#3498db',
                    borderWidth: 2,
                    pointBackgroundColor: '#3498db',
                    tension: 0.4
                },
                {
                    label: 'Nifty 50',
                    data: [21874, 22283, 22647, 23015, 23426, 23842, 24352, 24782, 25124, 25632, 26015, 26475],
                    backgroundColor: 'rgba(46, 204, 113, 0.2)',
                    borderColor: '#2ecc71',
                    borderWidth: 2,
                    pointBackgroundColor: '#2ecc71',
                    tension: 0.4
                }
            ],
            insights: "Indian stock markets have shown strong bullish trends throughout 2024, with the Sensex reaching 86,784 and Nifty 50 at 26,475 by December, representing annual growth of 20.7% and 21.0% respectively."
        },
        
        // Sector Performance
        sectorPerformance: {
            labels: ['IT & Tech', 'Banking', 'Healthcare', 'Energy', 'FMCG', 'Auto', 'Pharma', 'Real Estate'],
            datasets: [
                {
                    label: 'Growth (%)',
                    data: [18.7, 15.4, 13.8, 12.5, 9.6, 8.7, 7.9, 6.8],
                    backgroundColor: [
                        '#3498db', '#2ecc71', '#e74c3c', '#f39c12', 
                        '#9b59b6', '#1abc9c', '#d35400', '#34495e'
                    ],
                    borderWidth: 1
                }
            ],
            insights: "The IT & Technology sector leads with 18.7% growth, followed by Banking (15.4%) and Healthcare (13.8%). The energy sector shows strong momentum with 12.5% growth driven by renewable energy investments."
        },
        
        // Interest Rate Trends
        interestRates: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [
                {
                    label: 'Repo Rate (%)',
                    data: [6.50, 6.50, 6.50, 6.25, 6.25, 6.25, 6.00, 6.00, 6.00, 5.75, 5.75, 5.75],
                    backgroundColor: 'rgba(231, 76, 60, 0.2)',
                    borderColor: '#e74c3c',
                    borderWidth: 2,
                    pointBackgroundColor: '#e74c3c',
                    tension: 0.4
                },
                {
                    label: 'Reverse Repo Rate (%)',
                    data: [4.25, 4.25, 4.25, 4.00, 4.00, 4.00, 3.75, 3.75, 3.75, 3.50, 3.50, 3.50],
                    backgroundColor: 'rgba(243, 156, 18, 0.2)',
                    borderColor: '#f39c12',
                    borderWidth: 2,
                    pointBackgroundColor: '#f39c12',
                    tension: 0.4
                }
            ],
            insights: "The RBI has maintained a gradual rate cut cycle in 2024, with the repo rate reduced from 6.50% to 5.75% through the year. This policy has supported economic growth while maintaining inflation within target range."
        }
    },
    
    // AI Predictions Data
    aiPredictions: {
        // GDP Growth Forecast
        gdpForecast: {
            labels: ['Q1 2025', 'Q2 2025', 'Q3 2025', 'Q4 2025', 'Q1 2026', 'Q2 2026'],
            datasets: [
                {
                    label: 'GDP Growth Forecast (%)',
                    data: [7.8, 7.9, 8.0, 8.1, 8.2, 8.3],
                    backgroundColor: 'rgba(52, 152, 219, 0.2)',
                    borderColor: '#3498db',
                    borderWidth: 2,
                    tension: 0.4
                },
                {
                    label: 'Confidence Interval (±)',
                    data: [0.4, 0.5, 0.6, 0.7, 0.8, 0.9],
                    backgroundColor: 'rgba(231, 76, 60, 0.1)',
                    borderColor: 'transparent',
                    borderWidth: 0,
                    tension: 0.4,
                    fill: false
                }
            ],
            confidence: 92,
            factors: [
                { name: 'Consumer Spending', trend: 'up' },
                { name: 'Manufacturing', trend: 'up' },
                { name: 'Exports', trend: 'right' },
                { name: 'Infrastructure Investment', trend: 'up' },
                { name: 'Services Sector', trend: 'up' }
            ],
            insights: "AI models predict India's GDP growth to sustain above 8% through 2025-26, driven by robust consumer spending, manufacturing growth, and increased infrastructure investments."
        },
        
        // Inflation Forecast
        inflationForecast: {
            labels: ['Q1 2025', 'Q2 2025', 'Q3 2025', 'Q4 2025', 'Q1 2026', 'Q2 2026'],
            datasets: [
                {
                    label: 'Inflation Forecast (%)',
                    data: [4.5, 4.4, 4.3, 4.2, 4.1, 4.0],
                    backgroundColor: 'rgba(231, 76, 60, 0.2)',
                    borderColor: '#e74c3c',
                    borderWidth: 2,
                    tension: 0.4
                },
                {
                    label: 'Confidence Interval (±)',
                    data: [0.3, 0.4, 0.5, 0.5, 0.6, 0.7],
                    backgroundColor: 'rgba(231, 76, 60, 0.1)',
                    borderColor: 'transparent',
                    borderWidth: 0,
                    tension: 0.4,
                    fill: false
                }
            ],
            confidence: 87,
            factors: [
                { name: 'Food Prices', trend: 'up' },
                { name: 'Fuel Costs', trend: 'down' },
                { name: 'Housing', trend: 'right' },
                { name: 'Consumer Goods', trend: 'right' },
                { name: 'Services', trend: 'up' }
            ],
            insights: "Inflation is predicted to stabilize within the 4.0-4.5% range through 2025-26, with food inflation being partially offset by lower fuel costs. The forecast falls within the RBI's target range."
        },
        
        // Market Sentiment Analysis
        marketSentiment: {
            value: 68, // 0-100 scale (bearish to bullish)
            factors: [
                { name: 'Economic Growth', trend: 'up' },
                { name: 'Corporate Earnings', trend: 'up' },
                { name: 'Foreign Investment', trend: 'up' },
                { name: 'Policy Stability', trend: 'right' },
                { name: 'Global Markets', trend: 'right' }
            ],
            sectorOutlook: [
                { name: 'IT & Technology', sentiment: 'very_bullish' },
                { name: 'Banking & Finance', sentiment: 'bullish' },
                { name: 'Healthcare', sentiment: 'bullish' },
                { name: 'Energy', sentiment: 'neutral' },
                { name: 'Consumer Goods', sentiment: 'bullish' },
                { name: 'Manufacturing', sentiment: 'bullish' },
                { name: 'Real Estate', sentiment: 'neutral' }
            ],
            insights: "Market sentiment remains moderately bullish with a score of 68/100, supported by strong economic growth prospects and corporate earnings. IT, Banking, and Healthcare sectors show the most positive outlook."
        }
    },
    
    // Data Visualization Options
    visualizations: {
        economicIndicators: {
            types: [
                { id: 'gdp', name: 'GDP Growth' },
                { id: 'inflation', name: 'Inflation Rate' },
                { id: 'forex', name: 'Foreign Exchange Reserves' },
                { id: 'trade', name: 'Trade Balance' },
                { id: 'fiscal', name: 'Fiscal Deficit' }
            ],
            periods: [
                { id: '1y', name: '1 Year' },
                { id: '3y', name: '3 Years' },
                { id: '5y', name: '5 Years' },
                { id: '10y', name: '10 Years' }
            ],
            data: {
                'gdp': {
                    '1y': {
                        labels: ['Q1 2024', 'Q2 2024', 'Q3 2024', 'Q4 2024'],
                        data: [7.1, 7.2, 7.4, 7.5],
                        insights: 'India achieved a robust 7.5% GDP growth in Q4 2024, maintaining its position as the fastest growing major economy.'
                    },
                    '3y': {
                        labels: ['2022', '2023', '2024'],
                        data: [7.2, 6.7, 7.3],
                        insights: 'India has maintained an average growth rate of 7.1% over the last 3 years, recovering strongly from the pandemic.'
                    },
                    '5y': {
                        labels: ['2020', '2021', '2022', '2023', '2024'],
                        data: [-7.3, 8.7, 7.2, 6.7, 7.3],
                        insights: 'The 5-year GDP trend shows strong recovery from the 2020 contraction, with stable growth above 7% in recent years.'
                    },
                    '10y': {
                        labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024'],
                        data: [8.0, 8.2, 7.2, 6.8, 4.2, -7.3, 8.7, 7.2, 6.7, 7.3],
                        insights: 'The decade-long GDP trend shows India\'s resilience, with strong growth pre-pandemic, a sharp contraction in 2020, and robust recovery thereafter.'
                    }
                }
            }
        }
    },
    
    // Report Templates
    reportTemplates: [
        {
            id: 'economic-outlook',
            name: 'Economic Outlook Report',
            description: 'Comprehensive analysis of GDP, inflation, and fiscal indicators',
            icon: 'chart-line'
        },
        {
            id: 'sector-performance',
            name: 'Sector Performance Report',
            description: 'Detailed breakdown of sector-wise growth and contribution to GDP',
            icon: 'industry'
        },
        {
            id: 'budget-impact',
            name: 'Budget Impact Analysis',
            description: 'Assessment of budget allocations and their economic impact',
            icon: 'file-invoice-dollar'
        },
        {
            id: 'market-trends',
            name: 'Market Trends Report',
            description: 'Stock market analysis with sector-wise performance and future projections',
            icon: 'chart-bar'
        },
        {
            id: 'policy-analysis',
            name: 'Policy Analysis Report',
            description: 'Evaluation of recent economic policies and their impacts on growth and stability',
            icon: 'balance-scale'
        }
    ]
};
