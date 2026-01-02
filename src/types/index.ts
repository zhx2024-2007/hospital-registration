// src/types/index.ts
export interface User {
  id: number;
  username: string;
  password: string;
  userType: 'patient' | 'doctor';
  nickname: string;
  gender: 'male' | 'female' | 'other';
  age?: number;
  hobby?: string;
}

export interface DoctorInfo extends User {
  department: string;
  specialty: string;
  position: string;
}

export interface PatientInfo extends User {
  missCount: number;
  historyRegisters: number[];
}

// 其他接口保留不变...
export interface Department {
  id: number;
  name: string;
  status: boolean;
}

export interface Doctor {
  id: number;
  name: string;
  departmentId: number;
  title: string;
  status: boolean;
}

export interface DoctorSchedule {
  id: number;
  doctorId: number;
  date: string;
  timeSlots: string[];
  remainNums: number;
  totalNums: number;
}

export interface RegisterType {
  id: number;
  doctorId: number;
  name: string;
  fee: number;
  duration: number;
  status: boolean;
}

export interface ScheduleTemplate {
  id: number;
  doctorId: number;
  name: string;
  startTime: string;
  endTime: string;
  registerNum: number;
  typeIds: number[];
}

export interface DailySchedule {
  id: number;
  doctorId: number;
  date: string;
  templateId: number;
  remainNums: Record<number, number>;
  timeSlots: string[];
}

export interface RegisterRecord {
  id: number;
  patientId: number;
  doctorId: number;
  registerTypeId: number;
  scheduleId: number;
  date: string;
  timeSlot: string;
  fee: number;
  status: 'unbooked' | 'booked' | 'paid' | 'finished' | 'missed';
  createTime: string;
}
