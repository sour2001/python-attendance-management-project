"""FastAPI application entry point."""

import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import FRONTEND_URL
from app.database import engine, Base
from app.errors import register_error_handlers
from app.routers import employees, attendance

# ── Logging ───────────────────────────────────────────────────────────────────
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)-7s | %(name)s | %(message)s",
)
logger = logging.getLogger("hrms_lite")


# ── Lifespan ──────────────────────────────────────────────────────────────────
@asynccontextmanager
async def lifespan(app: FastAPI):
    """Create tables on startup (for dev/demo; in production use Alembic)."""
    Base.metadata.create_all(bind=engine)
    logger.info("Database tables ensured.")
    yield


# ── App ───────────────────────────────────────────────────────────────────────
app = FastAPI(
    title="HRMS Lite API",
    description="Lightweight HRMS API — Employee CRUD & Attendance Tracking",
    version="1.0.0",
    lifespan=lifespan,
)

# ── CORS ──────────────────────────────────────────────────────────────────────
origins = [FRONTEND_URL] if FRONTEND_URL != "*" else ["*"]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Error handlers ────────────────────────────────────────────────────────────
register_error_handlers(app)

# ── Routers ───────────────────────────────────────────────────────────────────
app.include_router(employees.router)
app.include_router(attendance.router)


@app.get("/", tags=["Health"])
def health_check():
    """Health check endpoint."""
    return {"ok": True, "message": "HRMS Lite API is running"}
