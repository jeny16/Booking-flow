export enum PaxType {
  Adult = 'Adult',
  Senior = 'Senior',
  Child = 'Child',
}

export enum BookingStatus {
  Idle = 'idle',
  Submitting = 'submitting',
  Success = 'success',
  Error = 'error',
}

export enum ErrorKind {
  Retryable = 'retryable',
  Terminal = 'terminal',
}

export interface Media {
  type: 'image' | 'video';
  url: string;
  thumbnail?: string;
  caption: string;
}

export interface Experience {
  id: number;
  title: string;
  image: string;
  price: number;
  currency: string;
  cancellationPolicy?: string;
  soldOut: boolean;
  description?: string;
  highlights?: string[];
  duration?: string;
  languages?: string[];
  meetingPoint?: string;
  included?: string[];
  excluded?: string[];
  importantInfo?: string[];
  rating?: number;
  reviewCount?: number;
  media?: Media[];
}

export interface Slot {
  id: string;
  startTime: string;
  remaining: {
    [key in PaxType]: number;
  };
}

export type PaxCount = {
  [key in PaxType]: number;
};

export interface Booking {
  id: string;
  experienceId: string | number;
  slotId: string;
  pax: PaxCount;
  customerName: string;
  customerEmail: string;
  createdAt: string;
}

export interface ApiError {
  error: string;
  message: string;
}

export type BookingState =
  | { status: BookingStatus.Idle }
  | { status: BookingStatus.Submitting }
  | { status: BookingStatus.Success; booking: Booking }
  | { status: BookingStatus.Error; kind: ErrorKind; message: string };
