<template>
  <div class="page-container">
    <BillsNewBillHeader />
    <div class="w-100 d-flex">
      <div :class="store.comment_state == 'comment' ? 'w-75' : 'w-100'">
        <BillsNewBillFirstContent />
        <BillsBillChapters />
      </div>
      <div
        v-if="store.comment_state != null"
        :class="store.comment_state != null ? 'message p-2 position-relative' : null"
        style="width: 300px ; height:700px"
        
      >
      
        <div
          :class="comment_state == false ? 'shadow p-3 mb-5 rounded h-100 position-relative opacity-25':'shadow p-3 mb-5 rounded h-100 position-relative' "
          style="width: 300px"
        >
          <div class="w-100 d-flex justify-content-between my-3">
            <button
              @click="handle_back"
              class="position-absolute top-0 start-0 translate-middle"
            >
              <svg
                class="w-6 h-6 text-danger dark:text-white"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="red"
                viewBox="0 0 24 24"
              >
                <path
                  fill-rule="evenodd"
                  d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm7.707-3.707a1 1 0 0 0-1.414 1.414L10.586 12l-2.293 2.293a1 1 0 1 0 1.414 1.414L12 13.414l2.293 2.293a1 1 0 0 0 1.414-1.414L13.414 12l2.293-2.293a1 1 0 0 0-1.414-1.414L12 10.586 9.707 8.293Z"
                  clip-rule="evenodd"
                />
              </svg>
            </button>

            <h3 class="my-auto">Comments</h3>
            <button class="p-2 border rounded-3">
              <svg
                class="w-6 h-6 text-gray-800 dark:text-white"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  fill-rule="evenodd"
                  d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm11-4.243a1 1 0 1 0-2 0V11H7.757a1 1 0 1 0 0 2H11v3.243a1 1 0 1 0 2 0V13h3.243a1 1 0 1 0 0-2H13V7.757Z"
                  clip-rule="evenodd"
                />
              </svg>
            </button>
          </div>

          <div class="my-3">
            <button
              @click="handle_comment_state_false"
              class="border border-dark p-2 d-flex justify-content-between rounded-2"
            >
              <svg
                class="w-6 h-6 text-gray-800 dark:text-white"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  fill-rule="evenodd"
                  d="M3 5.983C3 4.888 3.895 4 5 4h14c1.105 0 2 .888 2 1.983v8.923a1.992 1.992 0 0 1-2 1.983h-6.6l-2.867 2.7c-.955.899-2.533.228-2.533-1.08v-1.62H5c-1.105 0-2-.888-2-1.983V5.983Zm5.706 3.809a1 1 0 1 0-1.412 1.417 1 1 0 1 0 1.412-1.417Zm2.585.002a1 1 0 1 1 .003 1.414 1 1 0 0 1-.003-1.414Zm5.415-.002a1 1 0 1 0-1.412 1.417 1 1 0 1 0 1.412-1.417Z"
                  clip-rule="evenodd"
                />
              </svg>
              <span>Add Comments</span>
            </button>
          </div>
           <div class="border p-1 my-2">
                {{ store.comment_state }}
           </div>
          <div
            class="border border-dark rounded-3 p-2"
            style="overflow: auto; height: 500px"
          >
   

            <div class="p-2 border my-2" v-for ="comment in comments_list">
              <div class="d-flex gap-3">
                <div
                  class="rounded-5 border profile d-flex justify-content-center bg-info"
                >
                  <h2 class="my-1 p-0 bg-info">R</h2>
                </div>
                <div class="my-auto">
                  <h5>Regina</h5>
                </div>
                <div class="my-auto">
                  <span class="px-1 border rounded-2">{{comment?.menter}}</span>
                </div>
              </div>
              <div class="my-4">
                <p class="px-1 border w-50">{{ comment?.comment_type }}</p>
              </div>



              <div >
                <div class="w-100" style="word-wrap: break-word;">
                  {{comment.comment}}
                </div>
            
                <div class="d-flex justify-content-end px-3">
                  <div  @click="handle_complete(comment.bill_comment_id,comment.created_by)" class="border px-2 rounded-2 " role="button" tabindex="0" v-if="comment.completed ==null">
                    i completed
                    <svg
                      class="w-6 h-6 text-danger dark:text-white"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke="currentColor"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M8.5 11.5 11 14l4-4m6 2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                      />
                    </svg>
                  </div>
                  <div class="border px-2 rounded-2" v-else>
                    <svg class="w-6 h-6 text-gray-800 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="green" viewBox="0 0 24 24">
                        <path fill-rule="evenodd" d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm13.707-1.293a1 1 0 0 0-1.414-1.414L11 12.586l-1.793-1.793a1 1 0 0 0-1.414 1.414l2.5 2.5a1 1 0 0 0 1.414 0l4-4Z" clip-rule="evenodd"/>
                      </svg>

                  </div>
                </div>
              </div>



            </div>
          </div>


       
        </div>
        <div class="my-4 p-3 border border-dark rounded-3 position-absolute  top-50" v-if="comment_state == false">
            <textarea
              class="p-1 w-100 border"
              placeholder="add comment"
              v-model="comment_text"
              name=""
              id=""
              cols="30"
              rows="2"
            >
            </textarea>
            <div class="px-4 d-flex gap-3 py-2">
              <button class="btn btn-primary d-flex" @click="handle_add_comment">
                <span class="text-primary">Comment</span>
                <svg
                  class="w-6 h-6 "
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="black"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill-rule="evenodd"
                    d="M12 2a1 1 0 0 1 .932.638l7 18a1 1 0 0 1-1.326 1.281L13 19.517V13a1 1 0 1 0-2 0v6.517l-5.606 2.402a1 1 0 0 1-1.326-1.281l7-18A1 1 0 0 1 12 2Z"
                    clip-rule="evenodd"
                  />
                </svg>
              </button>
              <button @click="handle_comment_state_true" ype="button" class="btn btn-outline-danger">
                Cancel
              </button>
            </div>
          </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Default } from "~/store/default";
import {create_comment,single_comment,update_comment} from '~/apiConfig/apiConfig'
const store = Default();
const comment_state = ref(true)
const comment_text = ref('')
const {$toast} =useNuxtApp()
const comments_list = ref([])
const handle_comment_state_true = ()=>{
  comment_state.value = true
}
const handle_comment_state_false = ()=>{
   comment_state.value = false
}
const handle_back = () => {
  store.handle_comment_state(null);
};
const handle_add_comment =async()=>{

  if(comment_text.value != ''){
    if(store.single_bill_id !=null){
      const comment = {
      bill_id:store.single_bill_id,
      comment:comment_text.value,
      comment_type:store.comment_state,
      type_id:store.comment_id,
      created_by:2,
    }

    const add_comment =   await create_comment(comment)
      if(add_comment.status == 200){
        $toast.success('comment added')
        fetch_comment_fun()
        handle_comment_state_true()
        comment_text.value =''
      }else{
        $toast.error('something went wrong adding comment')
      }
    }else{
      $toast.error('bill not found please check')
    }
   
  }else{
    $toast.error('comment is empty')
  }

}
onMounted(()=>{
  if(store.comment_id){
    fetch_comment_fun()
  }
})
watch(()=>store.comment_id,()=>{
  console.log()
  fetch_comment_fun(store.comment_id,'pppppppppppppppppppppppp')
})


const fetch_comment_fun = async()=>{
  if(!store.comment_id){
    // $toast.error('comment cannot be retrieved')
  }else{
    const fetch_comment =  await single_comment(store.comment_id,store.comment_state)
    if(fetch_comment.status == 200){
      comments_list.value = fetch_comment.data.data
    }else{
      $toast.error('failed to fetch comment')
    }
  }
}
const handle_complete = async(id,mentor)=>{
     const data = {
      bill_comment_id:id,
      created_by:mentor,
      completed:'yes'
     }
     const fin = await update_comment(data)
      if(fin.status == 200){
        fetch_comment_fun()
      }else{
        $toast.error('something went wrong in completion')
      }
}
</script>

<style scoped>
.page-container {
  margin: 1rem;
}
* {
  color: rgba(110, 124, 168, 1);
  background-color: rgba(255, 255, 255, 1);
}
.profile {
  width: 47px;
}
.message {
  width: 400px;
}
.comment_box {
  background-color:red;
    overflow: visible; /* or scroll, hidden, visible, etc. */
    /* You can also specify width and height to limit the size of the div */
    max-width: 100px;
    max-height: 200px; /* adjust as needed */
}
</style>
