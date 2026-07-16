import { useState, useEffect } from "react";
import Logo from "./components/Logo";
import { User, Booking, MeetingRoom, TrainingRoom, Payment, Event, SupportTicket } from "./types";
import { seedMeetingRooms, seedTrainingRooms } from "./data";
import MobileSimulator from "./components/MobileSimulator";

export default function App() {
  // --- STATE PERSISTENCE REPRESENTING THE CLEAN EMPTY DATABASE STRUCTURE ---
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem("uco_db_users");
    return saved ? JSON.parse(saved) : [];
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem("uco_db_bookings");
    return saved ? JSON.parse(saved) : [];
  });

  const [meetingRooms, setMeetingRooms] = useState<MeetingRoom[]>(() => {
    const saved = localStorage.getItem("uco_db_meetingrooms");
    // Seed with official spaces if completely uninitialized
    return saved ? JSON.parse(saved) : seedMeetingRooms;
  });

  const [trainingRooms, setTrainingRooms] = useState<TrainingRoom[]>(() => {
    const saved = localStorage.getItem("uco_db_trainingrooms");
    // Seed with official spaces if completely uninitialized
    return saved ? JSON.parse(saved) : seedTrainingRooms;
  });

  const [payments, setPayments] = useState<Payment[]>(() => {
    const saved = localStorage.getItem("uco_db_payments");
    return saved ? JSON.parse(saved) : [];
  });

  const [events, setEvents] = useState<Event[]>(() => {
    const saved = localStorage.getItem("uco_db_events");
    return saved ? JSON.parse(saved) : []; // Empty by default per requirements
  });

  const [supportTickets, setSupportTickets] = useState<SupportTicket[]>(() => {
    const saved = localStorage.getItem("uco_db_tickets");
    return saved ? JSON.parse(saved) : []; // Empty by default per requirements
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem("uco_db_current_user");
    return saved ? JSON.parse(saved) : null;
  });

  // --- SAVE DB CHANGES TO LOCAL STORAGE TO SIMULATE DURABLE PERSISTENCE ---
  useEffect(() => {
    localStorage.setItem("uco_db_users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem("uco_db_bookings", JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem("uco_db_meetingrooms", JSON.stringify(meetingRooms));
  }, [meetingRooms]);

  useEffect(() => {
    localStorage.setItem("uco_db_trainingrooms", JSON.stringify(trainingRooms));
  }, [trainingRooms]);

  useEffect(() => {
    localStorage.setItem("uco_db_payments", JSON.stringify(payments));
  }, [payments]);

  useEffect(() => {
    localStorage.setItem("uco_db_events", JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem("uco_db_tickets", JSON.stringify(supportTickets));
  }, [supportTickets]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("uco_db_current_user", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("uco_db_current_user");
    }
  }, [currentUser]);

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center font-sans p-4 relative overflow-hidden" id="app-root">
      {/* Decorative corporate grid background */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none opacity-50"></div>
      
      {/* Subtle brand ambient accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#00CCA8]/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-1/4 w-[300px] h-[300px] bg-[#0B2A5B]/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Main Container */}
      <div className="w-full max-w-lg flex flex-col items-center z-10 space-y-4">
        {/* Subtle Brand Info in backdrop */}
        <div className="text-center space-y-1 select-none">
          <Logo mode="horizontal" size="sm" light={true} />
          <p className="text-[10px] text-slate-400 uppercase tracking-widest font-mono">Mobile Core Gateway • Thillai Nagar, Trichy</p>
        </div>

        {/* The Phone Container Frame */}
        <div className="w-full flex justify-center">
          <MobileSimulator
            users={users}
            bookings={bookings}
            meetingRooms={meetingRooms}
            trainingRooms={trainingRooms}
            payments={payments}
            events={events}
            supportTickets={supportTickets}
            currentUser={currentUser}
            onUpdateUsers={setUsers}
            onUpdateBookings={setBookings}
            onUpdatePayments={setPayments}
            onUpdateEvents={setEvents}
            onUpdateTickets={setSupportTickets}
            onSetCurrentUser={setCurrentUser}
          />
        </div>

        {/* Clean Sandbox Status Monitor */}
        <div className="w-full max-w-[375px] bg-slate-800/60 border border-slate-700/40 rounded-2xl p-3.5 text-center text-[11px] text-slate-400 space-y-2 shadow-xl backdrop-blur-sm">
          <div className="flex items-center justify-center gap-1.5 text-slate-300 font-semibold font-mono text-[10px]">
            <span className="w-2 h-2 rounded-full bg-[#00CCA8] animate-pulse"></span>
            ACTIVE DURABLE LOCAL STATE
          </div>
          <p className="leading-relaxed font-sans text-[10.5px]">
            Authentic database entities are maintained locally. Logins, ticket filings, registrations, and payment processes update standard structured schemas instantly.
          </p>
        </div>
      </div>
    </div>
  );
}
