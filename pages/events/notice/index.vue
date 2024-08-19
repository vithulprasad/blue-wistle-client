<script setup>
definePageMeta({
  layout: "main",
});

import { Event } from "~/store/event";
const store = Event()
const empty = ref(null)
const Notice_list = ref(true)
</script>

<template>
  <div class="w-100" style="background-color: #F8F9FB;" >
      <div v-if="empty==null">
        <UtilsNoticeHeader/>
    
        <div class="my-3" style="background-color: #F8F9FB;">
            <UtilsNoticePage/>
        </div>
     
      </div>
    </div>
  
</template>

<style scoped>
* {
  color: #2f3e6d;
  background-color: rgba(255, 255, 255, 1);
}
</style>
