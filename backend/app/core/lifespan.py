from contextlib import asynccontextmanager

from fastapi import FastAPI


@asynccontextmanager
async def lifespan(app: FastAPI):
    print("🚀 FlowPilot AI Backend starting...")

    # Future:
    # - Initialize database
    # - Load AI providers
    # - Start background workers

    yield

    print("🛑 FlowPilot AI Backend shutting down...")

    # Future:
    # - Close database
    # - Stop workers