from fastapi import APIRouter, HTTPException
from typing import List, Dict, Optional
import yfinance as yf
from datetime import datetime, timedelta

router = APIRouter(
    prefix="/api/market",
    tags=["Market Intelligence"]
)

@router.get("/stock-analysis")
async def get_stock_analysis(symbol: str = "^NSEI"):
    """Get stock market performance analysis"""
    try:
        # Fetch NSE index data as default
        stock = yf.Ticker(symbol)
        hist = stock.history(period="1y")
        return {
            "symbol": symbol,
            "current_price": hist['Close'][-1],
            "daily_change": (hist['Close'][-1] - hist['Close'][-2]) / hist['Close'][-2] * 100,
            "yearly_high": hist['High'].max(),
            "yearly_low": hist['Low'].min()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/sector-analysis")
async def get_sector_analysis():
    """Get sector-wise market capitalization and growth analysis"""
    try:
        # TODO: Implement sector analysis
        return {"message": "Sector analysis endpoint"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/interest-rates")
async def get_interest_rate_impact():
    """Get interest rate impacts on different economic segments"""
    try:
        # TODO: Implement interest rate analysis
        return {"message": "Interest rate analysis endpoint"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
