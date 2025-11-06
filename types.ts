
export interface EventSession {
  id: string;
  date: Date;
  capacity: number;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  image: string;
  sessions: EventSession[];
}

export enum ApplicationStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  REJECTED = 'REJECTED',
}

export interface Application {
  id: string;
  eventId: string;
  sessionId: string;
  userName: string;
  userEmail: string;
  userCpf: string;
  userDob: string;
  status: ApplicationStatus;
}

export interface NewApplicationData {
  eventId: string;
  sessionId: string;
  userName: string;
  userEmail: string;
  userCpf: string;
  userDob: string;
}

export interface EmailDetails {
  application: Application;
  event: Event;
  session: EventSession;
  status: ApplicationStatus.CONFIRMED | ApplicationStatus.REJECTED;
}
