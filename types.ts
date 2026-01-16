
export type Category = 'Wellness' | 'Work' | 'Nutrition' | 'Commute' | 'Rest' | 'Transition' | 'Planning';

export interface RoutineItem {
  id: string;
  startTime: string;
  endTime: string;
  activity: string;
  hindiActivity: string;
  description: string;
  duration: string;
  category: Category;
  imageUrl: string;
  completed?: boolean;
}

export interface User {
  name: string;
  streak: number;
  lastCompletedDate: string | null;
  joinedDate: string;
}

export interface Expense {
  id: string;
  amount: number;
  title: string;
  category: string;
  date: string;
}

export interface AppState {
  routine: RoutineItem[];
  priorities: string[];
  expenses: Expense[];
  dailyBudget: number;
  user: User;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}
