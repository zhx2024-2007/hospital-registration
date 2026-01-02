// src/utils/api.ts
import type { DoctorInfo, PatientInfo, RegisterType, ScheduleTemplate, DailySchedule, RegisterRecord, User } from '../types'

export const saveDoctorInfo = (info: DoctorInfo) => {
  const rawUsers = localStorage.getItem('users') || '[]'
  const users = JSON.parse(rawUsers) as User[]
  const index = users.findIndex((u: User) => u.id === info.id)
  if (index > -1) {
    users[index] = info
    localStorage.setItem('users', JSON.stringify(users))
  }
}

export const getDoctorInfo = (doctorId: number): DoctorInfo | null => {
  const rawUsers = localStorage.getItem('users') || '[]'
  const users = JSON.parse(rawUsers) as DoctorInfo[]
  return users.find(d => d.id === doctorId && d.userType === 'doctor') || null
}

export const saveRegisterType = (type: RegisterType) => {
  const rawTypes = localStorage.getItem('registerTypes') || '[]'
  const types = JSON.parse(rawTypes) as RegisterType[]
  const index = types.findIndex(t => t.id === type.id)
  if (index > -1) {
    types[index] = type
  } else {
    types.push(type)
  }
  localStorage.setItem('registerTypes', JSON.stringify(types))
}

export const getRegisterTypesByDoctor = (doctorId: number): RegisterType[] => {
  const rawTypes = localStorage.getItem('registerTypes') || '[]'
  const types = JSON.parse(rawTypes) as RegisterType[]
  return types.filter(t => t.doctorId === doctorId)
}

export const saveScheduleTemplate = (template: ScheduleTemplate) => {
  const rawTemplates = localStorage.getItem('scheduleTemplates') || '[]'
  const templates = JSON.parse(rawTemplates) as ScheduleTemplate[]
  const index = templates.findIndex(t => t.id === template.id)
  if (index > -1) {
    templates[index] = template
  } else {
    templates.push(template)
  }
  localStorage.setItem('scheduleTemplates', JSON.stringify(templates))
}

export const getTemplatesByDoctor = (doctorId: number): ScheduleTemplate[] => {
  const rawTemplates = localStorage.getItem('scheduleTemplates') || '[]'
  const templates = JSON.parse(rawTemplates) as ScheduleTemplate[]
  return templates.filter(t => t.doctorId === doctorId)
}

export const saveDailySchedule = (schedule: DailySchedule) => {
  const rawSchedules = localStorage.getItem('dailySchedules') || '[]'
  const schedules = JSON.parse(rawSchedules) as DailySchedule[]
  const index = schedules.findIndex(s => s.id === schedule.id)
  if (index > -1) {
    schedules[index] = schedule
  } else {
    schedules.push(schedule)
  }
  localStorage.setItem('dailySchedules', JSON.stringify(schedules))
}

export const saveRegisterRecord = (record: RegisterRecord) => {
  const rawRecords = localStorage.getItem('registerRecords') || '[]'
  const records = JSON.parse(rawRecords) as RegisterRecord[]
  records.push(record)
  localStorage.setItem('registerRecords', JSON.stringify(records))

  const rawPatients = localStorage.getItem('users') || '[]'
  const patients = JSON.parse(rawPatients) as PatientInfo[]
  const patientIndex = patients.findIndex(p => p.id === record.patientId && p.userType === 'patient')
  if (patientIndex > -1) {
    const targetPatient = patients[patientIndex]
    if (targetPatient) {
      targetPatient.historyRegisters = targetPatient.historyRegisters || []
      targetPatient.historyRegisters.push(record.id)
      localStorage.setItem('users', JSON.stringify(patients))
    }
  }
}

export const updateRegisterStatus = (recordId: number, status: RegisterRecord['status']) => {
  const rawRecords = localStorage.getItem('registerRecords') || '[]'
  const records = JSON.parse(rawRecords) as RegisterRecord[]
  const index = records.findIndex(r => r.id === recordId)

  if (index > -1) {
    const targetRecord = records[index]
    if (targetRecord) {
      targetRecord.status = status
      localStorage.setItem('registerRecords', JSON.stringify(records))
    }

    if (status === 'missed' && targetRecord) {
      const patientId = targetRecord.patientId
      const rawPatients = localStorage.getItem('users') || '[]'
      const patients = JSON.parse(rawPatients) as PatientInfo[]
      const pIndex = patients.findIndex(p => p.id === patientId)

      if (pIndex > -1) {
        const targetPatient = patients[pIndex]
        if (targetPatient) {
          targetPatient.missCount = (targetPatient.missCount || 0) + 1
          localStorage.setItem('users', JSON.stringify(patients))
        }
      }
    }
  }
}

export const getRegisterRecordsByDoctor = (doctorId: number): RegisterRecord[] => {
  const rawRecords = localStorage.getItem('registerRecords') || '[]'
  const records = JSON.parse(rawRecords) as RegisterRecord[]
  return records.filter(r => r.doctorId === doctorId)
}

export const getRegisterRecordsByPatient = (patientId: number): RegisterRecord[] => {
  const rawRecords = localStorage.getItem('registerRecords') || '[]'
  const records = JSON.parse(rawRecords) as RegisterRecord[]
  return records.filter(r => r.patientId === patientId)
}
