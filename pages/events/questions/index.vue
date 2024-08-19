<script setup>
definePageMeta({
  layout: "main",
});
import { onMounted, watch } from "vue";
import { Event } from "~/store/event";
import {find_all_Question, crate_Question_replay,Question_action,delete_Question} from '~/apiConfig/apiConfig'
import toast from "~/plugins/toast";
const {$toast} = useNuxtApp()
const store = Event()
const question_list = ref([])
const event_name =ref('')
const person_name = ref('')
const edit_data = ref(null)
const reply = ref(true)
const replay_text = ref('')
const current_index = ref(0)

const add_reply =(index)=>{
       current_index.value = index
     reply.value = !reply.value
}
const fetch_questions = async(id,state)=>{
  try {
    person_name.value = store.user_name
     const find_question = await find_all_Question(store.user_id,state?state:null)
    
     if(find_question.data.statusCode == 200){
      question_list.value=find_question.data.data
     }else{
      $toast.error(find_question.data.message)
     }
  } catch (error) {
    $toast.error('something went wrong in question fetching')
  }
}



const set_feedback =(data,id)=>{
     store.set_question_feedback_id(id)
     store.set_event_state(data)
}
watch(()=>store.event_state,()=>{

})
const short =(data)=>{
    return store.event_state=='feedback'?data.substring(0, 15)+"...":data
}


onMounted(()=>{
    fetch_questions(store.user_id,store.question_view)
})
watch(()=>store.question_refresh,()=>{
  fetch_questions(store.user_id,store.question_view)
})

watch(()=>store.question_view,()=>{
  fetch_questions(store.user_id,store.question_view)
})
const handle_data=(data)=>{
  fetch_questions(store.user_id,store.question_view)
}
const handle_replay=async(id,notice)=>{
     const feedback = {
         feedback_id :id,
         question_id :notice,
         reply:replay_text.value,
         created_by:store.user_id
     }
     console.log(feedback,'this is the feedback')
     add_reply(null)
     const create_reply = await crate_Question_replay(feedback)
     console.log(create_reply,'ooooo')
     if(create_reply.data.statusCode == 200){
       $toast.success('replay added')
       fetch_questions(store.user_id,store.question_view)
     }else{
      $toast.error(create_reply.data.message)
     }
}
const set_state = async(state,id)=>{
    console.log(state,id)
    const res = await Question_action(id,state)
    if(res.data.statusCode == 200){
       $toast.success(res.data.message)
       fetch_questions(store.user_id,store.question_view)
    }else{
      $toast.error(res.data.message)
    }
}
const formattedText = (data) => {
  if (data) {
    return data?.replace(/\n/g, "<br>");
  } else {
    return "no data";
  }
};
const handle_question_add = ()=>{
  edit_data.value =null
  console.log('question added')
  fetch_questions()
}

const handle_edit =(data)=>{
  edit_data.value = data
  store.set_event_state('addQuestion')
}

const handle_delete = async(data)=>{
     const delete_res = await delete_Question(data.id)
     if(delete_res.data.statusCode == 200){
      $toast.success('Question deleted successfully')
      fetch_questions()
     }else{
       $toast.error(delete_res.data.message)
     }
}


</script>

<template>
  <div class="w-100"  style="background-color: #F8F9FB;">
    <LazyEventsQuestion/>
  

   <div :class="store.event_state != null ? 'd-flex' :null ">

  <div v-if="question_list.length > 0"  style="background-color: #F8F9FB;">
    <div class="p-4 border my-3" :style="store.event_state !=null  ? 'width:540px': null" v-for="val in question_list">
        <span v-if="val.status == null" style="background-color: #E0E7FF;" class="p-2 py-1 border rounded-3 pt-0 bg-primary">Waiting for approval</span>
        <span v-if="val.status == 'Rejected'" style="background-color: #FFB8BB;" class="p-2 py-1 border rounded-3 pt-0 text-danger">Rejected</span>
        <span v-if="val.status == 'Approved'" style="background-color: #E0FFE3;" class="p-2  py-1 border rounded-3 pt-0 text-success">Approved</span>
      <div :class="store.event_state == 'feedback' ? 'w-100 d-flex' :'w-100 d-flex justify-content-between'">
        <div :class="store.event_state == 'feedback' ? 'd-flex align-items-center':'d-flex align-items-center w-100'" >
          <svg
            style="height: 20px"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 32 32"
            id="bank"
          >
            <g>
              <polygon
                fill="none"
                stroke="#000"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                points="3 9 16 3 29 9 3 9"
              ></polygon>
              <line
                x1="3"
                x2="29"
                y1="29"
                y2="29"
                fill="none"
                stroke="#000"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
              ></line>
              <line
                x1="5"
                x2="27"
                y1="26"
                y2="26"
                fill="none"
                stroke="#000"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
              ></line>
              <line
                x1="5"
                x2="27"
                y1="12"
                y2="12"
                fill="none"
                stroke="#000"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
              ></line>
              <line
                x1="7"
                x2="7"
                y1="15"
                y2="23"
                fill="none"
                stroke="#000"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
              ></line>
              <line
                x1="13"
                x2="13"
                y1="15"
                y2="23"
                fill="none"
                stroke="#000"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
              ></line>
              <line
                x1="19"
                x2="19"
                y1="15"
                y2="23"
                fill="none"
                stroke="#000"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
              ></line>
              <line
                x1="25"
                x2="25"
                y1="15"
                y2="23"
                fill="none"
                stroke="#000"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
              ></line>
            </g>
          </svg>
          <h4  class="pt-2" style="color: #3c4c7c">
           {{store.event_state  !=null ? event_name.substring(0, 10) + "...":event_name}}
          </h4>
        </div>
        <div class="d-flex w-50 justify-content-around" style="height: 32px;"  v-if="store.user_role =='mentor' && val.status == null">
          <button :style="store.event_state  !=null ? 'width:70px; height:30px;padding:0 ': null" @click="set_feedback('feedback',val.id)">Feedback</button>
          <button :style="store.event_state  !=null ? 'width:70px; height:30px;padding:0 10px 0 10px': null" class="border rounded-2 px-2 pt-0"  @click="set_state('Rejected',val.id)">Reject</button>
          <button
          @click="set_state('Approved',val.id)"
          :style="store.event_state  !=null ? 'width:80px; height:30px;padding:0 10px 0 10px': null"
            class="border text-light rounded-2 px-2 pt-0"
            style="background-color: #2766da"
          >       
            Approve
          </button>
        </div>
        <div v-else> 
          <div class="dropdown">
          <button
            class="dropdown-toggle border p-2 rounded-2"
            type="button"
            id="dropdownMenuButton"
            data-bs-toggle="dropdown"
            aria-haspopup="true"
            aria-expanded="false"
          >
            <svg
              class="w-6 h-6 text-gray-800 dark:text-white"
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
                stroke-width="2"
                d="M12 6h.01M12 12h.01M12 18h.01"
              />
            </svg>
          </button>
          <div class="dropdown-menu" aria-labelledby="dropdownMenuButton">
            <button @click="handle_edit(val)" class="dropdown-item" href="#">
              <svg
                class="w-6 h-6 text-gray-800 dark:text-white"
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
                  d="M10.779 17.779 4.36 19.918 6.5 13.5m4.279 4.279 8.364-8.643a3.027 3.027 0 0 0-2.14-5.165 3.03 3.03 0 0 0-2.14.886L6.5 13.5m4.279 4.279L6.499 13.5m2.14 2.14 6.213-6.504M12.75 7.04 17 11.28"
                />
              </svg>

              Edit
            </button>
            <button @click="handle_delete(val)"class="dropdown-item" href="#">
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
                  d="M8.586 2.586A2 2 0 0 1 10 2h4a2 2 0 0 1 2 2v2h3a1 1 0 1 1 0 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8a1 1 0 0 1 0-2h3V4a2 2 0 0 1 .586-1.414ZM10 6h4V4h-4v2Zm1 4a1 1 0 1 0-2 0v8a1 1 0 1 0 2 0v-8Zm4 0a1 1 0 1 0-2 0v8a1 1 0 1 0 2 0v-8Z"
                  clip-rule="evenodd"
                />
              </svg>

              Delete
            </button>
          </div>
        </div>
        </div>
        
      </div>
      <div class="d-flex">
        <span style="color: #6e7ca8"> 12/03/2024 6:40 PM</span>
        <button class="border py-0 px-1 mx-2">Waiting for approval</button>
      </div>
      <div class="p-3" style="color: #6e7ca8">
        <p v-html="formattedText(val.Question)"></p>
          
      </div>
      <div class="w-100 border"></div>




      <div :class="store.event_state  !=null ? null: 'd-flex w-100 mt-3'">
        <div class="w-100">
          <div class="d-flex align-items-center">
            <svg
              width="20px"
              height="20px"
              viewBox="0 -3.5 64 64"
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              xmlns:xlink="http://www.w3.org/1999/xlink"
              xmlns:sketch="http://www.bohemiancoding.com/sketch/ns"
            >
              <title>Person-conversation</title>
              <desc>Created with Sketch.</desc>
              <defs></defs>
              <g
                id="Page-1"
                stroke="none"
                stroke-width="1"
                fill="none"
                fill-rule="evenodd"
                sketch:type="MSPage"
              >
                <g
                  id="Person-conversation"
                  sketch:type="MSLayerGroup"
                  transform="translate(1.000000, 1.000000)"
                  stroke="#6B6C6E"
                  stroke-width="2"
                >
                  <path
                    d="M29.5,41.8 C27.6,40.9 25,39.3 25,37.8 C25,37 25.3,36.5 25.6,36.4 C29.3,34.4 30.6,27.8 30.9,27.8 C32.1,27.8 33,24.8 33,22.8 C33,21.2 32.5,21.2 31.6,20.7 L31.6,20.5 C31.6,15.2 27.4,11 22.1,11 C16.7,11 12.2,15.4 12.2,20.7 L12.2,20.9 C11.3,21.4 11,21.6 11,23.2 C11,25.2 11.7,28.1 13,28.1 C13.2,28.1 14.9,34.3 18.4,36.4 C18.6,36.5 19,36.9 19,37.6 C19,39.3 16.3,40.8 14.3,41.8 C11.9,43 0.1,44 0.1,55 L44.1,55 C44,44 32.5,43.3 29.5,41.8 L29.5,41.8 Z"
                    id="Shape"
                    sketch:type="MSShapeGroup"
                  ></path>
                  <path
                    d="M42.8,18.9 C42.2,18.7 41.6,18.4 41,18.1 C37.3,16.2 34.9,13 35,9.5 C35.1,4 41.3,-0.3 48.8,4.26325641e-14 C56.3,0.2 62.2,4.9 62,10.4 C61.9,15.9 55.7,20.2 48.2,19.9 C47.8,19.9 47.5,19.9 47.1,19.8 L47.1,19.8 L37.9,24 L41,18.2"
                    id="Shape"
                    sketch:type="MSShapeGroup"
                  ></path>
                </g>
              </g></svg
            ><span style="font-weight: 600">Question by</span>
          </div>


          <div class="d-flex">
            <div class="rounded-3 border d-flex p-1">
              <img
                style="width: 20px; height: 20px"
                src="https://i.pinimg.com/564x/8c/88/5c/8c885c7e1f0b7f6beb3813b591eec52b.jpg"
                alt=""
              />
              <span style="font-weight: 500">
              {{short(person_name)}}
              </span>
              <button
                class="d-flex mx-3 p-0 border rounded-2 px-1 align-items-center"
                style="background: #e7f2fe"
              >
                <svg
                  width="16px"
                  height="16px"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5.75 1C6.16421 1 6.5 1.33579 6.5 1.75V3.6L8.22067 3.25587C9.8712 2.92576 11.5821 3.08284 13.1449 3.70797L13.5582 3.87329C14.9831 4.44323 16.5513 4.54967 18.0401 4.17746C18.6711 4.01972 19.1778 4.7036 18.8432 5.26132L17.5647 7.39221C17.2232 7.96137 17.0524 8.24595 17.0119 8.55549C16.9951 8.68461 16.9951 8.81539 17.0119 8.94451C17.0524 9.25405 17.2232 9.53863 17.5647 10.1078L19.1253 12.7089C19.4361 13.2269 19.1582 13.898 18.5721 14.0445L18.472 14.0695C16.7024 14.5119 14.8385 14.3854 13.1449 13.708C11.5821 13.0828 9.8712 12.9258 8.22067 13.2559L6.5 13.6V21.75C6.5 22.1642 6.16421 22.5 5.75 22.5C5.33579 22.5 5 22.1642 5 21.75V1.75C5 1.33579 5.33579 1 5.75 1Z"
                    fill="#1C274C"
                  />
                </svg>
                <span
                  style="
                    color: #1850c5;
                    background-color: #e7f2fe;
                    font-weight: 600;
                  "
                >
                  President
                </span>
              </button>
            </div>
            <div class="rounded-3 border d-flex p-1 px-2 mx-2">
              <div class="rounded-5 mr-2">
                <img
                  style="width: 20px; height: 20px"
                  class="rounded-5"
                  src="https://i.pinimg.com/564x/54/f3/3b/54f33b45252ce3e0b8afe96efd6fc6fc.jpg"
                  alt=""
                />
              </div>

              <span style="font-weight: 600"> UPP </span>
            </div>
          </div>
        </div>

        <div class="w-100">
          <div class="d-flex align-items-center">
            <svg
              fill="#000000"
              height="20px"
              width="20px"
              version="1.1"
              id="Capa_1"
              xmlns="http://www.w3.org/2000/svg"
              xmlns:xlink="http://www.w3.org/1999/xlink"
              viewBox="0 0 53.807 53.807"
              xml:space="preserve"
            >
              <g>
                <path
                  d="M53.461,33.721l-10.807-9.333c-0.297-0.257-0.716-0.315-1.07-0.152C41.228,24.398,41,24.753,41,25.144v7.851H13
                  c-6.065,0-11-4.935-11-11s4.935-11,11-11h9v-2H12v0.051C5.299,9.56,0,15.165,0,21.996s5.299,12.435,12,12.949v0.051h29v8.816
                  c0,0.391,0.228,0.747,0.584,0.909c0.133,0.061,0.275,0.091,0.416,0.091c0.235,0,0.468-0.083,0.654-0.243l10.807-9.333
                  c0.22-0.19,0.346-0.466,0.346-0.757S53.681,33.911,53.461,33.721z M43,41.627V27.33l8.277,7.148L43,41.627z"
                />
              </g></svg
            ><span style="font-weight: 600">Question to</span>
          </div>
          <div class="d-flex">
            <div class="rounded-3 border d-flex p-1">
              <img
                style="width: 20px; height: 20px"
                src="https://i.pinimg.com/564x/8c/88/5c/8c885c7e1f0b7f6beb3813b591eec52b.jpg"
                alt=""
              />
             <span style="font-weight: 500"> {{short(val.Question_to?.party_name)}}</span>
            </div>
            <div class="rounded-3 border d-flex p-1 px-2 mx-2">
              <div class="rounded-5 mr-2">
                <img
                  style="width: 20px; height: 20px"
                  class="rounded-5"
                  :src="val.Question_to[0]?.partyLogo"
                  alt=""
                />
              </div>

              <span style="font-weight: 600"> {{ val.Question_to[0]?.party_name }} </span>
            </div>
          </div>
        </div>
      </div>
      <div
            v-if="val?.feedback"
            v-for="(feedback,index) in val?.feedback"
            class="my-3 p-3 border"
            style="background-color: #f8f9fb"
          >
            <div class="rounded-3 border d-flex p-1" style="width: 170px">
              <img
                style="width: 20px; height: 20px"
                src="https://i.pinimg.com/564x/8c/88/5c/8c885c7e1f0b7f6beb3813b591eec52b.jpg"
                alt=""
              />
              <span style="font-weight: 500">
                {{ short("regina") }}
              </span>
              <button
                class="d-flex mx-3 p-0 border rounded-2 px-1 align-items-center"
                style="background: #e7f2fe"
              >
                <span
                  style="
                    color: #6820ff;
                    background-color: #e7f2fe;
                    font-weight: 600;
                  "
                >
                  Mentor
                </span>
              </button>
            </div>
            <span class="mb-3" style="background-color: #f8f9fb"
              >{{ feedback?.feedback }}
            </span>
            <div class="w-100 border"  ></div>
            <div style="background-color: #f8f9fb" class="my-2" v-if="reply == false && index == current_index">
                 <input type="text" v-model="replay_text">
                 <button class="p-1 bg-primary" @click="handle_replay(feedback?.id,val.id)">submit</button>
            </div>
            <div style="background-color: #f8f9fb" v-else>
         
            <div style="background-color: #f8f9fb" class="my-3" v-if="feedback.replies" v-for="reply in feedback.replies">
              <div class="rounded-3 border d-flex p-1" style="width: 80px">
              <img
                style="width: 20px; height: 20px"
                src="https://i.pinimg.com/564x/f4/4b/c1/f44bc15bfc89dd0811b534584081c7cb.jpg"
                alt=""
              />
              <span style="font-weight: 500">
                {{ 'You'}}
              </span>
            
            </div>
              {{ reply?.reply }}
            </div>
            <button @click="add_reply(index)" class="p-0 d-flex justify-content-center align-items-center ">
              <svg width="16"  height="16"  id="i-reply" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="#1850c5" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
                  <path d="M10 6 L3 14 10 22 M3 14 L18 14 C26 14 30 18 30 26"></path>
              </svg>
              <span class="px-3" style="color: #1850c5;background-color: #f8f9fb">reply</span>
            </button>
            </div>
       
          </div>



    </div>
</div>
<!-- <div v-else>
     no question found
</div> -->
     <div v-if="store.event_state =='feedback'" class="my-3 w-100"  style="background-color: #F8F9FB;">
        <EventsQuestionFeedBack @set_feedback="handle_data"/>
     </div>
     <div v-else-if="store.event_state =='addQuestion'" class="my-3 w-100"  style="background-color: #F8F9FB;">
        <UtilsQuestions :edit_data="edit_data" @set_question="handle_question_add"/>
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
