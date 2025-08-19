<template>
  <div id="app">
    <nav class="nav">
      <div class="container">
        <ul>
          <li><router-link to="/">首页</router-link></li>
          <li><router-link to="/day1">Day1 - Setup & Ref</router-link></li>
          <li><router-link to="/day2">Day2 - Reactive & Computed</router-link></li>
          <li><router-link to="/day3">Day3 - 生命周期</router-link></li>
          <li><router-link to="/day4">Day4 - Watch & WatchEffect</router-link></li>
          <li><router-link to="/day5">Day5 - 组件通信</router-link></li>
          <li><router-link to="/day6">Day6 - Pinia状态管理</router-link></li>
          <li><router-link to="/day7">Day7 - 高级特性</router-link></li>
        </ul>
      </div>
    </nav>
    
    <main>
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
</script>