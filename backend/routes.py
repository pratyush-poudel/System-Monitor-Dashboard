from fastapi import APIRouter
from system import get_battery, get_cpu, get_disk, get_ram

router = APIRouter(prefix="/api/system", tags=["system"])


@router.get("/cpu")
def cpu():
    return get_cpu()


@router.get("/ram")
def ram():
    return get_ram()


@router.get("/disk")
def disk():
    return get_disk()


@router.get("/battery")
def battery():
    return get_battery()