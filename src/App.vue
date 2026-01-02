<template>
  <router-view />
</template>

<script setup lang="ts">
// 根组件仅承载路由视图，无额外逻辑
</script>

<style>
/* 全局样式重置 */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: "Microsoft YaHei", sans-serif;
  background-color: #f5f5f5;
}

/* 全局按钮/输入框样式统一 */
button {
  cursor: pointer;
  transition: background-color 0.2s;
}

button:hover {
  opacity: 0.9;
}

input, select {
  outline: none;
  transition: border-color 0.2s;
}

input:focus, select:focus {
  border-color: #42b983;
}
</style>
