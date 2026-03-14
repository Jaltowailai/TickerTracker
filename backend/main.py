from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Dict

app = FastAPI(title="SahmAI API", description="Backend API for AI Financial Analysis Platform")

# Allow CORS for development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"status": "SahmAI API is running."}

@app.get("/api/market-summary")
def get_market_summary():
    # Mock data representing Tadawul context
    return {
        "tasi": {
            "value": 12450.30,
            "change": "+1.2%",
            "trend": "up"
        },
        "volume": {
            "value": "345M SAR",
            "change": "-0.5%",
            "trend": "down"
        },
        "sentiment": {
            "value": "Bullish",
            "score": 78
        }
    }

@app.get("/api/ai-picks")
def get_ai_picks() -> List[Dict]:
    # Mock AI stock recommendations
    return [
        {"symbol": "2222.SR", "name": "Saudi Aramco", "price": "31.25", "pred": "+2.4%", "up": True},
        {"symbol": "1120.SR", "name": "Al Rajhi Bank", "price": "86.40", "pred": "+1.8%", "up": True},
        {"symbol": "2010.SR", "name": "SABIC", "price": "78.90", "pred": "-0.5%", "up": False},
        {"symbol": "7010.SR", "name": "STC", "price": "42.10", "pred": "+3.1%", "up": True},
        {"symbol": "1180.SR", "name": "SNB", "price": "38.50", "pred": "+1.2%", "up": True}
    ]

@app.get("/api/news-sentiment")
def get_news_sentiment() -> List[Dict]:
    return [
        {"title": "OPEC+ maintains production cuts, boosting energy sector outlook.", "source": "Reuters", "time": "2h ago", "sentiment": "Positive", "pos": True},
        {"title": "Foreign investment in Tadawul reaches record high this quarter.", "source": "Bloomberg", "time": "4h ago", "sentiment": "Positive", "pos": True},
        {"title": "Inflation ticks up slightly, raising concerns for consumer goods.", "source": "Local News", "time": "6h ago", "sentiment": "Negative", "pos": False},
    ]

@app.get("/api/prediction")
def get_prediction():
    # Mock time series predictions
    return {
        "labels": ["Day -6", "Day -5", "Day -4", "Day -3", "Day -2", "Yesterday", "Today", "Day +1", "Day +2", "Day +3", "Day +4", "Day +5", "Day +6", "Day +7"],
        "historical": [12200, 12250, 12380, 12310, 12400, 12420, 12450, None, None, None, None, None, None, None],
        "prediction": [None, None, None, None, None, None, 12450, 12490, 12530, 12600, 12580, 12650, 12700, 12750]
    }
