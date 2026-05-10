import psutil


def get_cpu():
    return {
        "metric": "cpu",
        "usage_percent": psutil.cpu_percent(interval=0.5),
        "cores": psutil.cpu_count(logical=True),
    }


def get_ram():
    memory = psutil.virtual_memory()
    return {
        "metric": "ram",
        "usage_percent": memory.percent,
        "used_gb": round(memory.used / (1024**3), 2),
        "total_gb": round(memory.total / (1024**3), 2),
    }


def get_disk():
    disk = psutil.disk_usage("/")
    return {
        "metric": "disk",
        "usage_percent": disk.percent,
        "used_gb": round(disk.used / (1024**3), 2),
        "total_gb": round(disk.total / (1024**3), 2),
    }


def get_battery():
    battery = psutil.sensors_battery()
    if battery is None:
        return {
            "metric": "battery",
            "available": False,
            "status": "Not supported on this device",
        }

    return {
        "metric": "battery",
        "available": True,
        "percent": battery.percent,
        "plugged_in": battery.power_plugged,
        "seconds_left": battery.secsleft,
    }