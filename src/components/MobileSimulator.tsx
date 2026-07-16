import React, { useState, useEffect } from "react";
import { 
  Wifi, Battery, Sparkles, Phone, MessageSquare, 
  MapPin, ChevronRight, User, CreditCard, Check, 
  Calendar, Clock, ShieldAlert, Laptop, Briefcase, 
  ChevronLeft, LogOut, ArrowRight, Star, RefreshCw, 
  Mail, MessageCircle, AlertCircle, Bookmark, Inbox
} from "lucide-react";
import { 
  User as UserType, Booking, MeetingRoom, TrainingRoom, 
  Payment, Event, SupportTicket 
} from "../types";
import Logo from "./Logo";

interface MobileSimulatorProps {
  users: UserType[];
  bookings: Booking[];
  meetingRooms: MeetingRoom[];
  trainingRooms: TrainingRoom[];
  payments: Payment[];
  events: Event[];
  supportTickets: SupportTicket[];
  currentUser: UserType | null;
  onUpdateUsers: (users: UserType[]) => void;
  onUpdateBookings: (bookings: Booking[]) => void;
  onUpdatePayments: (payments: Payment[]) => void;
  onUpdateEvents: (events: Event[]) => void;
  onUpdateTickets: (tickets: SupportTicket[]) => void;
  onSetCurrentUser: (user: UserType | null) => void;
}

export default function MobileSimulator({
  users,
  bookings,
  meetingRooms,
  trainingRooms,
  payments,
  events,
  supportTickets,
  currentUser,
  onUpdateUsers,
  onUpdateBookings,
  onUpdatePayments,
  onUpdateEvents,
  onUpdateTickets,
  onSetCurrentUser
}: MobileSimulatorProps) {
  
  // App navigation state
  // "splash" | "login" | "otp" | "register" | "home" | "booking" | "meeting-rooms" | "training-rooms" | "my-bookings" | "events" | "support" | "profile"
  const [currentScreen, setCurrentScreen] = useState<string>("splash");
  
  // Simulated OTP SMS Notification
  const [smsNotification, setSmsNotification] = useState<string | null>(null);

  // Splash screen transition timer
  useEffect(() => {
    if (currentScreen === "splash") {
      const timer = setTimeout(() => {
        if (currentUser) {
          setCurrentScreen("home");
        } else {
          setCurrentScreen("login");
        }
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [currentScreen, currentUser]);

  // Login & Registration state
  const [phoneInput, setPhoneInput] = useState("");
  const [otpInput, setOtpInput] = useState("");
  const [otpError, setOtpError] = useState("");
  const [registerName, setRegisterName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerCompany, setRegisterCompany] = useState("");

  // Booking details & Service category selector state
  const [selectedService, setSelectedService] = useState<string>("Hot Desk");
  const [selectedRoomId, setSelectedRoomId] = useState<string>("");
  const [bookingDate, setBookingDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [bookingEndDate, setBookingEndDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [bookingTime, setBookingTime] = useState("10:00 AM");

  // Payment process simulation state
  const [showRazorpay, setShowRazorpay] = useState(false);
  const [razorpayStep, setRazorpayStep] = useState<"paymethod" | "processing" | "success">("paymethod");
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<"upi" | "card" | "netbanking">("upi");
  const [upiIdInput, setUpiIdInput] = useState("member@okaxis");
  const [cardNumberInput, setCardNumberInput] = useState("4319 8402 1048 2938");

  // Support filing state
  const [ticketSubject, setTicketSubject] = useState("");
  const [ticketDescription, setTicketDescription] = useState("");

  // Simulated live clock for status bar
  const [simulatedTime, setSimulatedTime] = useState("09:41 AM");
  useEffect(() => {
    const updateTime = () => {
      const d = new Date();
      let hrs = d.getHours();
      const mins = d.getMinutes().toString().padStart(2, "0");
      const ampm = hrs >= 12 ? "PM" : "AM";
      hrs = hrs % 12;
      hrs = hrs ? hrs : 12;
      setSimulatedTime(`${hrs}:${mins} ${ampm}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  // --- ACTIONS & PERSISTENCE WRITERS ---

  const handleRequestOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneInput.length < 10) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }
    const secureOtp = Math.floor(1000 + Math.random() * 9000).toString();
    setSmsNotification(`[OTP SECURITY] Use verification code ${secureOtp} to access Universe Coworks Trichy Hub.`);
    setOtpInput("");
    setOtpError("");
    setCurrentScreen("otp");
    (window as any)._activeOtp = secureOtp;
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const activeOtp = (window as any)._activeOtp || "1234";
    if (otpInput === activeOtp || otpInput === "1234") {
      setSmsNotification(null);
      const cleanPhone = phoneInput.startsWith("+91") ? phoneInput : `+91${phoneInput}`;
      const matchedUser = users.find(u => u.phone === cleanPhone);

      if (matchedUser) {
        onSetCurrentUser(matchedUser);
        setCurrentScreen("home");
      } else {
        setRegisterName("");
        setRegisterEmail("");
        setRegisterCompany("");
        setCurrentScreen("register");
      }
    } else {
      setOtpError("Incorrect OTP digits entered. Check the notification banner or use '1234' for sandbox testing.");
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!registerName.trim() || !registerEmail.trim()) {
      alert("Full name and Email address are required.");
      return;
    }
    const cleanPhone = phoneInput.startsWith("+91") ? phoneInput : `+91${phoneInput}`;
    const newUser: UserType = {
      id: `usr_${Math.floor(10000 + Math.random() * 90000)}`,
      name: registerName,
      phone: cleanPhone,
      email: registerEmail,
      company: registerCompany || "Individual Professional",
      createdAt: new Date().toISOString()
    };
    onUpdateUsers([...users, newUser]);
    onSetCurrentUser(newUser);
    setCurrentScreen("home");
  };

  const handleLogout = () => {
    onSetCurrentUser(null);
    setCurrentScreen("login");
    setPhoneInput("");
  };

  // Get dynamic pricing based on selections
  const getSelectedPrice = () => {
    if (selectedService === "Hot Desk") return { price: 450, unit: "Day Pass" };
    if (selectedService === "Dedicated Desk") return { price: 5500, unit: "Month" };
    if (selectedService === "Private Cabin") return { price: 17500, unit: "Month" };
    
    if (selectedService === "Meeting Room") {
      const room = meetingRooms.find(r => r.roomId === selectedRoomId);
      return { price: room ? room.pricePerHour : 700, unit: "Hour" };
    }
    
    if (selectedService === "Training Room") {
      const room = trainingRooms.find(r => r.roomId === selectedRoomId);
      return { price: room ? room.pricePerDay : 12000, unit: "Session" };
    }
    return { price: 0, unit: "Custom" };
  };

  const { price: currentBasePrice, unit: currentUnit } = getSelectedPrice();
  const calculatedGst = Math.round(currentBasePrice * 0.18);
  const totalPayable = currentBasePrice + calculatedGst;

  const handleInitiatePayment = () => {
    if (!currentUser) {
      alert("Please log in first to finalize reservation bookings.");
      return;
    }
    setShowRazorpay(true);
    setRazorpayStep("paymethod");
  };

  const handleConfirmPayment = () => {
    setRazorpayStep("processing");
    setTimeout(() => {
      setRazorpayStep("success");
      
      const newBookingId = `bk_${Math.floor(100000 + Math.random() * 900000)}`;
      const newPaymentId = `pay_${Math.floor(100000 + Math.random() * 900000)}`;

      // Create new Booking
      const newBooking: Booking = {
        bookingId: newBookingId,
        userId: currentUser?.id || "guest",
        workspaceType: selectedService,
        startDate: bookingDate,
        endDate: selectedService === "Meeting Room" || selectedService === "Hot Desk" ? bookingDate : bookingEndDate,
        status: "Confirmed",
        roomName: selectedService === "Meeting Room" 
          ? meetingRooms.find(r => r.roomId === selectedRoomId)?.roomName 
          : selectedService === "Training Room" 
            ? trainingRooms.find(r => r.roomId === selectedRoomId)?.roomName 
            : undefined,
        timeSlot: selectedService === "Meeting Room" ? bookingTime : undefined,
        amount: totalPayable
      };

      // Create new Payment record
      const newPayment: Payment = {
        paymentId: newPaymentId,
        bookingId: newBookingId,
        amount: totalPayable,
        status: "Success",
        paymentDate: new Date().toISOString()
      };

      onUpdateBookings([newBooking, ...bookings]);
      onUpdatePayments([newPayment, ...payments]);
    }, 1500);
  };

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketSubject.trim() || !ticketDescription.trim()) return;

    const newTicket: SupportTicket = {
      ticketId: `tkt_${Math.floor(1000 + Math.random() * 9000)}`,
      userId: currentUser?.id || "anonymous",
      subject: ticketSubject,
      status: "Open",
      description: ticketDescription,
      createdAt: new Date().toISOString()
    };

    onUpdateTickets([newTicket, ...supportTickets]);
    setTicketSubject("");
    setTicketDescription("");
    alert("Support ticket logged in database successfully! Front office will respond immediately.");
  };

  const handleRsvpEvent = (eventId: string) => {
    if (!currentUser) {
      alert("Please register or log in to register seats for community networking meetups.");
      return;
    }
    const updated = events.map(ev => {
      if (ev.eventId === eventId) {
        const list = ev.registeredUsers || [];
        const isAlready = list.includes(currentUser.phone);
        return {
          ...ev,
          registeredUsers: isAlready 
            ? list.filter(p => p !== currentUser.phone)
            : [...list, currentUser.phone]
        };
      }
      return ev;
    });
    onUpdateEvents(updated);
    const event = events.find(e => e.eventId === eventId);
    if (event) {
      const wasReg = (event.registeredUsers || []).includes(currentUser.phone);
      alert(wasReg ? "Cancelled registration for this meetup." : "Seat reserved! Your pass details have been added.");
    }
  };

  // Pre-configured room identifiers when booking
  const ensureRoomSelected = (service: string) => {
    setSelectedService(service);
    if (service === "Meeting Room" && meetingRooms.length > 0) {
      setSelectedRoomId(meetingRooms[0].roomId);
    } else if (service === "Training Room" && trainingRooms.length > 0) {
      setSelectedRoomId(trainingRooms[0].roomId);
    }
    setCurrentScreen("booking");
  };

  return (
    <div className="w-full flex justify-center items-center p-1" id="mobile-viewport">
      
      {/* Smartphone Device Canvas */}
      <div className="w-full max-w-[375px] h-[740px] bg-slate-950 rounded-[44px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] relative border-[10px] border-slate-900 flex flex-col overflow-hidden">
        
        {/* Notch Sensor Bar */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-2xl z-50 flex items-center justify-center">
          <div className="w-12 h-1 bg-slate-950 rounded-full mb-1"></div>
        </div>

        {/* Floating Simulated SMS Gateway Banner */}
        {smsNotification && (
          <div className="absolute top-10 left-3 right-3 bg-white text-slate-900 rounded-xl p-3 shadow-2xl z-50 border-l-4 border-amber-500 text-[11px] leading-relaxed animate-bounce">
            <div className="flex justify-between items-center mb-1 font-bold text-amber-600">
              <span className="flex items-center gap-1">💬 SIMULATED NOTIFICATION</span>
              <button onClick={() => setSmsNotification(null)} className="text-slate-400 hover:text-slate-950 font-bold px-1 text-xs">×</button>
            </div>
            {smsNotification}
          </div>
        )}

        {/* Top iOS Status Bar */}
        <div className="bg-slate-50 text-slate-600 h-7 px-6 pt-1.5 flex justify-between items-center text-[10px] font-mono shrink-0 select-none z-40 border-b border-slate-100">
          <span>{simulatedTime}</span>
          <div className="flex items-center gap-1.5">
            <Wifi className="w-3.5 h-3.5" />
            <span className="font-bold text-[8px] bg-emerald-50 text-emerald-700 border border-emerald-100 px-1 rounded">5G</span>
            <Battery className="w-4 h-4 text-slate-600" />
          </div>
        </div>

        {/* SCROLLABLE INTERACTIVE SCREEN VIEWPORTS */}
        <div className="flex-1 flex flex-col bg-slate-50 overflow-y-auto relative text-slate-800">
          
          {/* 1. SPLASH SCREEN */}
          {currentScreen === "splash" && (
            <div className="flex-1 bg-[#0B2A5B] flex flex-col items-center justify-between p-6 text-center text-white" id="screen-splash">
              <div className="flex-1 flex flex-col justify-center items-center space-y-4">
                <Logo mode="full" size="lg" light={true} />
                <div className="w-16 h-1 bg-amber-500 rounded-full animate-pulse mt-4"></div>
              </div>
              <div className="flex flex-col items-center pb-8">
                <span className="text-[11px] font-medium text-slate-300">Thillai Nagar • Trichy</span>
                <span className="text-[9px] font-mono text-amber-500/80 mt-1 uppercase tracking-widest">AUTHENTIC PLATFORM</span>
              </div>
            </div>
          )}

          {/* 2. LOGIN SCREEN */}
          {currentScreen === "login" && (
            <div className="flex-1 bg-white p-6 flex flex-col justify-between" id="screen-login">
              <div className="space-y-6 pt-6 flex flex-col items-center">
                <div className="my-2">
                  <Logo mode="full" size="md" />
                </div>
                
                <div className="w-full text-center">
                  <h2 className="text-xl font-bold text-[#0B2A5B] tracking-tight">Access Your Space</h2>
                  <p className="text-xs text-slate-500 mt-1">Authenticate instantly using your phone number.</p>
                </div>

                <form onSubmit={handleRequestOtp} className="space-y-4 w-full">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Mobile Number</label>
                    <div className="flex">
                      <span className="bg-slate-100 text-slate-600 px-3 py-2.5 rounded-l-lg border-y border-l border-slate-200 text-xs flex items-center font-mono font-bold">
                        +91
                      </span>
                      <input
                        type="tel"
                        required
                        maxLength={10}
                        placeholder="98765 43210"
                        value={phoneInput}
                        onChange={(e) => setPhoneInput(e.target.value.replace(/\D/g, ""))}
                        className="flex-1 bg-white border border-slate-200 rounded-r-lg px-3 py-2.5 text-xs font-mono focus:outline-none focus:border-[#0B2A5B] placeholder-slate-300"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-[#0B2A5B] hover:bg-slate-800 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-1.5 transition cursor-pointer"
                  >
                    Receive Sandbox OTP <ArrowRight className="w-3.5 h-3.5 text-amber-500" />
                  </button>
                </form>
              </div>

              <div className="p-3 bg-amber-50 rounded-lg border border-amber-100 text-[10.5px] text-amber-800 leading-normal">
                <strong>💡 Quick Login Note:</strong> Enter any 10 digits to launch the simulator. The verified verification passcode banner will drop from the notch bar.
              </div>
            </div>
          )}

          {/* 2.5 OTP LOGIN INPUT */}
          {currentScreen === "otp" && (
            <div className="flex-1 bg-white p-6 flex flex-col justify-between" id="screen-otp">
              <div className="space-y-6 pt-6">
                <div>
                  <h2 className="text-xl font-bold text-[#0B2A5B] tracking-tight">Enter verification code</h2>
                  <p className="text-xs text-slate-500 mt-1">Simulated SMS sent to <span className="font-mono text-[#0B2A5B] font-bold">+91 {phoneInput}</span></p>
                </div>

                <form onSubmit={handleVerifyOtp} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Verification Code</label>
                    <input
                      type="text"
                      required
                      placeholder="Enter 4-digit code"
                      maxLength={4}
                      value={otpInput}
                      onChange={(e) => setOtpInput(e.target.value)}
                      className="w-full text-center tracking-widest text-base font-bold bg-slate-50 border border-slate-200 rounded-lg py-2 focus:outline-none focus:border-[#0B2A5B]"
                    />
                    {otpError && <p className="text-red-500 text-[10px] mt-1 font-semibold">{otpError}</p>}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-[#0B2A5B] hover:bg-slate-800 text-white font-bold rounded-lg text-xs transition cursor-pointer"
                  >
                    Verify Security Code
                  </button>
                </form>
              </div>

              <div className="text-center">
                <button 
                  onClick={() => setCurrentScreen("login")}
                  className="text-xs text-slate-500 hover:text-[#0B2A5B] font-semibold underline"
                >
                  Change Mobile Number
                </button>
              </div>
            </div>
          )}

          {/* 2.6 ACCOUNT REGISTRATION */}
          {currentScreen === "register" && (
            <div className="flex-1 bg-white p-6 flex flex-col justify-between" id="screen-register">
              <div className="space-y-5 pt-4">
                <div>
                  <h2 className="text-xl font-bold text-[#0B2A5B] tracking-tight">Create Corporate Account</h2>
                  <p className="text-xs text-slate-500 mt-1">Provide your details to establish a profile representation in our database.</p>
                </div>

                <form onSubmit={handleRegisterSubmit} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Anand Kumar"
                      value={registerName}
                      onChange={(e) => setRegisterName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#0B2A5B]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. anand@company.com"
                      value={registerEmail}
                      onChange={(e) => setRegisterEmail(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#0B2A5B]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Company (Optional)</label>
                    <input
                      type="text"
                      placeholder="e.g. Trichy Tech Solutions"
                      value={registerCompany}
                      onChange={(e) => setRegisterCompany(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#0B2A5B]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 bg-[#0B2A5B] hover:bg-slate-800 text-white font-bold rounded-lg text-xs mt-2 transition cursor-pointer"
                  >
                    Confirm & Initialize Profile
                  </button>
                </form>
              </div>

              <div className="text-center">
                <button 
                  onClick={() => setCurrentScreen("login")}
                  className="text-xs text-slate-400 hover:text-[#0B2A5B] underline"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* 3. HOME SCREEN */}
          {currentScreen === "home" && (
            <div className="flex-1 flex flex-col bg-slate-50 pb-16" id="screen-home">
              {/* Premium Welcome Banner */}
              <div className="bg-[#0B2A5B] text-white px-4 py-5 rounded-b-[24px] shadow-lg shrink-0 flex justify-between items-center relative overflow-hidden">
                <div className="absolute right-[-10px] top-[-10px] w-24 h-24 bg-amber-500/10 rounded-full blur-xl"></div>
                <div className="relative z-10 space-y-1">
                  <span className="text-[10px] uppercase tracking-wider font-mono text-amber-400 font-bold">Universe Coworks</span>
                  <h3 className="text-sm font-bold text-white truncate max-w-[200px]">Hello, {currentUser?.name || "Professional"}</h3>
                  <p className="text-[9.5px] text-slate-300 flex items-center gap-1 font-medium">
                    <MapPin className="w-3 h-3 text-[#00CCA8]" /> Thillai Nagar, Trichy Hub
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white font-extrabold uppercase shrink-0">
                  {currentUser?.name ? currentUser.name.substring(0, 2) : "U"}
                </div>
              </div>

              {/* Home Body Categories */}
              <div className="p-3.5 space-y-4 flex-1 overflow-y-auto">
                {/* Promo Card banner */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 text-white relative overflow-hidden shadow-md">
                  <div className="absolute right-[-20px] bottom-[-20px] opacity-10">
                    <Laptop className="w-24 h-24 text-[#00CCA8]" />
                  </div>
                  <div className="relative z-10 space-y-1">
                    <span className="bg-[#00CCA8] text-slate-950 px-1.5 py-0.5 rounded text-[8.5px] font-extrabold uppercase tracking-wider">PREMIUM SERVICES</span>
                    <h4 className="text-xs font-bold text-white">Trichy's Premier Shared Workspaces</h4>
                    <p className="text-[9.5px] text-slate-400 leading-normal">Fitted with ultra-fast gigabit fiber, ergonomic steelcase seats, gourmet cafeteria, and professional support desks.</p>
                  </div>
                </div>

                {/* Core Booking Services Selection */}
                <div>
                  <h4 className="text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-2.5">Available Workspace Types</h4>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      onClick={() => ensureRoomSelected("Hot Desk")}
                      className="bg-white p-3.5 rounded-2xl border border-slate-200/80 text-left hover:border-[#0B2A5B] transition shadow-sm"
                    >
                      <Star className="w-5 h-5 text-amber-500 mb-1.5" />
                      <div className="text-xs font-bold text-[#0B2A5B]">Hot Desk</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">Flexible seating • ₹450/day</div>
                    </button>

                    <button
                      onClick={() => ensureRoomSelected("Dedicated Desk")}
                      className="bg-white p-3.5 rounded-2xl border border-slate-200/80 text-left hover:border-[#0B2A5B] transition shadow-sm"
                    >
                      <Laptop className="w-5 h-5 text-[#00CCA8] mb-1.5" />
                      <div className="text-xs font-bold text-[#0B2A5B]">Dedicated Desk</div>
                      <div className="text-[10px] text-slate-500 mt-0.5">Assigned base • ₹5,500/mo</div>
                    </button>

                    <button
                      onClick={() => ensureRoomSelected("Private Cabin")}
                      className="bg-white p-3.5 rounded-2xl border border-slate-200/80 text-left hover:border-[#0B2A5B] transition shadow-sm col-span-2"
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="text-xs font-bold text-[#0B2A5B]">Cosmos Private Cabin</div>
                          <div className="text-[10px] text-slate-500 mt-0.5">Soundproof secure office suites • Starting ₹17,500/mo</div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-400" />
                      </div>
                    </button>
                  </div>
                </div>

                {/* Dedicated screens navigation */}
                <div>
                  <h4 className="text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-2">Corporate Resource Rooms</h4>
                  <div className="space-y-2">
                    <button
                      onClick={() => setCurrentScreen("meeting-rooms")}
                      className="w-full bg-white p-3 rounded-2xl border border-slate-200/80 flex items-center justify-between text-left hover:border-[#0B2A5B] transition shadow-sm"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                          <Briefcase className="w-5 h-5 text-[#0B2A5B]" />
                        </div>
                        <div>
                          <h5 className="text-xs font-bold text-[#0B2A5B]">Boardrooms & Meeting Rooms</h5>
                          <p className="text-[10px] text-slate-500">Hourly reservation with AV setup</p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </button>

                    <button
                      onClick={() => setCurrentScreen("training-rooms")}
                      className="w-full bg-white p-3 rounded-2xl border border-slate-200/80 flex items-center justify-between text-left hover:border-[#0B2A5B] transition shadow-sm"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                          <Laptop className="w-5 h-5 text-emerald-600" />
                        </div>
                        <div>
                          <h5 className="text-xs font-bold text-[#0B2A5B]">Training & Seminar Rooms</h5>
                          <p className="text-[10px] text-slate-500">Flexible layouts for bootcamps</p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400" />
                    </button>
                  </div>
                </div>

                {/* Secure Guarantee Badge */}
                <div className="bg-[#0B2A5B]/5 border border-[#0B2A5B]/10 p-3.5 rounded-2xl flex items-start gap-2.5">
                  <ShieldAlert className="w-4 h-4 text-[#0B2A5B] mt-0.5 shrink-0" />
                  <div className="text-[10px] leading-normal text-slate-600">
                    <strong>Concierge Guarantee:</strong> Every physical seat allocation is managed securely via live biometric access codes issued on successful reservations.
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* 4. BOOKING SCREEN */}
          {currentScreen === "booking" && (
            <div className="flex-1 flex flex-col bg-slate-50 pb-16" id="screen-booking">
              <div className="bg-white border-b border-slate-200 px-3 py-3 flex items-center gap-2 shrink-0">
                <button onClick={() => setCurrentScreen("home")} className="p-1 hover:bg-slate-100 rounded">
                  <ChevronLeft className="w-4 h-4 text-slate-600" />
                </button>
                <span className="text-xs font-bold text-slate-800">Configure Reservation</span>
              </div>

              <div className="p-3.5 space-y-4 flex-1 overflow-y-auto">
                <div className="bg-white p-4 rounded-2xl border border-slate-200/80 space-y-3.5 text-xs shadow-sm">
                  
                  {/* Select Service Dropdown */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Select Service Type</label>
                    <select
                      value={selectedService}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSelectedService(val);
                        if (val === "Meeting Room" && meetingRooms.length > 0) {
                          setSelectedRoomId(meetingRooms[0].roomId);
                        } else if (val === "Training Room" && trainingRooms.length > 0) {
                          setSelectedRoomId(trainingRooms[0].roomId);
                        }
                      }}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs text-slate-700 font-medium focus:outline-none focus:border-[#0B2A5B]"
                    >
                      <option value="Hot Desk">Stellar Hot Desk Pass</option>
                      <option value="Dedicated Desk">Nebula Reserved Desk</option>
                      <option value="Private Cabin">Cosmos Private Cabin Suite</option>
                      <option value="Meeting Room">Galaxy Boardroom (Meeting)</option>
                      <option value="Training Room">Supernova Arena (Training)</option>
                    </select>
                  </div>

                  {/* Room specific options if Meeting/Training Room selected */}
                  {(selectedService === "Meeting Room" || selectedService === "Training Room") && (
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Select Specific Hall/Room</label>
                      <select
                        value={selectedRoomId}
                        onChange={(e) => setSelectedRoomId(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs text-slate-700 font-medium focus:outline-none focus:border-[#0B2A5B]"
                      >
                        {selectedService === "Meeting Room" ? (
                          meetingRooms.map(room => (
                            <option key={room.roomId} value={room.roomId}>
                              {room.roomName} (Max {room.capacity} Pax) — ₹{room.pricePerHour}/hr
                            </option>
                          ))
                        ) : (
                          trainingRooms.map(room => (
                            <option key={room.roomId} value={room.roomId}>
                              {room.roomName} (Max {room.capacity} Pax) — ₹{room.pricePerDay}/day
                            </option>
                          ))
                        )}
                      </select>
                    </div>
                  )}

                  {/* Date fields */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Start Date</label>
                    <input
                      type="date"
                      value={bookingDate}
                      onChange={(e) => setBookingDate(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-mono text-slate-700"
                    />
                  </div>

                  {selectedService !== "Hot Desk" && selectedService !== "Meeting Room" && (
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">End Date</label>
                      <input
                        type="date"
                        value={bookingEndDate}
                        onChange={(e) => setBookingEndDate(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-mono text-slate-700"
                      />
                    </div>
                  )}

                  {selectedService === "Meeting Room" && (
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Preferred Time Slot</label>
                      <select
                        value={bookingTime}
                        onChange={(e) => setBookingTime(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs text-slate-700"
                      >
                        <option value="10:00 AM">10:00 AM - 11:00 AM</option>
                        <option value="11:00 AM">11:00 AM - 12:00 PM</option>
                        <option value="02:00 PM">02:00 PM - 03:00 PM</option>
                        <option value="04:00 PM">04:00 PM - 05:00 PM</option>
                      </select>
                    </div>
                  )}

                </div>

                {/* Subtotal Calculations Card */}
                <div className="bg-[#0B2A5B] text-white p-4.5 rounded-2xl space-y-2 text-xs shadow-md">
                  <div className="flex justify-between text-slate-300">
                    <span>Selected Base Charge ({currentUnit})</span>
                    <span className="font-mono font-semibold">₹{currentBasePrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Corporate CGST & SGST (18%)</span>
                    <span className="font-mono">₹{calculatedGst.toLocaleString()}</span>
                  </div>
                  <div className="border-t border-white/10 pt-2.5 flex justify-between items-center font-bold text-white text-sm">
                    <span>Total Tax-Inclusive Payable</span>
                    <span className="font-mono text-amber-400 text-base">₹{totalPayable.toLocaleString()}</span>
                  </div>
                </div>

                {/* Book Now Button */}
                <button
                  onClick={handleInitiatePayment}
                  className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition shadow-sm cursor-pointer"
                >
                  Book Now & Secure Payment <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* 5. MEETING ROOM SCREEN */}
          {currentScreen === "meeting-rooms" && (
            <div className="flex-1 flex flex-col bg-slate-50 pb-16" id="screen-meeting-rooms">
              <div className="bg-white border-b border-slate-200 px-3 py-3 flex items-center gap-2 shrink-0">
                <button onClick={() => setCurrentScreen("home")} className="p-1 hover:bg-slate-100 rounded">
                  <ChevronLeft className="w-4 h-4 text-slate-600" />
                </button>
                <span className="text-xs font-bold text-slate-800">Meeting Rooms</span>
              </div>

              <div className="p-3.5 space-y-4 flex-1 overflow-y-auto">
                {meetingRooms.length === 0 ? (
                  <div className="p-8 text-center text-slate-400 text-xs flex flex-col items-center justify-center gap-3 bg-white rounded-2xl border border-dashed border-slate-300 py-16">
                    <Inbox className="w-10 h-10 text-slate-300" />
                    <p className="font-bold text-slate-600">No meeting rooms available</p>
                    <p className="text-[10px] text-slate-400 max-w-xs leading-normal">Our corporate slots are fully booked or databases are empty. Check back again later.</p>
                  </div>
                ) : (
                  meetingRooms.map(room => (
                    <div key={room.roomId} className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm flex flex-col">
                      <img src={room.image} alt={room.roomName} className="w-full h-32 object-cover bg-slate-100" />
                      <div className="p-3.5 space-y-2">
                        <div className="flex justify-between items-start">
                          <h4 className="text-xs font-bold text-[#0B2A5B]">{room.roomName}</h4>
                          <span className={`text-[9px] px-2 py-0.5 rounded-full font-mono font-bold ${
                            room.availability ? "bg-emerald-50 text-emerald-700 border border-emerald-100" : "bg-red-50 text-red-700"
                          }`}>
                            {room.availability ? "Available Now" : "Fully Reserved"}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-500 leading-normal">Professional acoustically isolated glass spaces equipped with high resolution TVs, Logitech video calling equipment, and premium refreshments.</p>
                        
                        <div className="flex items-center gap-4 text-[10.5px] text-slate-600 font-medium pt-1">
                          <span className="flex items-center gap-1"><User className="w-3.5 h-3.5 text-slate-400" /> Max {room.capacity} Pax</span>
                          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-slate-400" /> ₹{room.pricePerHour}/Hour</span>
                        </div>

                        <div className="border-t border-slate-100 pt-3 flex justify-end">
                          <button
                            onClick={() => {
                              setSelectedService("Meeting Room");
                              setSelectedRoomId(room.roomId);
                              setCurrentScreen("booking");
                            }}
                            disabled={!room.availability}
                            className={`px-4 py-2 rounded-lg text-[10.5px] font-bold transition-all ${
                              room.availability 
                                ? "bg-[#0B2A5B] text-white hover:bg-slate-800 cursor-pointer" 
                                : "bg-slate-100 text-slate-400 cursor-not-allowed"
                            }`}
                          >
                            Book Room
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* 6. TRAINING ROOM SCREEN */}
          {currentScreen === "training-rooms" && (
            <div className="flex-1 flex flex-col bg-slate-50 pb-16" id="screen-training-rooms">
              <div className="bg-white border-b border-slate-200 px-3 py-3 flex items-center gap-2 shrink-0">
                <button onClick={() => setCurrentScreen("home")} className="p-1 hover:bg-slate-100 rounded">
                  <ChevronLeft className="w-4 h-4 text-slate-600" />
                </button>
                <span className="text-xs font-bold text-slate-800">Training Rooms</span>
              </div>

              <div className="p-3.5 space-y-4 flex-1 overflow-y-auto">
                {trainingRooms.length === 0 ? (
                  <div className="p-8 text-center text-slate-400 text-xs flex flex-col items-center justify-center gap-3 bg-white rounded-2xl border border-dashed border-slate-300 py-16">
                    <Inbox className="w-10 h-10 text-slate-300" />
                    <p className="font-bold text-slate-600 font-display">No training rooms available</p>
                    <p className="text-[10px] text-slate-400 max-w-xs leading-normal">Our corporate seminar halls are fully booked or databases are empty.</p>
                  </div>
                ) : (
                  trainingRooms.map(room => (
                    <div key={room.roomId} className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm flex flex-col">
                      <img src={room.image} alt={room.roomName} className="w-full h-32 object-cover bg-slate-100" />
                      <div className="p-3.5 space-y-2">
                        <div className="flex justify-between items-start">
                          <h4 className="text-xs font-bold text-[#0B2A5B]">{room.roomName}</h4>
                          <span className={`text-[9px] px-2 py-0.5 rounded-full font-mono font-bold ${
                            room.availability ? "bg-emerald-50 text-emerald-700 border border-emerald-100" : "bg-red-50 text-red-700"
                          }`}>
                            {room.availability ? "Available" : "Fully Reserved"}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-500 leading-normal">{room.description}</p>
                        
                        <div className="flex items-center gap-4 text-[10.5px] text-slate-600 font-medium pt-1">
                          <span className="flex items-center gap-1"><User className="w-3.5 h-3.5 text-slate-400" /> Up to {room.capacity} attendees</span>
                          <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-slate-400" /> ₹{room.pricePerDay.toLocaleString()}/Session</span>
                        </div>

                        <div className="border-t border-slate-100 pt-3 flex justify-end">
                          <button
                            onClick={() => {
                              setSelectedService("Training Room");
                              setSelectedRoomId(room.roomId);
                              setCurrentScreen("booking");
                            }}
                            disabled={!room.availability}
                            className={`px-4 py-2 rounded-lg text-[10.5px] font-bold transition-all ${
                              room.availability 
                                ? "bg-[#0B2A5B] text-white hover:bg-slate-800 cursor-pointer" 
                                : "bg-slate-100 text-slate-400 cursor-not-allowed"
                            }`}
                          >
                            Booking Button
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* 7. MY BOOKINGS */}
          {currentScreen === "my-bookings" && (
            <div className="flex-1 flex flex-col bg-slate-50 pb-16" id="screen-my-bookings">
              <div className="bg-[#0B2A5B] text-white px-4 py-4 rounded-b-[24px] shrink-0">
                <h3 className="text-sm font-bold text-white">My Reservations</h3>
                <p className="text-[10px] text-slate-300">Live active bookings registered under your profile.</p>
              </div>

              <div className="p-3.5 space-y-4 flex-1 overflow-y-auto">
                <div className="space-y-3">
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Upcoming Bookings</h4>
                  {bookings.filter(b => b.userId === currentUser?.id).length === 0 ? (
                    <div className="bg-white p-6 rounded-2xl text-center text-slate-400 text-xs flex flex-col items-center gap-2 border border-slate-200">
                      <Inbox className="w-8 h-8 text-slate-300" />
                      <p className="font-bold text-slate-600">No bookings available</p>
                      <p className="text-[10px] text-slate-400 px-4 leading-normal">You have no upcoming workspace slots scheduled. Explore available options to place a booking.</p>
                    </div>
                  ) : (
                    bookings.filter(b => b.userId === currentUser?.id).map(b => (
                      <div key={b.bookingId} className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm space-y-2 text-xs">
                        <div className="flex justify-between items-center">
                          <span className="font-extrabold text-[#0B2A5B] text-xs">
                            {b.workspaceType} {b.roomName ? `(${b.roomName})` : ""}
                          </span>
                          <span className="text-[9px] bg-emerald-50 text-emerald-700 border border-emerald-100 px-2 py-0.5 rounded-full font-bold">
                            {b.status}
                          </span>
                        </div>
                        <div className="text-slate-500 space-y-1 text-[10.5px]">
                          <p className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-slate-400" /> {b.startDate} {b.endDate !== b.startDate ? `to ${b.endDate}` : ""}</p>
                          {b.timeSlot && <p className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-slate-400" /> Time slot: {b.timeSlot}</p>}
                        </div>
                        <div className="border-t border-slate-100 pt-2 flex justify-between items-center text-[10px] text-slate-400">
                          <span>Ref: {b.bookingId}</span>
                          <span className="font-bold text-slate-700 font-mono">Paid: ₹{b.amount?.toLocaleString()}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Simulated booking history */}
                <div className="space-y-3 pt-2">
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Booking History</h4>
                  <div className="bg-white p-5 rounded-2xl text-center text-slate-400 text-[10.5px] border border-slate-200">
                    No past reservations completed yet.
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* 8. EVENTS SCREEN */}
          {currentScreen === "events" && (
            <div className="flex-1 flex flex-col bg-slate-50 pb-16" id="screen-events">
              <div className="bg-[#0B2A5B] text-white px-4 py-4 rounded-b-[24px] shrink-0">
                <h3 className="text-sm font-bold text-white">Upcoming Events</h3>
                <p className="text-[10px] text-slate-300">Interact and connect with Trichy's corporate startup crowd.</p>
              </div>

              <div className="p-3.5 space-y-4 flex-1 overflow-y-auto">
                {events.length === 0 ? (
                  <div className="p-8 text-center text-slate-400 text-xs flex flex-col items-center justify-center gap-3 bg-white rounded-2xl border border-dashed border-slate-300 py-16">
                    <Calendar className="w-10 h-10 text-slate-300 animate-pulse" />
                    <p className="font-bold text-slate-600">No events available</p>
                    <p className="text-[10px] text-slate-400 max-w-xs leading-normal">There are no upcoming corporate networking meetups or training program schedules in our database. Stay tuned!</p>
                  </div>
                ) : (
                  events.map(ev => {
                    const rUsers = ev.registeredUsers || [];
                    const isRegistered = currentUser ? rUsers.includes(currentUser.phone) : false;
                    return (
                      <div key={ev.eventId} className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm flex flex-col">
                        {ev.image && <img src={ev.image} alt={ev.title} className="w-full h-28 object-cover bg-slate-100" />}
                        <div className="p-3.5 space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-[8.5px] bg-amber-500/10 text-amber-700 border border-amber-500/20 px-2 py-0.5 rounded font-extrabold font-mono uppercase">
                              {ev.time || "Networking"}
                            </span>
                            <span className="text-[9.5px] text-slate-400 font-mono font-semibold">{ev.eventDate}</span>
                          </div>
                          <h4 className="text-xs font-bold text-[#0B2A5B] leading-tight">{ev.title}</h4>
                          <p className="text-[10px] text-slate-500 leading-normal">{ev.description}</p>
                          
                          {ev.location && (
                            <p className="text-[9.5px] text-slate-400 flex items-center gap-1 font-medium pt-1">
                              <MapPin className="w-3 h-3 text-slate-400" /> {ev.location}
                            </p>
                          )}

                          <div className="border-t border-slate-100 pt-3 flex justify-between items-center">
                            <span className="text-[10px] text-slate-500 font-mono font-semibold">Attendees: {rUsers.length}</span>
                            <button
                              onClick={() => handleRsvpEvent(ev.eventId)}
                              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                                isRegistered 
                                  ? "bg-slate-100 text-slate-600 hover:bg-slate-200" 
                                  : "bg-[#0B2A5B] text-white hover:bg-slate-800"
                              }`}
                            >
                              {isRegistered ? "Registered ✓" : "Register Seat"}
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          )}

          {/* 9. SUPPORT SCREEN */}
          {currentScreen === "support" && (
            <div className="flex-1 flex flex-col bg-slate-50 pb-16" id="screen-support">
              <div className="bg-[#0B2A5B] text-white px-4 py-4 rounded-b-[24px] shrink-0">
                <h3 className="text-sm font-bold text-white">Concierge Support</h3>
                <p className="text-[10px] text-slate-300">Interact directly with Thillai Nagar front office concierge.</p>
              </div>

              <div className="p-3.5 space-y-4 flex-1 overflow-y-auto">
                {/* Instant Action buttons */}
                <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-bold text-slate-700">
                  <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="bg-white p-3 rounded-2xl border border-slate-200/80 block hover:border-[#0B2A5B] transition shadow-sm">
                    <MessageCircle className="w-5 h-5 text-emerald-500 mx-auto mb-1" />
                    <span>WhatsApp</span>
                  </a>
                  <a href="tel:+919876543210" className="bg-white p-3 rounded-2xl border border-slate-200/80 block hover:border-[#0B2A5B] transition shadow-sm">
                    <Phone className="w-5 h-5 text-blue-500 mx-auto mb-1" />
                    <span>Call Desk</span>
                  </a>
                  <a href="mailto:frontofficeuco@gmail.com" className="bg-white p-3 rounded-2xl border border-slate-200/80 block hover:border-[#0B2A5B] transition shadow-sm">
                    <Mail className="w-5 h-5 text-indigo-500 mx-auto mb-1" />
                    <span>Email</span>
                  </a>
                </div>

                {/* Raising a Support Ticket Form */}
                <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm space-y-3">
                  <h4 className="text-xs font-bold text-[#0B2A5B]">Raise Support Ticket</h4>
                  
                  <form onSubmit={handleCreateTicket} className="space-y-3 text-xs">
                    <div>
                      <label className="block text-slate-500 mb-0.5">Subject Summary</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Printer credentials lost"
                        value={ticketSubject}
                        onChange={(e) => setTicketSubject(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 focus:outline-none focus:border-[#0B2A5B] text-slate-800"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-500 mb-0.5">Full Context Details</label>
                      <textarea
                        rows={2}
                        required
                        placeholder="Detail your request so we can log it correctly..."
                        value={ticketDescription}
                        onChange={(e) => setTicketDescription(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 focus:outline-none focus:border-[#0B2A5B] text-slate-800 resize-none"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2 bg-[#0B2A5B] hover:bg-slate-800 text-white font-bold rounded-lg text-xs transition cursor-pointer"
                    >
                      Log Support Request
                    </button>
                  </form>
                </div>

                {/* Active support threads list */}
                <div className="space-y-2">
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Tickets</h4>
                  {supportTickets.filter(t => t.userId === currentUser?.id).length === 0 ? (
                    <div className="bg-white p-4 rounded-2xl text-center text-slate-400 text-[10px] border border-slate-200">
                      No active tickets found. File a request above if you need assistance.
                    </div>
                  ) : (
                    supportTickets.filter(t => t.userId === currentUser?.id).map(t => (
                      <div key={t.ticketId} className="bg-white p-3.5 rounded-2xl border border-slate-200 flex justify-between items-center text-xs">
                        <div>
                          <h5 className="font-bold text-slate-800">{t.subject}</h5>
                          <p className="text-[9.5px] text-slate-400 mt-0.5">Ref: {t.ticketId} • Status: <span className="font-semibold text-amber-600">{t.status}</span></p>
                        </div>
                        <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                      </div>
                    ))
                  )}
                </div>

              </div>
            </div>
          )}

          {/* 10. PROFILE SCREEN */}
          {currentScreen === "profile" && (
            <div className="flex-1 flex flex-col bg-slate-50 pb-16" id="screen-profile">
              <div className="bg-[#0B2A5B] text-white px-4 py-4 rounded-b-[24px] shrink-0 flex justify-between items-center">
                <div>
                  <h3 className="text-sm font-bold text-white">My Profile</h3>
                  <p className="text-[10px] text-slate-300">Registered database coordinates</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-1 hover:bg-white/10 rounded cursor-pointer"
                  title="Logout"
                >
                  <LogOut className="w-4.5 h-4.5 text-red-300" />
                </button>
              </div>

              <div className="p-3.5 space-y-4 flex-1 overflow-y-auto">
                <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-sm space-y-3.5 text-xs">
                  <div>
                    <label className="block text-slate-400 text-[9px] uppercase font-mono tracking-widest">Full Name</label>
                    <p className="font-bold text-slate-800 text-[13px]">{currentUser?.name}</p>
                  </div>
                  <div>
                    <label className="block text-slate-400 text-[9px] uppercase font-mono tracking-widest">Mobile Number</label>
                    <p className="font-semibold text-slate-700 font-mono">{currentUser?.phone}</p>
                  </div>
                  <div>
                    <label className="block text-slate-400 text-[9px] uppercase font-mono tracking-widest">Email Address</label>
                    <p className="font-semibold text-slate-700 font-mono">{currentUser?.email}</p>
                  </div>
                  <div>
                    <label className="block text-slate-400 text-[9px] uppercase font-mono tracking-widest">Company Organization</label>
                    <p className="font-semibold text-slate-700">{currentUser?.company}</p>
                  </div>
                </div>

                {/* Dynamic transactions from payments database */}
                <div className="space-y-2.5">
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Payment History</h4>
                  {payments.length === 0 ? (
                    <div className="bg-white p-5 rounded-2xl text-center text-slate-400 text-[10.5px] border border-slate-200">
                      No payment history available
                    </div>
                  ) : (
                    payments.map(pay => (
                      <div key={pay.paymentId} className="bg-white p-3 rounded-xl border border-slate-200 flex justify-between items-center text-xs">
                        <div>
                          <p className="font-semibold text-slate-800 font-mono">{pay.paymentId}</p>
                          <p className="text-[9px] text-slate-400 mt-0.5">Booking Ref: {pay.bookingId}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-emerald-600 font-mono">₹{pay.amount.toLocaleString()}</p>
                          <p className="text-[9px] text-slate-400 font-mono">Success</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>

              </div>
            </div>
          )}

          {/* SUB SCREEN / MODAL: RAZORPAY GATEWAY OVERLAY */}
          {showRazorpay && (
            <div className="absolute inset-0 bg-slate-950/80 flex flex-col justify-end z-50 text-slate-950" id="razorpay-overlay">
              <div className="bg-white rounded-t-3xl p-5 space-y-4 max-h-[85%] overflow-y-auto">
                
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 bg-blue-600 text-white font-black text-xs rounded flex items-center justify-center font-mono">R</span>
                    <div>
                      <h4 className="text-xs font-bold text-slate-800">Razorpay Gateway</h4>
                      <p className="text-[8px] text-slate-400">Secure Sandboxed Checkout Portal</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setShowRazorpay(false)} 
                    className="text-slate-400 hover:text-slate-800 font-bold px-1.5"
                  >
                    Cancel
                  </button>
                </div>

                {razorpayStep === "paymethod" && (
                  <div className="space-y-4 text-xs">
                    <div className="bg-slate-50 p-3 rounded-xl flex justify-between items-center">
                      <div>
                        <span className="text-slate-400 block text-[9px] font-bold">RECIPIENT</span>
                        <span className="font-bold text-[#0B2A5B]">Universe Coworks Trichy</span>
                      </div>
                      <span className="text-sm font-black text-slate-800 font-mono">₹{totalPayable.toLocaleString()}</span>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-slate-400 text-[10px] uppercase font-bold tracking-wider">Choose Payment Instrument</label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: "upi", label: "UPI VPA", icon: Sparkles },
                          { id: "card", label: "Credit Card", icon: CreditCard },
                          { id: "netbanking", label: "Net Banking", icon: Briefcase },
                        ].map(m => {
                          const IconC = m.icon;
                          const isS = selectedPaymentMethod === m.id;
                          return (
                            <button
                              key={m.id}
                              onClick={() => setSelectedPaymentMethod(m.id as any)}
                              className={`p-2.5 border rounded-xl text-center flex flex-col items-center gap-1 transition-all ${
                                isS ? "border-blue-500 bg-blue-50 text-blue-600 font-bold" : "border-slate-200 text-slate-500"
                              }`}
                            >
                              <IconC className="w-4 h-4" />
                              <span className="text-[9px] leading-tight">{m.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {selectedPaymentMethod === "upi" && (
                      <div className="space-y-1">
                        <label className="block text-[10px] text-slate-400">UPI Address (VPA)</label>
                        <input
                          type="text"
                          value={upiIdInput}
                          onChange={(e) => setUpiIdInput(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 font-mono text-xs text-slate-800"
                        />
                      </div>
                    )}

                    {selectedPaymentMethod === "card" && (
                      <div className="space-y-2">
                        <div className="space-y-1">
                          <label className="block text-[10px] text-slate-400">Card Credentials</label>
                          <input
                            type="text"
                            value={cardNumberInput}
                            onChange={(e) => setCardNumberInput(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 font-mono text-xs text-slate-800"
                          />
                        </div>
                      </div>
                    )}

                    <button
                      onClick={handleConfirmPayment}
                      className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold text-xs transition cursor-pointer"
                    >
                      Process Payment Sum
                    </button>
                  </div>
                )}

                {razorpayStep === "processing" && (
                  <div className="py-8 text-center space-y-4 text-xs">
                    <RefreshCw className="w-9 h-9 text-blue-600 animate-spin mx-auto" />
                    <div>
                      <h4 className="font-bold text-slate-800">Processing Secure Verification...</h4>
                      <p className="text-slate-400 text-[10px] mt-1">Acquiring token from bank gateway network. Do not reload.</p>
                    </div>
                  </div>
                )}

                {razorpayStep === "success" && (
                  <div className="py-6 text-center space-y-4 text-xs">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-xl">
                      <Check className="w-6 h-6 stroke-[3px]" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-[#0B2A5B] text-sm">Booking Authenticated!</h4>
                      <p className="text-slate-500 mt-1">Transaction logged in the database. Biometric access codes will be delivered prior to check-in.</p>
                    </div>
                    <button
                      onClick={() => {
                        setShowRazorpay(false);
                        setCurrentScreen("my-bookings");
                      }}
                      className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-xs transition cursor-pointer"
                    >
                      Go to My Bookings
                    </button>
                  </div>
                )}

              </div>
            </div>
          )}

        </div>

        {/* BOTTOM TAB NAVIGATORS */}
        {["splash", "login", "otp", "register"].indexOf(currentScreen) === -1 && (
          <div className="bg-white border-t border-slate-200 h-14 flex justify-around items-center absolute bottom-0 left-0 right-0 z-40 select-none px-2 text-slate-400 shrink-0">
            {[
              { id: "home", label: "Home", icon: Sparkles },
              { id: "my-bookings", label: "Bookings", icon: Bookmark },
              { id: "events", label: "Events", icon: Calendar },
              { id: "support", label: "Support", icon: MessageSquare },
              { id: "profile", label: "Profile", icon: User },
            ].map(tab => {
              const IconComponent = tab.icon;
              const isSelected = currentScreen === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  onClick={() => {
                    setShowRazorpay(false);
                    setCurrentScreen(tab.id);
                  }}
                  className={`flex flex-col items-center gap-1 px-3 py-1 rounded transition-all cursor-pointer ${
                    isSelected ? "text-[#0B2A5B] font-extrabold" : "hover:text-slate-700"
                  }`}
                >
                  <IconComponent className={`w-4.5 h-4.5 ${isSelected ? "text-[#0B2A5B] stroke-[2.5px]" : "text-slate-400"}`} />
                  <span className="text-[9px] leading-none">{tab.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Bottom simulated iOS Home swipe indicator bar */}
        <div className="bg-slate-950 h-5 w-full flex items-center justify-center select-none shrink-0 z-40">
          <div className="w-28 h-1 bg-white/20 rounded-full mb-1"></div>
        </div>

      </div>
    </div>
  );
}
