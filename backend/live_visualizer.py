# live_visualizer.py

import pandas as pd
import plotly.express as px
import plotly.graph_objects as go
from typing import List, Dict, Any

class FinancialVisualizer:
    @staticmethod
    def create_gdp_trend_chart(data: pd.DataFrame) -> Dict[str, Any]:
        """Create GDP growth trend visualization"""
        fig = px.line(data, x='year', y='gdp_growth',
                     title='GDP Growth Trend Analysis')
        return fig.to_dict()

    @staticmethod
    def create_inflation_chart(data: pd.DataFrame) -> Dict[str, Any]:
        """Create inflation pattern visualization"""
        fig = px.line(data, x='year', y='inflation_rate',
                     title='Inflation Rate Analysis')
        return fig.to_dict()

    @staticmethod
    def create_sector_performance_chart(data: pd.DataFrame) -> Dict[str, Any]:
        """Create sector-wise market performance visualization"""
        fig = px.bar(data, x='sector', y='market_cap',
                    title='Sector-wise Market Capitalization')
        return fig.to_dict()

    @staticmethod
    def create_budget_allocation_chart(data: pd.DataFrame) -> Dict[str, Any]:
        """Create budget allocation visualization"""
        fig = px.pie(data, values='allocation', names='department',
                    title='Budget Allocation by Department')
        return fig.to_dict()

    @staticmethod
    def create_market_correlation_chart(data: pd.DataFrame) -> Dict[str, Any]:
        """Create market correlation visualization"""
        fig = px.scatter(data, x='economic_indicator', y='market_performance',
                        title='Economic Indicators vs Market Performance')
        return fig.to_dict()


def get_user_data():
    """
    Prompt the user for a number of financial data points.
    For each data point, ask for the year, GDP value, inflation rate, and stock market index.
    Returns a Pandas DataFrame with the input data.
    """
    try:
        num_records = int(input("How many data points do you want to enter? "))
    except ValueError:
        print("Please enter a valid integer.")
        return None

    data_list = []
    print("\nEnter your data:")
    for i in range(num_records):
        print(f"\nData point {i+1}:")
        year = input("  Year (e.g., 2023): ").strip()
        try:
            gdp = float(input("  GDP (in billions): "))
            inflation = float(input("  Inflation rate (%): "))
            stock_index = float(input("  Stock market index value: "))
        except ValueError:
            print("Invalid numeric input. Please restart the data entry.")
            return None
        data_list.append({
            "Year": year,
            "GDP": gdp,
            "Inflation": inflation,
            "StockIndex": stock_index
        })
    return pd.DataFrame(data_list)


def create_graphs(df):
    """
    Create and display live graphs using Plotly.
    This function produces:
      - A line chart comparing GDP and Inflation over time.
      - A bar chart showing the Stock Market Index over time.
    """
    # Convert the 'Year' column to string (if not already) for consistent plotting
    df['Year'] = df['Year'].astype(str)

    # Create a line chart for GDP and Inflation
    fig_line = px.line(
        df,
        x="Year",
        y=["GDP", "Inflation"],
        markers=True,
        title="GDP and Inflation Over Time",
        labels={"value": "Value", "variable": "Metric"}
    )
    fig_line.show()

    # Create a bar chart for the Stock Market Index
    fig_bar = px.bar(
        df,
        x="Year",
        y="StockIndex",
        title="Stock Market Index Over Time",
        labels={"StockIndex": "Index Value"}
    )
    fig_bar.show()


def create_table(df):
    """
    Create and display a table of the financial data using Plotly.
    """
    fig_table = go.Figure(data=[go.Table(
        header=dict(
            values=list(df.columns),
            fill_color='paleturquoise',
            align='left'
        ),
        cells=dict(
            values=[df[col] for col in df.columns],
            fill_color='lavender',
            align='left'
        ))
    ])
    fig_table.update_layout(title="Financial Data Table")
    fig_table.show()


def main():
    df = get_user_data()
    if df is None or df.empty:
        print("No data to display. Exiting.")
        return

    # Display the data table and graphs based on user inputs
    create_table(df)
    create_graphs(df)


if __name__ == "__main__":
    main()
