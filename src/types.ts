export interface User {
  id: string;
  name: string;
  phone: string;
  email: string;
  company: string;
  createdAt: string;
}

export interface Booking {
  bookingId: string;
  userId: string;
  workspaceType: string; // "Hot Desk" | "Dedicated Desk" | "Private Cabin" | "Meeting Room" | "Training Room"
  startDate: string;
  endDate: string;
  status: "Pending" | "Confirmed" | "Cancelled";
  // Extra fields for visual convenience in mobile app (e.g. details shown to user)
  roomName?: string;
  timeSlot?: string;
  amount?: number;
}

export interface MeetingRoom {
  roomId: string;
  roomName: string;
  capacity: number;
  availability: boolean;
  pricePerHour: number;
  image: string;
}

export interface TrainingRoom {
  roomId: string;
  roomName: string;
  capacity: number;
  availability: boolean;
  pricePerDay: number;
  image: string;
  description: string;
}

export interface Payment {
  paymentId: string;
  bookingId: string;
  amount: number;
  status: "Success" | "Failed";
  paymentDate: string;
}

export interface Event {
  eventId: string;
  title: string;
  description: string;
  eventDate: string;
  time?: string;
  location?: string;
  image?: string;
  registeredUsers?: string[]; // user phones
}

export interface SupportTicket {
  ticketId: string;
  userId: string;
  subject: string;
  status: "Open" | "In Progress" | "Resolved";
  description?: string;
  createdAt?: string;
}
