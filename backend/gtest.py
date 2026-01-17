import requests
import pandas as pd
import matplotlib.pyplot as plt
import plotly.express as px

# Step 1: Fetch GDP Growth Trends
def fetch_gdp_data():
    url = "https://api.data.gov.in/resource/gdp_growth?format=json&api-key=YOUR_API_KEY"
    response = requests.get(url).json()
    data = response['records']
    df = pd.DataFrame(data)
    df['year'] = pd.to_datetime(df['year'])
    df['gdp_growth'] = df['gdp_growth'].astype(float)
    return df

def plot_gdp_growth(df):
    fig = px.line(df, x='year', y='gdp_growth', title='GDP Growth Trends')
    fig.show()

# Step 2: Fetch CPI and Inflation Data
def fetch_inflation_data():
    url = "https://api.rbi.org.in/cpi_inflation?format=json&api-key=YOUR_API_KEY"
    response = requests.get(url).json()
    data = response['records']
    df = pd.DataFrame(data)
    df['date'] = pd.to_datetime(df['date'])
    df['inflation'] = df['inflation'].astype(float)
    return df

def plot_inflation(df):
    fig = px.bar(df, x='date', y='inflation', title='CPI and Inflation Trends')
    fig.show()

# Step 3: Budget Allocation Comparison
def fetch_budget_data():
    url = "https://api.data.gov.in/resource/budget_allocation?format=json&api-key=YOUR_API_KEY"
    response = requests.get(url).json()
    data = response['records']
    df = pd.DataFrame(data)
    df['year'] = df['year'].astype(int)
    df['allocation'] = df['allocation'].astype(float)
    return df

def plot_budget_allocation(df):
    fig = px.line(df, x='year', y='allocation', title='Budget Allocation Over Years')
    fig.show()

# Step 4: Foreign Exchange and Trade Balance
def fetch_forex_data():
    url = "https://api.rbi.org.in/forex_reserves?format=json&api-key=YOUR_API_KEY"
    response = requests.get(url).json()
    data = response['records']
    df = pd.DataFrame(data)
    df['date'] = pd.to_datetime(df['date'])
    df['forex_reserves'] = df['forex_reserves'].astype(float)
    return df

def plot_forex_reserves(df):
    fig = px.area(df, x='date', y='forex_reserves', title='Forex Reserves Over Time')
    fig.show()

# Step 5: Stock Market Correlations
def fetch_stock_market_data():
    url = "https://api.stockmarket.gov.in/market_data?format=json&api-key=YOUR_API_KEY"
    response = requests.get(url).json()
    data = response['records']
    df = pd.DataFrame(data)
    df['date'] = pd.to_datetime(df['date'])
    df['index_value'] = df['index_value'].astype(float)
    return df

def plot_stock_market(df):
    fig = px.line(df, x='date', y='index_value', title='Stock Market Performance')
    fig.show()

# Main Execution
def main():
    gdp_df = fetch_gdp_data()
    plot_gdp_growth(gdp_df)
    
    inflation_df = fetch_inflation_data()
    plot_inflation(inflation_df)
    
    budget_df = fetch_budget_data()
    plot_budget_allocation(budget_df)
    
    forex_df = fetch_forex_data()
    plot_forex_reserves(forex_df)
    
    stock_df = fetch_stock_market_data()
    plot_stock_market(stock_df)
    
if __name__ == "__main__":
    main()
