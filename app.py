facilities = [
    {"name": "Outpatient Department", "status": "open"},
    {"name": "Emergency Care", "status": "open"},
    {"name": "Pharmacy", "status": "open"},
    {"name": "Laboratory", "status": "open"},
]


def show_facilities():
    print("Hospital Facility System")
    for facility in facilities:
        print(f"- {facility['name']}: {facility['status']}")


if __name__ == "__main__":
    show_facilities()
