import requests
import pandas as pd

def fetch_gdp_data():
    url = "https://api.worldbank.org/v2/country/IND/indicator/NY.GDP.MKTP.CD?format=json"
    response = requests.get(url).json()
    
    gdp_data = []
    for entry in response[1]:
        gdp_data.append({
            "year": entry['date'],
            "gdp": entry['value']
        })

    df = pd.DataFrame(gdp_data)
    df.to_csv("gdp_data.csv", index=False)
    print("GDP Data Saved!")

fetch_gdp_data()