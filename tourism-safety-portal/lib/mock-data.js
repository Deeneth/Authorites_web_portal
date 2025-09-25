const mock = {
  "quick-stats": {
    tourists: 12450,
    activeAlerts: 8,
    missingCases: 3,
    responders: 142,
  },
  alerts: [
    { id: "A-101", name: "Rahul Verma", location: "Jaipur", time: "10:24 AM", severity: "High" },
    { id: "A-102", name: "Ananya Singh", location: "Goa", time: "09:50 AM", severity: "Medium" },
    { id: "A-103", name: "Wei Chen", location: "Leh", time: "Yesterday", severity: "Low" },
  ],
  tourists: [
    {
      id: "P12345",
      name: "Priya Sharma",
      location: "Mumbai",
      phone: "+91 98765 43210",
      emergency: "Mother (+91 98XXXXXX)",
      itinerary: "Gateway of India, Elephanta Caves",
      visited: "Colaba, Marine Drive",
      safetyScore: 92,
      alertHistory: "None",
      placeCode: "MUM-023",
    },
    {
      id: "A99887",
      name: "John Carter",
      location: "Agra",
      phone: "+1 555 0101",
      emergency: "Friend (+1 555 0110)",
      itinerary: "Taj Mahal, Agra Fort",
      visited: "Mehtab Bagh",
      safetyScore: 85,
      alertHistory: "Low alert on 2025-05-22",
      placeCode: "AGR-011",
    },
  ],
  reports: {
    densityByDay: [
      { day: "Mon", density: 1200 },
      { day: "Tue", density: 1320 },
      { day: "Wed", density: 1100 },
      { day: "Thu", density: 1500 },
      { day: "Fri", density: 1700 },
      { day: "Sat", density: 2100 },
      { day: "Sun", density: 1950 },
    ],
    alertTrends: [
      { month: "Jan", alerts: 22 },
      { month: "Feb", alerts: 18 },
      { month: "Mar", alerts: 30 },
      { month: "Apr", alerts: 26 },
      { month: "May", alerts: 34 },
      { month: "Jun", alerts: 28 },
    ],
  },
}

export default mock
