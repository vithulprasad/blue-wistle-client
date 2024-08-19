<template>
    <div class="container bg-white rounded shadow" style="max-height: 100%">
      <div class="p-3">
        <div class="d-flex justify-content-between align-items-center">
          <h4>Edit Alliance</h4>
          <button class="btn" @click="closeDialog">
            <img src="/static/icon/close_button.svg" alt="" />
          </button>
        </div>
        <form @submit.prevent="crete_alliance_fun">
          <div class="my-5">
            <div>
              <span style="color:#2F3E6D">Alliance</span>
            </div>
            <div>
               <input @change="handle_alliance_name" type="text" placeholder="enter alliance name">
            </div>
          </div>
        
          <div class="my-5">
            <div>
              <span style="color:#2F3E6D">Parties</span>
            </div>
            <div>
              <utils-select :options="eventParty.map((val)=>val.parties.party_name)" @selected_filed="selected_data" :name="'number'"/>
            </div>
          </div>
  
             <div class="my-5">
            <div>
              <span style="color:#2F3E6D">Committee</span>
            </div>
            <div>
              <utils-select :options="['test','test 2','test 3','test 4']" :name="'number'"/>
            </div>
          </div>
          <div class="my-5">
            <div>
              <span style="color:#2F3E6D">Mentor</span>
            </div>
            <div>
              <utils-select :options="['dad','mom']" :name="'number'"/>
            </div>
          </div>
          <!-- Submit button -->
         
          <div class="d-grid mt-4">
            <button class="btn btn-primary text-white my-5" type="submit">
              Submit 
            </button>
          </div>
        </form>
      </div>
    </div>
  </template>
  
  <!-- Button with close logic -->
  <!-- <button class="btn btn-danger" @click="closeDialog">Close</button> -->
  
  <script setup>
  import {getPartyByEventId,crete_alliance} from '~/apiConfig/apiConfig'
  const { $Toaster  } = useNuxtApp()
  const emit = defineEmits(["closeDialog", "openUserSelectionDialog"]);
  const {eventsData,eventParty} = defineProps(['eventsData','eventParty'])
  const selected_value = ref([])
  const selected_committee = ref([])
  const selected_mentor = ref([])
  const alliance_name = ref(null)
  function openUserSelectionDialog() {
    emit("openUserSelectionDialog");
  }
  function closeDialog() {
    emit("backToAlliance");
  }
  const selected_data =(data)=>{
    console.log(data,'ooo')
    selected_value.value = data
  }
  const handle_alliance_name =(data)=>{
    alliance_name.value = data.target.value
  }
  const crete_alliance_fun = async()=>{
    const party = eventParty.map((val)=>val.parties)
    const party_id = selected_value.value.map((val)=>{
      return party.filter((p)=>val==p.party_name)
    })
    const data={
       event_id:eventsData,
       alliance_name:alliance_name.value,
       event_party:party_id.map((val)=>val[0].id),
       Committee:selected_committee.value,
       mentor:selected_mentor.value
    }
  
  const res = await  crete_alliance(data)
    if(res.statusCode == 200){
      $Toaster(res.message,'success')
    }else{
      $Toaster(res.message,'Error')
    }
  }
  </script>
  
  <style scoped>
  .form-container {
    max-height: 400px;
    overflow-y: auto;
    padding: 15px;
  }
  </style>
  