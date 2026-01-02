<template>
  <div class="login-page">
    <div class="login-card">
      <h2 class="login-title">{{ isRegister ? '患者注册' : '系统登录' }}</h2>

      <!-- 登录/注册表单切换 -->
      <form class="login-form" @submit.prevent="handleSubmit">
        <!-- 用户名 -->
        <div class="form-row">
          <label class="form-label">用户名：</label>
          <input
            v-model="form.username"
            type="text"
            class="form-input"
            placeholder="请输入用户名"
            required
          >
        </div>

        <!-- 密码 -->
        <div class="form-row">
          <label class="form-label">密码：</label>
          <input
            v-model="form.password"
            type="password"
            class="form-input"
            placeholder="请输入密码"
            required
          >
        </div>

        <!-- 注册专属字段 -->
        <div v-if="isRegister" class="form-row">
          <label class="form-label">姓名：</label>
          <input
            v-model="form.nickname"
            type="text"
            class="form-input"
            placeholder="请输入真实姓名"
            required
          >
        </div>
        <div v-if="isRegister" class="form-row">
          <label class="form-label">年龄：</label>
          <input
            v-model="form.age"
            type="number"
            class="form-input"
            min="0"
            max="120"
            placeholder="请输入年龄"
            required
          >
        </div>
        <div v-if="isRegister" class="form-row">
          <label class="form-label">性别：</label>
          <select v-model="form.gender" class="form-input" required>
            <option value="male">男</option>
            <option value="female">女</option>
            <option value="other">其他</option>
          </select>
        </div>

        <!-- 用户类型选择（仅登录） -->
        <div v-if="!isRegister" class="form-row">
          <label class="form-label">登录类型：</label>
          <select v-model="form.userType" class="form-input" required>
            <option value="doctor">医生</option>
            <option value="patient">患者</option>
          </select>
        </div>

        <!-- 提交按钮 -->
        <button type="submit" class="btn-submit">
          {{ isRegister ? '注册' : '登录' }}
        </button>

        <!-- 切换登录/注册 -->
        <div class="form-switch">
          {{ isRegister ? '已有账号？' : '暂无账号？' }}
          <span @click="toggleForm" class="switch-link">
            {{ isRegister ? '立即登录' : '注册账号' }}
          </span>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { login, registerPatient } from '../utils/auth'


const router = useRouter()

// 登录/注册切换
const isRegister = ref(false)

// 表单数据
const form = ref({
  username: '',
  password: '',
  nickname: '',
  age: 0,
  gender: 'male' as 'male' | 'female' | 'other',
  userType: 'doctor' as 'doctor' | 'patient'
})

// 切换表单
const toggleForm = () => {
  isRegister.value = !isRegister.value
  // 重置表单
  form.value = {
    username: '',
    password: '',
    nickname: '',
    age: 0,
    gender: 'male',
    userType: 'doctor'
  }
}

// 提交处理
const handleSubmit = () => {
  if (isRegister.value) {
    // 患者注册逻辑


    const success = registerPatient({
      username: form.value.username,
      password: form.value.password,
      nickname: form.value.nickname,
      age: form.value.age,
      gender: form.value.gender
    })

    if (success) {
      alert('注册成功！请登录')
      toggleForm()
    } else {
      alert('用户名已存在！')
    }
  } else {
    // 登录逻辑
    const user = login(form.value.username, form.value.password)
    if (user) {
      // 根据用户类型跳转
      if (user.userType === 'doctor') {
        router.push('/doctor')
      } else {
        router.push('/patient')
      }
    } else {
      alert('用户名或密码错误！')
    }
  }
}
</script>

<style scoped>
.login-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f5f5f5;
}

.login-card {
  width: 400px;
  padding: 30px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.login-title {
  text-align: center;
  margin-bottom: 20px;
  color: #333;
}

.form-row {
  display: flex;
  flex-direction: column;
  margin-bottom: 15px;
}

.form-label {
  margin-bottom: 5px;
  color: #666;
  font-size: 14px;
}

.form-input {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.btn-submit {
  width: 100%;
  padding: 12px;
  background: #42b983;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  margin-top: 10px;
}

.form-switch {
  text-align: center;
  margin-top: 15px;
  font-size: 14px;
  color: #666;
}

.switch-link {
  color: #42b983;
  cursor: pointer;
  margin-left: 5px;
}

.switch-link:hover {
  text-decoration: underline;
}
</style>
