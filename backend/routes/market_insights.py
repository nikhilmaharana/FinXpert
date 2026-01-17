from flask import Blueprint, jsonify
import pandas as pd
import numpy as np
from datetime import datetime, timedelta
from sklearn.linear_model import LinearRegression

market_insights = Blueprint('market_insights', __name__)

# Mock data generators
def generate_gdp_data():
    years = list(range(2019, 2025))
    growth_rates = [4.2, -7.3, 8.7, 6.8, 7.2, 6.9]
    return {
        'years': years,
        'growth_rates': growth_rates
    }

def generate_sector_data():
    return {
        'sectors': ['Services', 'Industry', 'Agriculture', 'Manufacturing', 'Others'],
        'contributions': [54.3, 25.8, 14.6, 17.4, 5.3]
    }

def generate_inflation_data():
    months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    actual = [6.5, 6.2, 5.7, 5.6, 5.8, 6.1, 6.3, 6.8, 6.5, 6.2, 5.9, 5.7]
    
    # Generate predictions using simple linear regression
    X = np.array(range(len(months))).reshape(-1, 1)
    y = np.array(actual)
    model = LinearRegression()
    model.fit(X, y)
    predictions = model.predict(X)
    
    return {
        'months': months,
        'actual': actual,
        'predicted': predictions.tolist()
    }

def generate_budget_data():
    sectors = ['Defense', 'Infrastructure', 'Healthcare', 'Education', 'Agriculture']
    fy2023 = [15.5, 18.2, 8.5, 11.2, 7.8]
    fy2024 = [16.2, 19.5, 9.2, 12.0, 8.1]
    return {
        'sectors': sectors,
        'fy2023': fy2023,
        'fy2024': fy2024
    }

def generate_forex_data():
    quarters = ['Q1', 'Q2', 'Q3', 'Q4', 'Q1', 'Q2', 'Q3', 'Q4']
    forex_reserves = [580, 585, 590, 595, 600, 605, 610, 615]
    trade_balance = [-15, -12, -14, -13, -16, -14, -13, -12]
    return {
        'quarters': quarters,
        'forex_reserves': forex_reserves,
        'trade_balance': trade_balance
    }

@market_insights.route('/api/market-insights/gdp', methods=['GET'])
def get_gdp_data():
    return jsonify({
        "years": [2019, 2020, 2021, 2022, 2023, 2024],
        "growth_rates": [4.2, -7.3, 8.7, 6.8, 7.2, 6.9],
        "metadata": {
            "source": "Ministry of Statistics and Programme Implementation",
            "last_updated": "2025-03-20",
            "description": "Yearly GDP growth rates in percentage"
        }
    })

@market_insights.route('/api/market-insights/sectors', methods=['GET'])
def get_sector_data():
    return jsonify(generate_sector_data())

@market_insights.route('/api/market-insights/inflation', methods=['GET'])
def get_inflation_data():
    return jsonify(generate_inflation_data())

@market_insights.route('/api/market-insights/budget', methods=['GET'])
def get_budget_data():
    return jsonify(generate_budget_data())

@market_insights.route('/api/market-insights/forex', methods=['GET'])
def get_forex_data():
    return jsonify(generate_forex_data())

@market_insights.route('/api/market-insights/stock-correlation', methods=['GET'])
def get_stock_correlation_data():
    return jsonify({
        "labels": ["Q1", "Q2", "Q3", "Q4"],
        "datasets": [
            {
                "label": "Nifty 50",
                "data": [12000, 12500, 13000, 13500],
                "borderColor": "rgb(255, 99, 132)"
            },
            {
                "label": "GDP Growth",
                "data": [4.2, 4.5, 4.8, 5.0],
                "borderColor": "rgb(54, 162, 235)"
            }
        ]
    })

@market_insights.route('/api/market-insights/sector-market-cap', methods=['GET'])
def get_sector_market_cap_data():
    return jsonify({
        "sectors": ["IT", "Banking", "Pharma", "Auto"],
        "marketCaps": [250000, 300000, 150000, 200000]
    })

@market_insights.route('/api/market-insights/interest-rates', methods=['GET'])
def get_interest_rate_data():
    return jsonify({
        "labels": ["Q1", "Q2", "Q3", "Q4"],
        "datasets": [
            {
                "label": "Interest Rates",
                "data": [6.5, 6.25, 6.0, 5.75],
                "borderColor": "rgb(255, 99, 132)"
            },
            {
                "label": "GDP Growth",
                "data": [4.2, 4.5, 4.8, 5.0],
                "borderColor": "rgb(54, 162, 235)"
            }
        ]
    })

@market_insights.route('/api/market-insights/investment-flows', methods=['GET'])
def get_investment_flow_data():
    return jsonify({
        "labels": ["Q1", "Q2", "Q3", "Q4"],
        "datasets": [
            {
                "label": "FDI",
                "data": [15, 18, 20, 22],
                "borderColor": "rgb(255, 99, 132)"
            },
            {
                "label": "FII",
                "data": [10, 12, 14, 16],
                "borderColor": "rgb(54, 162, 235)"
            }
        ]
    })
