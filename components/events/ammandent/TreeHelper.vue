<template>
    <VueDraggable class="drag-area" tag="ul" v-model="list" group="g1" style="
      border-left: 1px solid #bbb;
   
  "> 
  
      <li
        id="list "
        class="my-4 position-relative"
        v-for="(el, index) in modelValue"
        :key="index"
       
      >
  
      <div @click="handle_click(el.name,el)" v-if="open ==null" class="position-absolute  border_sid_arrow_div ">
        <svg class="w-3 h-3 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
         <path fill-rule="evenodd" d="M10.271 5.575C8.967 4.501 7 5.43 7 7.12v9.762c0 1.69 1.967 2.618 3.271 1.544l5.927-4.881a2 2 0 0 0 0-3.088l-5.927-4.88Z" clip-rule="evenodd"/>
         </svg>
      </div>
      <div @click="handle_click(el.name,el)" v-else class="position-absolute  border_sid_arrow_div ">
        <svg class="w-3 h-3 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="currentColor" viewBox="0 0 24 24">
        <path fill-rule="evenodd" d="M18.425 10.271C19.499 8.967 18.57 7 16.88 7H7.12c-1.69 0-2.618 1.967-1.544 3.271l4.881 5.927a2 2 0 0 0 3.088 0l4.88-5.927Z" clip-rule="evenodd"/>
      </svg>
  
  
  
      </div>
      <div class="position-absolute  border_sid_div "></div>
      <div v-if="open !=null" class="position-absolute  border_div "></div>
      <div class="d-flex  justify-content-between">
        <div class="d-flex  align-items-center gap-3 ">
  
  
        <div class="" >
          <div class="d-flex">
            <svg class="d-flex" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 6 6" width="6px" >
           <circle cx="3" cy="3" r="2" fill="black" fill-opacity="0.5"/>
          </svg>
          <svg class="d-flex" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 6 6" width="6px" >
           <circle cx="3" cy="3" r="2" fill="black" fill-opacity="0.5"/>
          </svg>
          </div>
          <div class="d-flex">
            <svg class="d-flex" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 6 6" width="6px" >
           <circle cx="3" cy="3" r="2" fill="black" fill-opacity="0.5"/>
          </svg>
          <svg class="d-flex" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 6 6" width="6px">
           <circle cx="3" cy="3" r="2" fill="black" fill-opacity="0.5"/>
          </svg>
          </div>
          <div class="d-flex">
            <svg class="d-flex" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 6 6" width="6px" >
           <circle cx="3" cy="3" r="2" fill="black" fill-opacity="0.5"/>
          </svg>
          <svg class="d-flex" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 6 6" width="6px">
           <circle cx="3" cy="3" r="2" fill="black" fill-opacity="0.5"/>
          </svg>
          </div>
        </div>
      
  
        <p  class="fs-5 m-0 p-0" @click="handle_click(el.name,el)">{{ el.name.substring(0, 13)+'...'}}</p>
      </div>
  
          <button class="border px-3 rounded-2 py-0 m-0 text-center" v-if="el?.chapter && open !==  el.name">{{ 'chapter'+(index+1) }}</button>
  
      </div>
     
  
        <div v-if="open ==  el.name">
          <nested-component v-model="el.children" />
        </div>
        
      </li>
    </VueDraggable>
  </template>
  <script setup lang="ts">
  import { VueDraggable } from "vue-draggable-plus";
  import { computed } from "vue";
  import {Default} from '~/store/default'
   const store = Default()
  interface IList {
    name: string;
    children: IList[];
  }
  
  interface Props {
    modelValue: IList[];
  }
  
  const props = defineProps<Props>();
  const open = ref(null);
  const handle_click = (index: any,id:any) => {
    store.set_single_chapter_id(id)
    store.handle_state_bill('single_bill')
    if(index == open.value ){
      open.value = null
  
    }else{
      open.value = index
    }
  };
  interface Emits {
    (e: "update:modelValue", value: IList[]): void;
  }
  
  const emits = defineEmits<Emits>();
  const list = computed({
    get: () => props.modelValue,
    set: (value) => emits("update:modelValue", value),
  });
  </script>
  
  <style scoped>
  .dot {
    height: 5px;
    width: 5px;
    padding: 0;
    margin: 0;
    background-color: #bbb;
    border-radius: 50%;
    display: inline-block;
  }
  #list {
    color: rgb(0, 0, 0);
    background: white;
  }
  button{
    height: 25px;
  }
  li{
    list-style-type: none;
  }
  p {
    cursor: pointer; /* Sets the cursor to pointer on hover */
  }
  
  .border_div{
    margin-left: -30px;
    margin-top:20px;
    width:25px
  }
  .border_div:before {
    content: "";
    position:absolute;
    top:-36px;
   
    height:37px;
    width: 25px;
    border-bottom-left-radius: 60%;
    border-bottom: 2px solid rgb(158, 158, 158);
  }
  .border_sid_div{
    height:40px;
    border:solid 1px rgb(207, 207, 207);
    margin-left: -33px;
  }
  .border_sid_arrow_div{
    margin-left: -50px;
  }
  </style>
  