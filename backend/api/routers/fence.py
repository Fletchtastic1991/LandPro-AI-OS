# Stub — fence engine coming soon

from fastapi import APIRouter  # type: ignore[import]

router = APIRouter()

@router.get("/health")
def fence_health():
    return {"status": "ok", "router": "fence"}