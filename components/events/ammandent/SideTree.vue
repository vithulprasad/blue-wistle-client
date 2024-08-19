<template>
    <div v-if="tree_data?.length >0 " class="flex justify-between">
      <nested-draggable v-model="tree_data" class="w-full" ></nested-draggable>
      <preview-list  :list="tree_data" />
    </div>
    <div v-else class="image_div">
      <h4>Bill Chapters</h4>
      <div>
        <img
          src="/static/img/Screenshot_2024-04-24_120147-removebg-preview.png"
          height="200"
          alt=""
        />
      </div>
      <div class="d-flex justify-content-start">
        <div class="text-center">
          <h6>No Chapters or Clauses added Yet</h6>
          <span
            >Once added , respective chapters and <br />clauses will be listed
            here</span
          >
        </div>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">

  import NestedDraggable from './TreeHelper.vue';
  import { Event } from '~/store/event';
  
  const store = Event();
  const tree_data = ref<any[]>([]);
  
watch(()=>store.bill_data,()=>{
    tree_data.value = store.bill_data
})

  </script>
  