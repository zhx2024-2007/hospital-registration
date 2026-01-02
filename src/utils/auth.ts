import type { User, PatientInfo } from '../types'

// 导出User类型
export type { User }

// 登录
export const login = (username: string, password: string): User | null => {
  const usersStr = localStorage.getItem('users') || '[]'
  const users = JSON.parse(usersStr) as User[]
  const user = users.find(u => u.username === username && u.password === password)
  if (user) {
    localStorage.setItem('currentUser', JSON.stringify(user))
    return user
  }
  return null
}

// 获取当前登录用户
export const getCurrentUser = (): User | null => {
  const userStr = localStorage.getItem('currentUser')
  return userStr ? JSON.parse(userStr) as User : null
}

// 退出登录（基础版）
export const logout = (): void => {
  localStorage.removeItem('currentUser')
}

// 退出登录（别名，兼容PatientHome.vue）
export const authLogout = (): void => {
  localStorage.removeItem('currentUser')
}

// 注册患者（兼容LoginHome.vue）
export const registerPatient = (patientInfo: Omit<PatientInfo, 'id' | 'userType' | 'missCount' | 'historyRegisters'>): boolean => {
  const usersStr = localStorage.getItem('users') || '[]'
  const users = JSON.parse(usersStr) as User[]
  if (users.some(u => u.username === patientInfo.username)) {
    return false
  }
  const newId = users.length ? Math.max(...users.map(u => u.id)) + 1 : 1
  const newPatient: PatientInfo = {
    ...patientInfo,
    id: newId,
    userType: 'patient',
    missCount: 0,
    historyRegisters: []
  }
  users.push(newPatient)
  localStorage.setItem('users', JSON.stringify(users))
  return true
}
