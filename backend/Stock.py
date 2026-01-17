import yfinance as yf
import pandas as pd

# Enable Pandas DataReader override
yf.pdr_override()

# Fetch stock data
ticker = "GOOGL"  # Google Stock
stock = yf.Ticker(ticker)
hist = stock.history(period="5d")  # Fetch last 5 days

# Print data to check
print(hist)
