export const vehicleData = [
  {
    id: "V-01",
    type: "Car",
    distance: 12.4,
    speed: 32,
    closingRate: 4.2,
    risk: "Caution",
    confidence: 94
  },

  {
    id: "V-02",
    type: "Truck",
    distance: 8.7,
    speed: 41,
    closingRate: 8.5,
    risk: "Warning",
    confidence: 91
  },

  {
    id: "V-03",
    type: "Car",
    distance: 25.2,
    speed: 28,
    closingRate: 1.2,
    risk: "Safe",
    confidence: 97
  },

  {
    id: "V-04",
    type: "Bike",
    distance: 6.3,
    speed: 35,
    closingRate: 10.1,
    risk: "Critical",
    confidence: 89
  }
];


export const alertData = [
  {
    id: 1,
    vehicle: "V-04",
    message: "Rapid closing detected",
    severity: "Critical",
    time: "12:42:08"
  },

  {
    id: 2,
    vehicle: "V-02",
    message: "Unsafe following distance",
    severity: "Warning",
    time: "12:41:23"
  },

  {
    id: 3,
    vehicle: "V-01",
    message: "Vehicle approaching",
    severity: "Caution",
    time: "12:39:51"
  }
];