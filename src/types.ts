export interface AppletBooking {
  id: string;
  patientName: string;
  patientPhone: string;
  serviceId: string;
  dentistId: string;
  appointmentDate: string; // YYYY-MM-DD
  appointmentTime: string; // HH:MM
  status: 'жаңы' | 'тастыкталды' | 'кабыл алынды' | 'айыпталды';
  notes?: string;
  createdAt: string;
}

export interface DentalService {
  id: string;
  name: string;
  category: 'терапия' | 'ортодонтия' | 'хирургия' | 'ортопедия' | 'балдар';
  priceKyrgyzSoms: number;
  durationMinutes: number;
  description: string;
  popular?: boolean;
}

export interface Dentist {
  id: string;
  fullName: string;
  specialization: string;
  experienceYears: number;
  rating: number;
  reviewsCount: number;
  avatarUrl: string;
  availableDays: ('дүйшөмбү' | 'шейшемби' | 'шаршемби' | 'бейшемби' | 'жума' | 'ишемби')[];
  timeSlots: string[];
  bio?: string;
}

export interface InstagramPost {
  id: string;
  mediaUrl: string;
  likes: number;
  commentsCount: number;
  caption: string;
  postedAt: string;
}

export interface TikTokVideo {
  id: string;
  videoTitle: string;
  viewsCount: number;
  likesCount: number;
  duration: string;
  caption: string;
}

export interface PatientReview {
  id: string;
  authorName: string;
  rating: number;
  comment: string;
  date: string;
  serviceCategory?: string;
}
