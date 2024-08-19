<script setup >
  import { Event } from "~/store/event";
  const store = Event(); 
  const {$toast} = useNuxtApp()
  const handle_add =()=>{
    navigateTo('/events/ammandment/bill')
  }
  const button = ref('waiting')
  const handle_notice_state =(data)=>{
    button.value = data
     
  }
  const buttonClass = (state) => {
  return button.value === state
    ? 'active-button'
    : 'inactive-button';
};
</script>

<template>
      <div class=" w-100 d-flex justify-content-between" style="background-color: #F8F9FB;">
        <div  style="background-color: #F8F9FB;">
            <h3  style="background-color: #F8F9FB;">Amendments</h3>
            <p  style="color: #6e7ca8 ;background-color: #F8F9FB;">
                Amplify your voice, pose questions – an invitation to engage, inquire, and foster dialogue
            </p>
        </div>
        <div  class="w-50 d-flex justify-content-end align-items-center"  style="background-color: #F8F9FB;">
            <button v-if="store.user_role !='mentor'" @click="handle_add" class="p-2 rounded-2 text-light pt-1" style="background-color: #2766da;height: 33px;">
                Propose Amendments
            </button>
        </div>
       
        <div>
        </div>
    
    </div>
    <div class="d-flex justify-content-between " style="height: 33px ; background-color: #F8F9FB;">
      <div class="d-flex w-100 "  style="background-color: #F8F9FB;">
        <button
      @click="handle_notice_state('waiting')"
      :class="['rounded-3', 'px-2', 'mx-2', 'fs-6', 'd-flex', 'align-items-center', buttonClass('waiting')]"
    >
    SubmitAmmentment
    </button>
    <button
      @click="handle_notice_state('approved')"
      :class="['rounded-3', 'mx-2', 'px-2', 'd-flex', 'align-items-center', 'border', buttonClass('approved')]"
    >
      ApprovedAmmentment
    </button>
    <button
      @click="handle_notice_state('rejected')"
      :class="['rounded-3', 'px-2', 'mx-2', 'd-flex', 'align-items-center', 'border', buttonClass('rejected')]"
    >
      RejectedAmmentment
    </button>
      </div>
    
    
    </div>
</template>

<style  scoped>
* {
  color: #2f3e6d;
  background-color: rgba(255, 255, 255, 1);
}

.active-button {
  background-color: #2766da;
  color: white;
  font-size: 12px;
}

.inactive-button {
  background-color: #f1f2f8;
  color: black;
  font-size: 12px;
}

</style>