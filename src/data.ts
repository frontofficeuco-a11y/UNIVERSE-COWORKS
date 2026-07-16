import { MeetingRoom, TrainingRoom } from "./types";

// Seed data representing authentic resources in Universe Coworks
export const seedMeetingRooms: MeetingRoom[] = [
  {
    roomId: "room-galaxy-10",
    roomName: "Galaxy Boardroom",
    capacity: 10,
    availability: true,
    pricePerHour: 700,
    image: "https://images.unsplash.com/photo-1517502884422-41eaaced0168?auto=format&fit=crop&w=600&q=80"
  },
  {
    roomId: "room-nebula-6",
    roomName: "Nebula Executive Suite",
    capacity: 6,
    availability: true,
    pricePerHour: 500,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80"
  }
];

export const seedTrainingRooms: TrainingRoom[] = [
  {
    roomId: "room-supernova-30",
    roomName: "Supernova Training Hall",
    capacity: 30,
    availability: true,
    pricePerDay: 12000,
    image: "https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=600&q=80",
    description: "A flexible classroom or theater-style training hall perfect for workshops, seminars, developer bootcamps, and business webinars."
  }
];

export const faqs = [
  {
    q: "Where is Universe Coworks located in Trichy?",
    a: "We are situated in the prime commercial sector of Trichy, close to premium restaurants, transit networks, and key corporate hubs. Our address is prime and easily accessible."
  },
  {
    q: "Do you assist with GST & Company Registration?",
    a: "Yes! We offer professional Virtual Office packages that include official No Objection Certificates (NOC), Rental Agreements, and utility proofs. Our certified CA associates will help process your GST and Company filings end-to-end."
  },
  {
    q: "Are tea, coffee, and utilities charged separately?",
    a: "No! Gourmet south Indian filter coffee, premium tea varieties, high-speed corporate WiFi, daily cleaning, and power back-ups are fully complimentary with all active desks and pass bookings."
  },
  {
    q: "What are your operational timings?",
    a: "Hot Desk and Day Pass members have access Monday through Saturday, from 09:00 AM to 08:00 PM. Dedicated Desk and Private Cabin members can enjoy secure 24/7 biometric self-access."
  }
];
