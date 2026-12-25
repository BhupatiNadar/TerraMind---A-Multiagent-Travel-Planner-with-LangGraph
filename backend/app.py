from pathlib import Path
import traceback
import uvicorn

from fastapi import FastAPI,Request
from fastapi.responses import HTMLResponse,JSONResponse
from fastapi.middleware.cors import CORSMiddleware

from pydantic import BaseModel

from .main import run_travel_agent

from .routers.test_auth import router as test_auth_router

from .routers.auth import router as auth_router

from .routers.email_verification import router as email_verification_router

from .routers.password_reset import router as password_reset_router

BASE_DIR=Path(__file__).resolve().parent

app=FastAPI(
    title="AI Travel Planning System",
    description="LangGraph Multi-Agent Travel Planner with FastAPI Frontend",
    version="1.0.0"
)

app.include_router(test_auth_router)
app.include_router(email_verification_router)
app.include_router(auth_router)
app.include_router(password_reset_router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():

    return {
        "message": "Welcome to TerraMind API",
        "status": "running"
    }
    
@app.get("/health")
def health_check():

    return {
        "status": "healthy"
    }

class TravelRequest(BaseModel):
    message:str
    thread_id:str | None = None

@app.post("/api/travel")
async def travel_planner(request_data:TravelRequest):
    try:
        user_message=request_data.message.strip()
        
        if not user_message:
            return JSONResponse(
                status_code=400,
                content={
                    "success":False,
                    "error":"Message cannot be empty."
                }
            )
            
        result=run_travel_agent(
            user_input=user_message,
            thread_id=request_data.thread_id
        )
        
        return JSONResponse(
            content={
                "success":True,
                "thread_id":result["thread_id"],
                "answer":result['answer'],
                "flight_results":result["flight_results"],
                "hotel_results":result["hotel_results"],
                "itinerary":result["itinerary"],
                "llm_calls":result["llm_calls"]
            }
        )
    except Exception as e:
        print("ERROR:",e)
        traceback.print_exc()
        
        return JSONResponse(
            status_code=500,
            content={
                "success":False,
                "error":str(e)
            }
        )