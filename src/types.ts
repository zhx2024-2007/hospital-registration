// 全局类型定义（修正语法+完整导出）
export type User = DoctorInfo | PatientInfo;

// 医生信息类型
export interface DoctorInfo {
  id: number;
  username: string;
  password: string;
  userType: 'doctor';
  nickname: string;
  gender: 'male' | 'female' | 'other';
  age: number;
  department: string;
  specialty: string;
  position: string;
}

// 患者信息类型
export interface PatientInfo {
  id: number;
  username: string;
  password: string;
  userType: 'patient';
  nickname: string;
  gender: 'male' | 'female' | 'other';
  age: number;
  hobby?: string;
  missCount: number;
  historyRegisters: number[];
}

// 挂号类型
export interface RegisterType {
  id: number;
  doctorId: number;
  name: string;
  fee: number;
  duration: number;
  status?: boolean;
}

// 挂号记录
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

// 排班模板
export interface ScheduleTemplate {
  id: number;
  doctorId: number;
  name: string;
  startTime: string;
  endTime: string;
  slotminutes: number;
  slotcount: number;
}

// 医生排班
export interface DoctorSchedule {
  id: number;
  doctorId: number;
  date: string;
  timeSlot: string;
  remainCount: number;
  totalCount: number;
  registerTypeIds: number[];
}
