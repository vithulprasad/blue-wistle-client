<script setup>
import { Event } from "~/store/event";
import {crate_Question, get_all_parties} from '~/apiConfig/apiConfig'
const store = Event();
const {$toast} = useNuxtApp()
const selected_role = ref('')
const dropdown_value =ref('')
const question_text = ref('')
const emit = defineEmits(['set_question']);
const {edit_data}  = defineProps(['edit_data'])
const parties_list = ref([])
const selectedParty = ref('Ministry of Human Resource Development')
const party = ref('')
const handle_back = () => {
  store.set_event_state(null);
};
const handle_submit_question =async()=>{
  console.log(selectedParty.value.id,'-------')
  if(selectedParty.value?.id == undefined){
    $toast.error('please select a ministry')
    return 
  }
    const val = parseInt(dropdown_value.value)
    const data = {
    event_id: 1,
    ministry_id: val,
    theme_id: 1,
    Question: question_text.value,
    Question_to: selectedParty.value.id,
    created_by: store.user_id
  };
   const create = await crate_Question(data)
   console.log(create.data,'------------9090999')
    if(create.data.statusCode == 200){
        $toast.success('question created successfully')
        emit('set_question',create.data.data);
        store.set_question_refresh()

    }else{
      $toast.error(create.data.message)
    }
} 
const handle_text = (data)=>{
  question_text.value = data
}
const fetch_parties_server = async()=>{
  const response = await get_all_parties()
  if(response.data.statusCode == 200){
    parties_list.value= response.data.data
  }else{
     $toast.error(response.data.message)
  }
}
onMounted(()=>{
  fetch_parties_server()
   if(edit_data){
    question_text.value = edit_data?.Question
   }
})
const handleSelect =(e)=>{
   console.log(e.target.value.id,'---------------------------------',selectedParty.value)
   
}
</script>

<template>
  <div class="border w-90 p-3 mx-2" style=" background-color: rgba(255, 255, 255, 1);">
    <div class="d-flex justify-content-between w-100"  style="background-color: #F8F9FB;">
      <h3>Ask Questions</h3>
      <button @click="handle_back" class="border p-0 m-0">
        <svg
          width="40px"
          height="40px"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill-rule="evenodd"
            clip-rule="evenodd"
            d="M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12ZM8.96963 8.96965C9.26252 8.67676 9.73739 8.67676 10.0303 8.96965L12 10.9393L13.9696 8.96967C14.2625 8.67678 14.7374 8.67678 15.0303 8.96967C15.3232 9.26256 15.3232 9.73744 15.0303 10.0303L13.0606 12L15.0303 13.9696C15.3232 14.2625 15.3232 14.7374 15.0303 15.0303C14.7374 15.3232 14.2625 15.3232 13.9696 15.0303L12 13.0607L10.0303 15.0303C9.73742 15.3232 9.26254 15.3232 8.96965 15.0303C8.67676 14.7374 8.67676 14.2625 8.96965 13.9697L10.9393 12L8.96963 10.0303C8.67673 9.73742 8.67673 9.26254 8.96963 8.96965Z"
            fill="#1C274C"
          />
        </svg>
      </button>
    </div>
    <!-- <div class="mt-4">
      <span>Question to</span>
      <div class="form-check d-flex gap-3">

        <div class="mx-3">
          <input
            class="form-check-input"
            type="radio"
            name="flexRadioDefault"
            value="Ministry"
            id="flexRadioDefault1"
            v-model="selected_role"
          />
          <label class="form-check-label mx-2" for="flexRadioDefault1">
            Ministry
          </label>
        </div>
        <div class="form-check mx-3">
        <input
          class="form-check-input"
          type="radio"
          name="flexRadioDefault"
          id="flexRadioDefault2"
          value="member"
          v-model="selected_role"
          checked
        />
        <label class="form-check-label mx-2" for="flexRadioDefault2"> Member </label>
      </div>
      </div>
      
    </div> -->
     <div class="my-2">
        <span>Ministry</span>
        <div class="dropdown w-100">
  
          <select class="form-control" v-model="selectedParty" @change="handleSelect" name="" id="">
          <option value="" selected disabled>Ministry of Human Resource Development</option>
          <option :value="party" v-for="party in parties_list" :key="party.id">
            {{ party.party_name }}
            </option>
      </select>
     </div>
    </div>

    <div>
        <span>Question</span>
        <div class="border p-3" style="background-color: #F8F9FB ;">
       <lazy-utils-text-editor :text="question_text" @input="handle_text"/>
          
        </div>
        <div class="w-100 border my-4"></div>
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
          <div class="d-flex" v-if=" selectedParty?.party_name">
            <div class="rounded-3 border d-flex p-1">
              <img
                style="width: 20px; height: 20px"
                src="https://i.pinimg.com/564x/8c/88/5c/8c885c7e1f0b7f6beb3813b591eec52b.jpg"
                alt=""
              />
             <span style="font-weight: 500">person</span>
            </div>
            <div class="rounded-3 border d-flex p-1 px-2 mx-2">
              <div class="rounded-5 mr-2">
                <img
                  style="width: 20px; height: 20px"
                  class="rounded-5"
                  :src="selectedParty.partyLogo"
                  alt=""
                />
              </div>

              <span style="font-weight: 600"> {{ selectedParty.party_name }} </span>
            </div>
          </div>
        </div>
    </div>


   
    <div
      class="d-flex justify-content-center align-items-center"
      style="padding-top: 100px"
    >
      <button
      @click="handle_submit_question"
        class="w-90 text-center text-light p-2 rounded-2"
        style="background-color: #2766da; width: 400px"
      >
        Submit
      </button>
    </div>
  </div>
</template>

<style scoped></style>
