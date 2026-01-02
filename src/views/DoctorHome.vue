<template>
  <div class="doctor-page">
    <div class="header">
      <h1>医生管理系统</h1>
      <div class="user-info">欢迎：{{ user.nickname }}</div>
      <button @click="logout" class="logout-btn">退出登录</button>
    </div>

    <div class="tab-nav">
      <div class="tab-item" :class="{ active: activeTab === 'info' }" @click="activeTab = 'info'">个人信息管理</div>
      <div class="tab-item" :class="{ active: activeTab === 'register-type' }" @click="activeTab = 'register-type'">挂号类别管理</div>
      <div class="tab-item" :class="{ active: activeTab === 'schedule' }" @click="activeTab = 'schedule'">排班管理</div>
      <div class="tab-item" :class="{ active: activeTab === 'records' }" @click="activeTab = 'records'">预约记录</div>
      <div class="tab-item" :class="{ active: activeTab === 'add-doctor' }" @click="activeTab = 'add-doctor'">添加医生</div>
    </div>

    <!-- 1. 个人信息管理 -->
    <div class="panel" v-if="activeTab === 'info'">
      <div class="info-card">
        <h3>个人信息设置</h3>
        <form class="info-form" @submit.prevent="saveDoctorInfo">
          <div class="form-row">
            <label class="form-label">姓名：</label>
            <input v-model="infoForm.nickname" type="text" class="form-input" required>
          </div>
          <div class="form-row">
            <label class="form-label">年龄：</label>
            <input v-model="infoForm.age" type="number" class="form-input" min="20" max="80" required>
          </div>
          <div class="form-row">
            <label class="form-label">性别：</label>
            <select v-model="infoForm.gender" class="form-input" required>
              <option value="male">男</option>
              <option value="female">女</option>
              <option value="other">其他</option>
            </select>
          </div>
          <div class="form-row">
            <label class="form-label">科室：</label>
            <input v-model="infoForm.department" type="text" class="form-input" required>
          </div>
          <div class="form-row">
            <label class="form-label">擅长方向：</label>
            <input v-model="infoForm.specialty" type="text" class="form-input" required>
          </div>
          <div class="form-row">
            <label class="form-label">职位：</label>
            <input v-model="infoForm.position" type="text" class="form-input" required>
          </div>
          <button type="submit" class="btn-submit">保存信息</button>
        </form>
      </div>
    </div>

    <!-- 2. 挂号类别管理 -->
    <div class="panel" v-if="activeTab === 'register-type'">
      <div class="type-card">
        <h3>挂号类别管理</h3>
        <form class="add-type-form" @submit.prevent="addRegisterType">
          <div class="form-row">
            <label class="form-label">类别名称：</label>
            <input v-model="newTypeForm.name" type="text" class="form-input" placeholder="如：专家号" required>
          </div>
          <div class="form-row">
            <label class="form-label">费用(元)：</label>
            <input v-model="newTypeForm.fee" type="number" class="form-input" min="0" step="0.01" required>
          </div>
          <div class="form-row">
            <label class="form-label">看诊时间(分钟)：</label>
            <input v-model="newTypeForm.duration" type="number" class="form-input" min="5" required>
          </div>
          <button type="submit" class="btn-submit">添加类别</button>
        </form>

        <div class="type-list" v-if="doctorRegisterTypes.length > 0">
          <h4>我的挂号类别</h4>
          <div class="type-item" v-for="type in doctorRegisterTypes" :key="type.id">
            <div class="type-info">
              <span>{{ type.name }}</span>
              <span>¥{{ type.fee }} / {{ type.duration }}分钟</span>
            </div>
            <button @click="deleteRegisterType(type.id)" class="btn-delete">删除</button>
          </div>
        </div>
        <div class="empty-tip" v-else>暂无挂号类别，请添加</div>
      </div>
    </div>

    <!-- 3. 排班管理 -->
    <div class="panel" v-if="activeTab === 'schedule'">
      <div class="schedule-card">
        <h3>排班管理</h3>
        <div class="schedule-template">
          <h4>排班模板设置</h4>
          <form class="template-form" @submit.prevent="saveScheduleTemplate">
            <div class="form-row">
              <label class="form-label">模板名称：</label>
              <input v-model="templateForm.name" type="text" class="form-input" placeholder="如：工作日上午" required>
            </div>
            <div class="form-row">
              <label class="form-label">开始时间：</label>
              <input v-model="templateForm.startTime" type="time" class="form-input" required>
            </div>
            <div class="form-row">
              <label class="form-label">结束时间：</label>
              <input v-model="templateForm.endTime" type="time" class="form-input" required>
            </div>
            <div class="form-row">
              <label class="form-label">每时段分钟数：</label>
              <input v-model="templateForm.slotminutes" type="number" class="form-input" min="15" value="30" required>
            </div>
            <div class="form-row">
              <label class="form-label">每时段挂号数：</label>
              <input v-model="templateForm.slotcount" type="number" class="form-input" min="1" value="10" required>
            </div>
            <button type="submit" class="btn-submit">保存模板</button>
          </form>
        </div>

        <div class="schedule-generate">
          <h4>生成排班</h4>
          <div class="form-row">
            <label class="form-label">选择日期：</label>
            <input v-model="scheduleDate" type="date" class="form-input" required>
          </div>
          <div class="form-row">
            <label class="form-label">选择模板：</label>
            <select v-model="selectedTemplateId" class="form-input">
              <option v-for="temp in scheduleTemplates" :key="temp.id" :value="temp.id">{{ temp.name }}</option>
            </select>
          </div>
          <button @click="generateSchedule" class="btn-submit">生成当日排班</button>
        </div>

        <div class="schedule-list" v-if="currentDaySchedules.length > 0">
          <h4>{{ scheduleDate }} 排班信息</h4>
          <div class="schedule-item" v-for="item in currentDaySchedules" :key="item.id">
            <div class="schedule-time">{{ item.timeSlot }}</div>
            <div class="schedule-quota">可挂：{{ item.remainCount }}/{{ item.totalCount }}</div>
            <div class="schedule-types">
              适用类别：<span v-for="type in item.registerTypeIds" :key="type">{{ getRegisterTypeName(type) }} </span>
            </div>
            <button @click="deleteSchedule(item.id)" class="btn-delete">删除</button>
          </div>
        </div>
        <div class="empty-tip" v-else>暂无排班信息，请先生成</div>
      </div>
    </div>

    <!-- 4. 预约记录 -->
    <div class="panel" v-if="activeTab === 'records'">
      <div class="records-card">
        <h3>我的预约记录</h3>
        <div class="empty-tip" v-if="myRegisterRecords.length === 0">暂无患者预约记录</div>
        <div class="record-item" v-for="record in myRegisterRecords" :key="record.id">
          <div class="record-header">
            <span>患者：{{ getPatientName(record.patientId) }}</span>
            <span :class="`status ${record.status}`">{{ statusMap[record.status] }}</span>
          </div>
          <div class="record-body">
            <p>时间：{{ record.date }} {{ record.timeSlot }}</p>
            <p>挂号类型：{{ getRegisterTypeName(record.registerTypeId) }}（¥{{ record.fee }}）</p>
          </div>
          <div class="record-actions" v-if="record.status === 'booked'">
            <button @click="updateRecordStatus(record.id, 'finished')" class="btn-finish">标记完成</button>
            <button @click="updateRecordStatus(record.id, 'missed')" class="btn-miss">标记失约</button>
          </div>
        </div>
      </div>
    </div>

    <!-- 5. 添加医生 -->
    <div class="panel" v-if="activeTab === 'add-doctor'">
      <div class="add-doctor-card">
        <h3>新增医生账号</h3>
        <form class="add-doctor-form" @submit.prevent="submitAddDoctor">
          <div class="form-row">
            <label class="form-label">用户名：</label>
            <input v-model="newDoctorForm.username" type="text" class="form-input" required>
          </div>
          <div class="form-row">
            <label class="form-label">初始密码：</label>
            <input v-model="newDoctorForm.password" type="password" class="form-input" required>
          </div>
          <div class="form-row">
            <label class="form-label">医生姓名：</label>
            <input v-model="newDoctorForm.nickname" type="text" class="form-input" required>
          </div>
          <div class="form-row">
            <label class="form-label">科室：</label>
            <input v-model="newDoctorForm.department" type="text" class="form-input" required>
          </div>
          <div class="form-row">
            <label class="form-label">擅长方向：</label>
            <input v-model="newDoctorForm.specialty" type="text" class="form-input" required>
          </div>
          <div class="form-row">
            <label class="form-label">职位：</label>
            <input v-model="newDoctorForm.position" type="text" class="form-input" required>
          </div>
          <button type="submit" class="btn-submit">添加</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { getCurrentUser, authLogout } from '../utils/auth'
import type {
  DoctorInfo, PatientInfo, RegisterType, RegisterRecord,
  ScheduleTemplate, DoctorSchedule, User
} from '../types'

// 路由实例
const router = useRouter()
// 获取当前用户并断言为医生类型（权限校验已确保是医生）
const currentUser = getCurrentUser() as DoctorInfo
const user = ref<DoctorInfo>({
  id: 1,
  username: 'doctor1',
  password: '123456',
  userType: 'doctor',
  nickname: '默认医生',
  gender: 'male',
  age: 30,
  department: '内科',
  specialty: '心血管疾病',
  position: '主任医师',
  ...currentUser
})

// 权限校验
if (!currentUser || currentUser.userType !== 'doctor') {
  router.push('/login')
}

// 标签页控制
const activeTab = ref('info')

// ========== 1. 个人信息管理 ==========
const infoForm = ref<Omit<DoctorInfo, 'id' | 'username' | 'password' | 'userType'>>({
  nickname: user.value.nickname,
  age: user.value.age,
  gender: user.value.gender,
  department: user.value.department,
  specialty: user.value.specialty,
  position: user.value.position
})

const saveDoctorInfo = () => {
  const usersStr = localStorage.getItem('users') || '[]'
  const users = JSON.parse(usersStr) as User[]
  const index = users.findIndex(u => u.id === user.value.id)
  if (index > -1) {
    users[index] = { ...users[index], ...infoForm.value } as DoctorInfo
    localStorage.setItem('users', JSON.stringify(users))
    user.value = { ...user.value, ...infoForm.value }
    alert('信息保存成功！')
  }
}

// ========== 2. 挂号类别管理 ==========
const newTypeForm = ref<Omit<RegisterType, 'id' | 'doctorId'>>({
  name: '',
  fee: 0,
  duration: 15
})

const doctorRegisterTypes = computed(() => {
  const allTypesStr = localStorage.getItem('registerTypes') || '[]'
  const allTypes = JSON.parse(allTypesStr) as RegisterType[]
  return allTypes.filter(t => t.doctorId === user.value.id)
})

const addRegisterType = () => {
  const allTypesStr = localStorage.getItem('registerTypes') || '[]'
  const allTypes = JSON.parse(allTypesStr) as RegisterType[]
  const newId = allTypes.length ? Math.max(...allTypes.map(t => t.id)) + 1 : 1
  const newType: RegisterType = {
    ...newTypeForm.value,
    id: newId,
    doctorId: user.value.id
  }
  allTypes.push(newType)
  localStorage.setItem('registerTypes', JSON.stringify(allTypes))
  newTypeForm.value = { name: '', fee: 0, duration: 15 }
  alert('挂号类别添加成功！')
}

const deleteRegisterType = (id: number) => {
  const allTypesStr = localStorage.getItem('registerTypes') || '[]'
  const allTypes = JSON.parse(allTypesStr) as RegisterType[]
  const newTypes = allTypes.filter(t => t.id !== id)
  localStorage.setItem('registerTypes', JSON.stringify(newTypes))
}

// ========== 3. 排班管理 ==========
const scheduleTemplates = ref<ScheduleTemplate[]>([])
const templateForm = ref<Omit<ScheduleTemplate, 'id' | 'doctorId'>>({
  name: '',
  startTime: '09:00',
  endTime: '12:00',
  slotminutes: 30,
  slotcount: 10
})

const selectedTemplateId = ref(0)
const scheduleDate = ref<string>(new Date().toISOString().split('T')[0])
const currentDaySchedules = ref<DoctorSchedule[]>([])

const saveScheduleTemplate = () => {
  const allTemplatesStr = localStorage.getItem('scheduleTemplates') || '[]'
  const allTemplates = JSON.parse(allTemplatesStr) as ScheduleTemplate[]
  const newId = allTemplates.length ? Math.max(...allTemplates.map(t => t.id)) + 1 : 1
  const newTemplate: ScheduleTemplate = {
    ...templateForm.value,
    id: newId,
    doctorId: user.value.id
  }
  allTemplates.push(newTemplate)
  localStorage.setItem('scheduleTemplates', JSON.stringify(allTemplates))
  scheduleTemplates.value = allTemplates
  selectedTemplateId.value = newId
  templateForm.value = { name: '', startTime: '09:00', endTime: '12:00', slotminutes: 30, slotcount: 10 }
  alert('排班模板保存成功！')
}

const generateSchedule = () => {
  if (!selectedTemplateId.value) return alert('请选择排班模板')
  const template = scheduleTemplates.value.find(t => t.id === selectedTemplateId.value)
  if (!template) return

  // 生成时间段
  const timeSlots: string[] = []
  const startDate = new Date(`2000-01-01T${template.startTime}`)
  const endDate = new Date(`2000-01-01T${template.endTime}`)
  let current = startDate

  while (current < endDate) {
    const next = new Date(current)
    next.setMinutes(current.getMinutes() + template.slotminutes)
    if (next > endDate) break
    timeSlots.push(`${formatTime(current)}-${formatTime(next)}`)
    current = next
  }

  // 生成排班数据
  const allSchedulesStr = localStorage.getItem('doctorSchedules') || '[]'
  const allSchedules = JSON.parse(allSchedulesStr) as DoctorSchedule[]
  const typeIds = doctorRegisterTypes.value.map(t => t.id)

  timeSlots.forEach(slot => {
    const newId = allSchedules.length ? Math.max(...allSchedules.map(s => s.id)) + 1 : 1
    allSchedules.push({
      id: newId,
      doctorId: user.value.id,
      date: scheduleDate.value,
      timeSlot: slot,
      totalCount: template.slotcount,
      remainCount: template.slotcount,
      registerTypeIds: typeIds
    })
  })

  localStorage.setItem('doctorSchedules', JSON.stringify(allSchedules))
  loadCurrentDaySchedules()
  alert('排班生成成功！')
}

// 时间格式化工具函数
const formatTime = (date: Date): string => {
  return date.toTimeString().slice(0, 5)
}

// 加载当日排班
const loadCurrentDaySchedules = () => {
  const allSchedulesStr = localStorage.getItem('doctorSchedules') || '[]'
  const allSchedules = JSON.parse(allSchedulesStr) as DoctorSchedule[]
  currentDaySchedules.value = allSchedules.filter(s => s.doctorId === user.value.id && s.date === scheduleDate.value)
}

// 删除排班
const deleteSchedule = (id: number) => {
  const allSchedulesStr = localStorage.getItem('doctorSchedules') || '[]'
  const allSchedules = JSON.parse(allSchedulesStr) as DoctorSchedule[]
  const newSchedules = allSchedules.filter(s => s.id !== id)
  localStorage.setItem('doctorSchedules', JSON.stringify(newSchedules))
  loadCurrentDaySchedules()
}

// ========== 4. 预约记录管理 ==========
const myRegisterRecords = ref<RegisterRecord[]>([])
const allPatients = ref<PatientInfo[]>([])
const statusMap = {
  unbooked: '未预约',
  booked: '已预约',
  paid: '已付款',
  finished: '已完成',
  missed: '已失约'
} as const

// 加载预约记录
const loadRegisterRecords = () => {
  const allRecordsStr = localStorage.getItem('registerRecords') || '[]'
  const allRecords = JSON.parse(allRecordsStr) as RegisterRecord[]
  myRegisterRecords.value = allRecords.filter(r => r.doctorId === user.value.id)

  const allUsersStr = localStorage.getItem('users') || '[]'
  const allUsers = JSON.parse(allUsersStr) as User[]
  allPatients.value = allUsers.filter(u => u.userType === 'patient') as PatientInfo[]
}

// 获取患者姓名
const getPatientName = (patientId: number): string => {
  const patient = allPatients.value.find(p => p.id === patientId)
  return patient?.nickname || '未知患者'
}

// 获取挂号类别名称
const getRegisterTypeName = (typeId: number): string => {
  const type = doctorRegisterTypes.value.find(t => t.id === typeId)
  return type?.name || '未知类型'
}

// 更新记录状态
const updateRecordStatus = (id: number, status: 'finished' | 'missed') => {
  const allRecordsStr = localStorage.getItem('registerRecords') || '[]'
  const allRecords = JSON.parse(allRecordsStr) as RegisterRecord[]
  const index = allRecords.findIndex(r => r.id === id)
  if (index > -1) {
    allRecords[index].status = status
    localStorage.setItem('registerRecords', JSON.stringify(allRecords))
    loadRegisterRecords()
  }
}

// ========== 5. 添加医生功能 ==========
const newDoctorForm = ref<Omit<DoctorInfo, 'id' | 'userType'>>({
  username: '',
  password: '',
  nickname: '',
  gender: 'male',
  age: 30,
  department: '',
  specialty: '',
  position: ''
})

const submitAddDoctor = () => {
  const allUsersStr = localStorage.getItem('users') || '[]'
  const allUsers = JSON.parse(allUsersStr) as User[]

  // 查重
  if (allUsers.some(u => u.username === newDoctorForm.value.username)) {
    return alert('用户名已存在！')
  }

  // 生成新ID
  const newId = allUsers.length ? Math.max(...allUsers.map(u => u.id)) + 1 : 1
  const newDoctor: DoctorInfo = {
    ...newDoctorForm.value,
    id: newId,
    userType: 'doctor'
  }

  allUsers.push(newDoctor)
  localStorage.setItem('users', JSON.stringify(allUsers))
  newDoctorForm.value = {
    username: '',
    password: '',
    nickname: '',
    gender: 'male',
    age: 30,
    department: '',
    specialty: '',
    position: ''
  }
  alert('医生添加成功！')
}

// ========== 初始化 ==========
onMounted(() => {
  loadRegisterRecords()
  loadCurrentDaySchedules()
  // 加载排班模板
  const templatesStr = localStorage.getItem('scheduleTemplates') || '[]'
  scheduleTemplates.value = JSON.parse(templatesStr) as ScheduleTemplate[]
  if (scheduleTemplates.value.length) {
    selectedTemplateId.value = scheduleTemplates.value[0].id
  }
})

// 退出登录
const logout = () => {
  authLogout()
  router.push('/login')
}
</script>

<style scoped>
.doctor-page {
  width: 1200px;
  margin: 0 auto;
  padding: 20px;
  font-family: "Microsoft YaHei", sans-serif;
  background: #f5f5f5;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  margin-bottom: 20px;
}

.logout-btn {
  padding: 8px 16px;
  background: #dc3545;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.tab-nav {
  display: flex;
  background: #fff;
  border-radius: 8px 8px 0 0;
  overflow: hidden;
}

.tab-item {
  padding: 12px 20px;
  cursor: pointer;
  border-bottom: 3px solid transparent;
}

.tab-item.active {
  border-bottom-color: #42b983;
  background: #f0f8f5;
  font-weight: bold;
}

.panel {
  background: #fff;
  padding: 20px;
  border-radius: 0 0 8px 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  margin-bottom: 20px;
}

.form-row {
  display: flex;
  align-items: center;
  margin-bottom: 15px;
}

.form-label {
  width: 100px;
  color: #666;
}

.form-input {
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.btn-submit {
  padding: 8px 20px;
  background: #42b983;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.type-list, .schedule-list, .records-card {
  margin-top: 20px;
}

.type-item, .schedule-item, .record-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  border-bottom: 1px dashed #eee;
  margin-bottom: 10px;
}

.btn-delete {
  padding: 4px 8px;
  background: #dc3545;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}

.empty-tip {
  color: #999;
  text-align: center;
  padding: 20px;
}

.status {
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  color: #fff;
}

.status.booked { background: #ff9800; }
.status.finished { background: #42b983; }
.status.missed { background: #dc3545; }

.btn-finish {
  background: #42b983;
  color: #fff;
  border: none;
  border-radius: 4px;
  padding: 4px 8px;
  cursor: pointer;
  margin-right: 5px;
}

.btn-miss {
  background: #dc3545;
  color: #fff;
  border: none;
  border-radius: 4px;
  padding: 4px 8px;
  cursor: pointer;
}
</style>
