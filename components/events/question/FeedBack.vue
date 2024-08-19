<script setup >
 import {Event} from '~/store/event'
 import {crate_Question_feedback}from '~/apiConfig/apiConfig'
 const {$toast} = useNuxtApp()
 const store =Event()
 const emit = defineEmits(['set_feedback']);
 const text = ref('')
  const handle_back = ()=>{
    store.set_event_state(null)
  }
  const create_feedBack = async()=>{
     const value = {
      question_id:store.question_feedback_id,
      feedback:text.value,
      created_by:store.user_id
     }
   const res =   await crate_Question_feedback(value)
   console.log(res,'---')
   if(res.status == 200){
       $toast.success(res.data.message)
       emit('set_feedback',res.data.data);
   }else{
    $toast.error(res.data.message)
   }
  }
</script>

<template>
    <div class="border w-90 p-3 mx-2" >
       <div class="d-flex justify-content-between w-100">
          <h3>Feedback</h3>
          <button @click="handle_back" class="border p-0 m-0">
            <svg width="40px" height="40px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12ZM8.96963 8.96965C9.26252 8.67676 9.73739 8.67676 10.0303 8.96965L12 10.9393L13.9696 8.96967C14.2625 8.67678 14.7374 8.67678 15.0303 8.96967C15.3232 9.26256 15.3232 9.73744 15.0303 10.0303L13.0606 12L15.0303 13.9696C15.3232 14.2625 15.3232 14.7374 15.0303 15.0303C14.7374 15.3232 14.2625 15.3232 13.9696 15.0303L12 13.0607L10.0303 15.0303C9.73742 15.3232 9.26254 15.3232 8.96965 15.0303C8.67676 14.7374 8.67676 14.2625 8.96965 13.9697L10.9393 12L8.96963 10.0303C8.67673 9.73742 8.67673 9.26254 8.96963 8.96965Z" fill="#1C274C"/>
            </svg>
          </button>
       </div>
       <div>
         <span>Whats the feedback about</span>
         <textarea v-model="text" class="w-100 border" name="" id="" cols="30" rows="10"></textarea>
       </div>
       <div class="d-flex justify-content-center align-items-center " style="padding-top:300px">
          <button @click="create_feedBack" class="w-90 text-center text-light" style="background-color: #2766DA;width: 400px;" >
              Submit
          </button>
       </div>
    </div>
</template>

<style  scoped>

</style>