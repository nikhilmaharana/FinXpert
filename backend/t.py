# stock_data_visualization.py

import yfinance as yf
import datetime
import plotly.express as px
import pandas as pd

def fetch_stock_data(ticker="TCS.NS", start_year=2010, end_year=2025):
    """
    Fetch historical stock data for a given ticker symbol and date range.
    The start date is January 1st of start_year and the end date is December 31st of end_year.
    """
    start_date = f"{start_year}-01-01"
    end_date = f"{end_year}-12-31"
    ticker_obj = yf.Ticker(ticker)
    # Fetch daily data for the specified range
    data = ticker_obj.history(start=start_date, end=end_date, interval="1d")
    return data

def plot_stock_data(df, ticker, start_year, end_year):
    """
    Create and display an interactive Plotly line chart for the stock's closing price.
    """
    fig = px.line(
        df, 
        x=df.index, 
        y="Close", 
        title=f"{ticker} Stock Closing Price ({start_year} to {end_year})",
        labels={"x": "Date", "Close": "Closing Price (INR)"},
        markers=True
    )
    # Show the figure in your default browser
    fig.show()

def main():
    # Get user input for ticker symbol and date range
    ticker = input("Enter ticker symbol (default TCS.NS): ") or "TCS.NS"
    try:
        start_year = int(input("Enter start year (default 2010): ") or 2010)
        end_year = int(input("Enter end year (default 2025): ") or 2025)
    except ValueError:
        print("Invalid input for year. Using default values: 2010 to 2025.")
        start_year, end_year = 2010, 2025

    # Fetch data
    print(f"Fetching data for {ticker} from {start_year} to {end_year} ...")
    df = fetch_stock_data(ticker, start_year, end_year)
    
    if df.empty:
        print("No data available for the given range. Please check your inputs.")
        return

    # Get the latest available data point
    latest_date = df.index[-1].strftime("%Y-%m-%d")
    latest_price = df["Close"].iloc[-1]
    print(f"Latest closing price for {ticker} as of {latest_date} is: {latest_price:.2f} INR")
    
    # Plot the data
    plot_stock_data(df, ticker, start_year, end_year)

if __name__ == "__main__":
    main()
