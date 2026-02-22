"""Centralized error handling for the FastAPI application."""

import logging
from fastapi import Request
from fastapi.responses import JSONResponse
from fastapi.exceptions import RequestValidationError

logger = logging.getLogger("hrms_lite")


class AppError(Exception):
    """Base application error with HTTP status code."""

    def __init__(self, status_code: int, message: str):
        self.status_code = status_code
        self.message = message
        super().__init__(message)


class NotFoundError(AppError):
    def __init__(self, message: str = "Resource not found"):
        super().__init__(404, message)


class ConflictError(AppError):
    def __init__(self, message: str = "Resource already exists"):
        super().__init__(409, message)


class BadRequestError(AppError):
    def __init__(self, message: str = "Bad request"):
        super().__init__(400, message)


def register_error_handlers(app):
    """Register custom exception handlers on the FastAPI app."""

    @app.exception_handler(AppError)
    async def app_error_handler(request: Request, exc: AppError):
        logger.error(f"AppError {exc.status_code}: {exc.message}")
        return JSONResponse(
            status_code=exc.status_code,
            content={
                "ok": False,
                "error": {"code": exc.status_code, "message": exc.message},
            },
        )

    @app.exception_handler(RequestValidationError)
    async def validation_error_handler(request: Request, exc: RequestValidationError):
        errors = exc.errors()
        messages = []
        for err in errors:
            loc = " → ".join(str(l) for l in err["loc"] if l != "body")
            messages.append(f"{loc}: {err['msg']}")
        detail = "; ".join(messages)
        logger.warning(f"Validation error: {detail}")
        return JSONResponse(
            status_code=400,
            content={
                "ok": False,
                "error": {"code": 400, "message": detail},
            },
        )

    @app.exception_handler(Exception)
    async def generic_error_handler(request: Request, exc: Exception):
        logger.exception("Unhandled exception")
        return JSONResponse(
            status_code=500,
            content={
                "ok": False,
                "error": {"code": 500, "message": "Internal server error"},
            },
        )
