
import { AppState } from './types';

export const INITIAL_DATA: AppState = {
  routine: [
    {
      id: "1",
      startTime: "05:00 AM",
      endTime: "05:10 AM",
      activity: "Wake up, Luke-warm water",
      hindiActivity: "उठना, गुनगुना पानी",
      description: "Body activate",
      duration: "10 मिनट",
      category: "Wellness",
      imageUrl: "https://images.unsplash.com/photo-1541480601022-2308c0f02487?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: "2",
      startTime: "05:10 AM",
      endTime: "05:35 AM",
      activity: "Meditation / Pranayama",
      hindiActivity: "ध्यान / प्राणायाम",
      description: "Mind calm & focus",
      duration: "25 मिनट",
      category: "Wellness",
      imageUrl: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: "3",
      startTime: "05:35 AM",
      endTime: "06:10 AM",
      activity: "Yoga / Exercise",
      hindiActivity: "योग / एक्सरसाइज़",
      description: "Health & energy",
      duration: "35 मिनट",
      category: "Wellness",
      imageUrl: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: "4",
      startTime: "06:10 AM",
      endTime: "06:35 AM",
      activity: "Bathing",
      hindiActivity: "नहाना",
      description: "Freshness",
      duration: "25 मिनट",
      category: "Wellness",
      imageUrl: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: "5",
      startTime: "06:35 AM",
      endTime: "06:55 AM",
      activity: "Pooja / Journaling",
      hindiActivity: "पूजा / जर्नल",
      description: "Mental strength",
      duration: "20 मिनट",
      category: "Wellness",
      imageUrl: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: "6",
      startTime: "06:55 AM",
      endTime: "07:15 AM",
      activity: "Getting Ready",
      hindiActivity: "ऑफिस के लिए तैयार होना",
      description: "Grooming & readiness",
      duration: "20 मिनट",
      category: "Transition",
      imageUrl: "https://images.unsplash.com/photo-1491336477066-31156b5e4f35?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: "7",
      startTime: "07:15 AM",
      endTime: "07:30 AM",
      activity: "Breakfast",
      hindiActivity: "नाश्ता",
      description: "Nutrition",
      duration: "15 मिनट",
      category: "Nutrition",
      imageUrl: "https://images.unsplash.com/photo-1493770348161-369560ae357d?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: "8",
      startTime: "07:30 AM",
      endTime: "08:00 AM",
      activity: "Home to Ahamamau",
      hindiActivity: "🏠➡️ Home से Ahamamau Travel",
      description: "Commute + relax",
      duration: "30 मिनट",
      category: "Commute",
      imageUrl: "https://images.unsplash.com/photo-1449965024614-23b7405fc2b1?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: "9",
      startTime: "08:00 AM",
      endTime: "10:00 AM",
      activity: "Ahamamau to Office",
      hindiActivity: "🚆🚌 Ahamamau से Office Travel",
      description: "Minor sleep + relax",
      duration: "2 घंटे",
      category: "Commute",
      imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: "10",
      startTime: "10:00 AM",
      endTime: "01:30 PM",
      activity: "Office Session 1",
      hindiActivity: "ऑफिस काम (High Focus)",
      description: "3 घंटे 30 मिनट",
      duration: "3h 30m",
      category: "Work",
      imageUrl: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: "11",
      startTime: "01:30 PM",
      endTime: "02:00 PM",
      activity: "Lunch",
      hindiActivity: "लंच",
      description: "Energy refill",
      duration: "30 मिनट",
      category: "Nutrition",
      imageUrl: "https://images.unsplash.com/photo-1567620905732-2d1ec7bb7445?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: "12",
      startTime: "02:00 PM",
      endTime: "02:15 PM",
      activity: "Reset",
      hindiActivity: "आराम / आँखें बंद",
      description: "15 मिनट",
      duration: "15m",
      category: "Rest",
      imageUrl: "https://images.unsplash.com/photo-1517898717281-8e4385a41802?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: "13",
      startTime: "02:15 PM",
      endTime: "05:00 PM",
      activity: "Office Session 2",
      hindiActivity: "ऑफिस काम (Execution)",
      description: "2 घंटे 45 मिनट",
      duration: "2h 45m",
      category: "Work",
      imageUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: "14",
      startTime: "05:00 PM",
      endTime: "07:30 PM",
      activity: "Office to Home",
      hindiActivity: "🚆🚌 Office से Home Travel",
      description: "2 घंटे 30 मिनट",
      duration: "2h 30m",
      category: "Commute",
      imageUrl: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: "15",
      startTime: "07:30 PM",
      endTime: "08:00 PM",
      activity: "Freshen up",
      hindiActivity: "घर पहुँचकर फ्रेश होना",
      description: "Transition",
      duration: "30 मिनट",
      category: "Transition",
      imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: "16",
      startTime: "08:00 PM",
      endTime: "08:30 PM",
      activity: "Dinner",
      hindiActivity: "रात का खाना",
      description: "Recovery meal",
      duration: "30 मिनट",
      category: "Nutrition",
      imageUrl: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: "17",
      startTime: "08:30 PM",
      endTime: "09:30 PM",
      activity: "Relaxation",
      hindiActivity: "रिलैक्स टाइम",
      description: "Family / TV / Music",
      duration: "1 घंटा",
      category: "Rest",
      imageUrl: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: "18",
      startTime: "09:30 PM",
      endTime: "10:00 PM",
      activity: "Planning",
      hindiActivity: "अगले दिन की तैयारी",
      description: "30 मिनट",
      duration: "30m",
      category: "Planning",
      imageUrl: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: "19",
      startTime: "10:00 PM",
      endTime: "10:30 PM",
      activity: "Evening Meditation",
      hindiActivity: "ध्यान / हल्की पढ़ाई",
      description: "30 मिनट",
      duration: "30m",
      category: "Wellness",
      imageUrl: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: "20",
      startTime: "10:30 PM",
      endTime: "11:00 PM",
      activity: "Sleep Readiness",
      hindiActivity: "सोने की तैयारी",
      description: "30 मिनट",
      duration: "30m",
      category: "Rest",
      imageUrl: "https://images.unsplash.com/photo-1511295744334-f4d5740be2e1?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: "21",
      startTime: "11:00 PM",
      endTime: "05:00 AM",
      activity: "Deep Sleep",
      hindiActivity: "नींद",
      description: "Deep rest",
      duration: "6 घंटे",
      category: "Rest",
      imageUrl: "https://images.unsplash.com/photo-1531353826977-0941b4779a1c?auto=format&fit=crop&q=80&w=400"
    }
  ],
  priorities: ["Deep Work Focus", "Consistency in Meditation", "Smart Spending"],
  expenses: [],
  dailyBudget: 2000,
  user: {
    name: "Aman",
    streak: 1,
    lastCompletedDate: null,
    joinedDate: "15/01/2026"
  }
};

export const CATEGORY_COLORS: Record<string, string> = {
  Wellness: 'bg-emerald-500',
  Work: 'bg-indigo-500',
  Nutrition: 'bg-orange-500',
  Commute: 'bg-blue-500',
  Rest: 'bg-purple-500',
  Transition: 'bg-slate-500',
  Planning: 'bg-amber-500'
};
