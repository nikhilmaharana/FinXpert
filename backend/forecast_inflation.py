import pandas as pd
import statsmodels.api as sm

# Load CPI data
df = pd.read_csv("inflation_data.csv")
df.set_index("year", inplace=True)

# Train ARIMA model
model = sm.tsa.ARIMA(df["inflation_rate"], order=(5,1,0))
model_fit = model.fit()

# Predict next 5 years
future_years = [df.index[-1] + i for i in range(1, 6)]
forecast = model_fit.forecast(steps=5)

# Display results
for year, pred in zip(future_years, forecast):
    print(f"Predicted Inflation ({year}): {pred:.2f}%")