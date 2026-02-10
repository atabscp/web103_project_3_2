// server/data/eventData.js
// Seed dataset for events (assumes locations are inserted in the order shown in locationData.js)

const eventData = [
  // Biratnagar Relief Hub (id = 1)
  {
    title: "Water Filter Distribution",
    date: "2025-10-09",
    time: "10:00",
    image: "https://images.unsplash.com/photo-1526318472351-c75fcf070305?w=1200",
    location_id: 1
  },
  {
    title: "Emergency Food Pack Drive",
    date: "2025-10-12",
    time: "14:30",
    image: "https://images.unsplash.com/photo-1506806732259-39c2d0268443?w=1200",
    location_id: 1
  },

  // Itahari Collection Center (id = 2)
  {
    title: "Blanket & Clothing Sort",
    date: "2025-10-11",
    time: "09:00",
    image: "https://images.unsplash.com/photo-1515523110800-9415d13b84a8?w=1200",
    location_id: 2
  },
  {
    title: "Hygiene Kit Assembly",
    date: "2025-10-18",
    time: "13:00",
    image: "https://images.unsplash.com/photo-1520975940176-59aefdbd6a03?w=1200",
    location_id: 2
  },

  // Janakpurdham Coordination Point (id = 3)
  {
    title: "Medical Triage Camp",
    date: "2025-10-10",
    time: "11:00",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200",
    location_id: 3
  },
  {
    title: "Transport & Evac Briefing",
    date: "2025-10-14",
    time: "16:00",
    image: "https://images.unsplash.com/photo-1482192505345-5655af888cc4?w=1200",
    location_id: 3
  },

  // Bharatpur Logistics Yard (id = 4)
  {
    title: "Tarpaulin & Tent Loading",
    date: "2025-10-13",
    time: "08:30",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
    location_id: 4
  },
  {
    title: "Water Filter Calibration",
    date: "2025-10-20",
    time: "10:30",
    image: "https://images.unsplash.com/photo-1472145246862-b24cf25c0967?w=1200",
    location_id: 4
  },

  // Butwal Community Hall Shelter (id = 5)
  {
    title: "Shelter Setup & Bedding",
    date: "2025-10-07",
    time: "15:00",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200",
    location_id: 5
  },
  {
    title: "Mental Health Support Circle",
    date: "2025-10-16",
    time: "17:30",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1200",
    location_id: 5
  },

  // Nepalgunj Airstrip Drop-off (id = 6)
  {
    title: "Air Cargo Handover",
    date: "2025-10-15",
    time: "12:00",
    image: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=1200",
    location_id: 6
  },
  {
    title: "Nutrition Packs Dispatch",
    date: "2025-10-22",
    time: "09:30",
    image: "https://images.unsplash.com/photo-1526318472351-c75fcf070305?w=1200",
    location_id: 6
  },

  // Dhangadhi Warehouse & Dispatch (id = 7)
  {
    title: "Last-mile Boat Deliveries",
    date: "2025-10-09",
    time: "06:45",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200",
    location_id: 7
  },
  {
    title: "Fuel & Logistics Brief",
    date: "2025-10-19",
    time: "18:00",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1200",
    location_id: 7
  },

  // Gulariya Community Kitchens (id = 8)
  {
    title: "Community Meal Service",
    date: "2025-10-08",
    time: "11:30",
    image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?w=1200",
    location_id: 8
  },
  {
    title: "Dry Ration Refill",
    date: "2025-10-17",
    time: "14:00",
    image: "https://images.unsplash.com/photo-1526318472351-c75fcf070305?w=1200",
    location_id: 8
  }
]

export default eventData
