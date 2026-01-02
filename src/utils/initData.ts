// src/utils/initData.ts
// src/utils/initData.ts
// src/utils/initData.ts
import type { Department, Doctor, DoctorSchedule, RegisterType, DoctorInfo, PatientInfo } from '../types' // 删除未使用的User导入

// 初始化用户数据（删除hobby字段）
export const initUsers = () => {
  if (localStorage.getItem('users')) return

  const defaultUsers: (DoctorInfo | PatientInfo)[] = [
    {
      id: 1,
      username: 'doctor1',
      password: '123456',
      userType: 'doctor',
      nickname: '张医生',
      gender: 'male',
      age: 45,
      department: '内科',
      specialty: '心血管疾病',
      position: '主任医师'
    },
    {
      id: 2,
      username: 'patient1',
      password: '123456',
      userType: 'patient',
      nickname: '李患者',
      gender: 'female',
      age: 30,
      missCount: 0,
      historyRegisters: []
    }
  ]
  localStorage.setItem('users', JSON.stringify(defaultUsers))
}

// 其他初始化方法保留不变...
export const initDepartments = () => {
  if (localStorage.getItem('departments')) return
  const defaultDepartments: Department[] = [
    { id: 1, name: '内科', status: true },
    { id: 2, name: '外科', status: true },
    { id: 3, name: '儿科', status: true },
    { id: 4, name: '妇产科', status: true },
    { id: 5, name: '皮肤科', status: true },
    { id: 6, name: '骨科', status: true }
  ]
  localStorage.setItem('departments', JSON.stringify(defaultDepartments))
}

export const initDoctors = () => {
  if (localStorage.getItem('doctors')) return
  const defaultDoctors: Doctor[] = [
    { id: 1, name: '张医生', departmentId: 1, title: '主任医师', status: true },
    { id: 2, name: '李医生', departmentId: 1, title: '主治医师', status: true },
    { id: 3, name: '王医生', departmentId: 2, title: '副主任医师', status: true },
    { id: 4, name: '赵医生', departmentId: 3, title: '主治医师', status: true },
    { id: 5, name: '孙医生', departmentId: 4, title: '主任医师', status: true },
    { id: 6, name: '周医生', departmentId: 6, title: '副主任医师', status: true }
  ]
  localStorage.setItem('doctors', JSON.stringify(defaultDoctors))
}

export const initSchedules = () => {
  if (localStorage.getItem('doctorSchedules')) return
  const getFutureDates = (days: number): string[] => {
    const dates: string[] = []
    for (let i = 0; i < days; i++) {
      const date = new Date()
      date.setDate(date.getDate() + i)
      const dateStr = date.toISOString().split('T')[0]
      if (dateStr) dates.push(dateStr)
    }
    return dates
  }
  const futureDates = getFutureDates(7)
  const defaultSchedules: DoctorSchedule[] = [
    ...futureDates.map((date, idx) => ({
      id: idx + 1,
      doctorId: 1,
      date,
      timeSlots: ['09:00-10:00', '10:00-11:00', '14:00-15:00'],
      remainNums: 10,
      totalNums: 10
    })),
    ...futureDates.map((date, idx) => ({
      id: idx + 8,
      doctorId: 2,
      date,
      timeSlots: ['09:00-10:00', '15:00-16:00'],
      remainNums: 8,
      totalNums: 8
    })),
    ...futureDates.map((date, idx) => ({
      id: idx + 15,
      doctorId: 3,
      date,
      timeSlots: ['10:00-11:00', '14:00-15:00'],
      remainNums: 6,
      totalNums: 6
    }))
  ]
  localStorage.setItem('doctorSchedules', JSON.stringify(defaultSchedules))
}

export const initRegisterTypes = () => {
  if (localStorage.getItem('registerTypes')) return
  const defaultRegisterTypes: RegisterType[] = [
    { id: 1, doctorId: 1, name: '专家号', fee: 50, duration: 30, status: true },
    { id: 2, doctorId: 1, name: '普通号', fee: 20, duration: 15, status: true },
    { id: 3, doctorId: 2, name: '普通号', fee: 15, duration: 15, status: true },
    { id: 4, doctorId: 3, name: '专家号', fee: 60, duration: 30, status: true }
  ]
  localStorage.setItem('registerTypes', JSON.stringify(defaultRegisterTypes))
}

export const initAllBaseData = () => {
  initUsers()
  initDepartments()
  initDoctors()
  initSchedules()
  initRegisterTypes()
}
