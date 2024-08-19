<template>
    <div class="container bg-white rounded shadow" style="max-height: 100%">
      <div class="p-3" v-if="add_users_status">
        <div class="d-flex justify-content-between align-items-center">
          <h4>Edit Party</h4>
          <button class="btn" @click="closeDialog">
            <img src="/static/icon/close_button.svg" alt="" />
          </button>
        </div>
        <form @submit.prevent="submitForm">
          <!-- part logo -->
          <div></div>
          <!-- party name -->
          <div>
            <label for="partyName">Party Name</label>
            <input v-model="partyName" id="name" placeholder="Enter Paryt Name" />
          </div>
          <!-- //party tagline -->
          <div>
            <label for="partyTagline" class="form-label">Party Tagline</label>
            <textarea
              v-model="partyTagline"
              class="form-control"
              rows="3"
            ></textarea>
          </div>
          <!-- President -->
          <div>
            <label for="partyPresident"> President</label>
            <v-select :items="studentNames"></v-select>
          </div>
          <!-- Vice president -->
          <div>
            <label for="partyVicePresident">Vice President</label>
            <v-select :items="studentNames"></v-select>
          </div>
          <!-- Mentor -->
          <div>
            <label for="Mentor">Mentor</label>
            <v-select :items="['Mentor 1', ' Mentor 2', 'Mentor 3']"></v-select>
          </div>
          <!-- party members -->
          <div>
            <div class="d-flex justify-content-between align-items-center">
              <label for="">Add members</label>
              <!-- <v-btn
                prepend-icon="$vuetify"
                variant="text"
                class="text-none"
                @click="openUserSelectionDialog"
              >
                Add members
              </v-btn> -->
              <button @click="openUserSelectionDialog" class="d-flex border-0">
                <svg
                  class="my-auto mx-1"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6.39766 10.1996H7.59766V7.59961H10.1977V6.39961H7.59766V3.79961H6.39766V6.39961H3.79766V7.59961H6.39766V10.1996ZM7.00226 13.3996C6.12141 13.3996 5.2921 13.2329 4.51432 12.8996C3.73655 12.5663 3.05599 12.1079 2.47266 11.5246C1.88932 10.9413 1.43099 10.261 1.09766 9.48364C0.764323 8.70632 0.597656 7.87577 0.597656 6.99198C0.597656 6.10818 0.764323 5.28017 1.09766 4.50794C1.43099 3.73572 1.88932 3.05794 2.47266 2.47461C3.05599 1.89128 3.73631 1.43294 4.51362 1.09961C5.29095 0.766276 6.1215 0.599609 7.00529 0.599609C7.88909 0.599609 8.7171 0.766276 9.48932 1.09961C10.2615 1.43294 10.9393 1.89128 11.5227 2.47461C12.106 3.05794 12.5643 3.73696 12.8977 4.51168C13.231 5.2864 13.3977 6.11418 13.3977 6.99501C13.3977 7.87585 13.231 8.70516 12.8977 9.48294C12.5643 10.2607 12.106 10.9413 11.5227 11.5246C10.9393 12.1079 10.2603 12.5663 9.48559 12.8996C8.71087 13.2329 7.88309 13.3996 7.00226 13.3996Z"
                    fill="#1850C5"
                  />
                </svg>
                <p class="my-auto" style="color: #1850c5">Add Members</p>
              </button>
            </div>
            <div>
              <small>No members added</small>
            </div>
          </div>
          <!-- Submit button -->
          <div class="d-grid mt-4">
            <button class="btn btn-primary text-white" type="submit">
              Submit
            </button>
          </div>
        </form>
      </div>
  
      <div v-else class="p-3">
        <div class="d-flex justify-content-between">
          <button class="d-flex border-0 mx-0" @click="handle_back">
            <svg
              class="my-auto mx-1"
              width="6"
              height="10"
              viewBox="0 0 6 10"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.8 9.8002L0 5.0002L4.8 0.200195L5.65 1.0502L1.7 5.0002L5.65 8.9502L4.8 9.8002Z"
                fill="#1850C5"
              />
            </svg>
  
            <p class="my-auto" style="color: #1850c5">Back</p>
          </button>
          <button class="btn" @click="closeDialog">
            <img src="/static/icon/close_button.svg" alt="" />
          </button>
        </div>
  
        <div>
          <p style="font-size: larger; color: #041a5e; font-weight: 600">
            Add Member
          </p>
        </div>
        <div class="pb-3">
          <div class="group">
            <svg class="icon my-auto p-0" aria-hidden="true" viewBox="0 0 24 24">
              <g>
                <path
                  d="M21.53 20.47l-3.66-3.66C19.195 15.24 20 13.214 20 11c0-4.97-4.03-9-9-9s-9 4.03-9 9 4.03 9 9 9c2.215 0 4.24-.804 5.808-2.13l3.66 3.66c.147.146.34.22.53.22s.385-.073.53-.22c.295-.293.295-.767.002-1.06zM3.5 11c0-4.135 3.365-7.5 7.5-7.5s7.5 3.365 7.5 7.5-3.365 7.5-7.5 7.5-7.5-3.365-7.5-7.5z"
                ></path>
              </g>
            </svg>
            <input placeholder="Search" type="search" class="input" />
          </div>
        </div>
  
        <div
          style="border-bottom: 2px solid #e3e6f0; border-top: 2px solid #e3e6f0"
        >
          <div class="py-2">
            <p style="color: #6e7ca8">Members Added</p>
          </div>
          <div v-if="added_user_list.length == 0">
            <p style="color: #6e7ca8">No Members Added</p>
          </div>
          <div v-else>
            <div
              v-for="data in added_user_list"
              class="d-flex justify-content-between my-2"
            >
              <div class="d-flex">
                <img src="/static/icon/person.svg" alt="" />
                <p style="min-width: 200px" class="my-auto mx-2">{{ data.name }}</p>
              </div>
              <button class="btn border" @click="handle_remove_user(data)">
                <svg class="" width="15" height="2" viewBox="0 0 8 2" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 1.66634V0.333008H8V1.66634H0Z" fill="#2F3E6D"/>
                </svg>
  
              </button>
            </div>
          </div>
        </div>
        <div>
          <div>
            <p class="my-2" style="color: #6e7ca8">Available Members</p>
          </div>
          <div
            v-for="data in event_user_list"
            class="d-flex justify-content-between my-2"
          >
            <div class="d-flex justify-content-between">
              <img src="/static/icon/person.svg" alt="" />
              <p style="min-width: 200px" class="my-auto mx-2 d-flex">{{ data.name }}</p>
            </div>
            <button class="btn border" @click="handle_add_user(data)">
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6.39766 10.1996H7.59766V7.59961H10.1977V6.39961H7.59766V3.79961H6.39766V6.39961H3.79766V7.59961H6.39766V10.1996ZM7.00226 13.3996C6.12141 13.3996 5.2921 13.2329 4.51432 12.8996C3.73655 12.5663 3.05599 12.1079 2.47266 11.5246C1.88932 10.9413 1.43099 10.261 1.09766 9.48364C0.764323 8.70632 0.597656 7.87577 0.597656 6.99198C0.597656 6.10818 0.764323 5.28017 1.09766 4.50794C1.43099 3.73572 1.88932 3.05794 2.47266 2.47461C3.05599 1.89128 3.73631 1.43294 4.51362 1.09961C5.29095 0.766276 6.1215 0.599609 7.00529 0.599609C7.88909 0.599609 8.7171 0.766276 9.48932 1.09961C10.2615 1.43294 10.9393 1.89128 11.5227 2.47461C12.106 3.05794 12.5643 3.73696 12.8977 4.51168C13.231 5.2864 13.3977 6.11418 13.3977 6.99501C13.3977 7.87585 13.231 8.70516 12.8977 9.48294C12.5643 10.2607 12.106 10.9413 11.5227 11.5246C10.9393 12.1079 10.2603 12.5663 9.48559 12.8996C8.71087 13.2329 7.88309 13.3996 7.00226 13.3996Z"
                  fill="#2F3E6D"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <!-- Button with close logic -->
  <!-- <button class="btn btn-danger" @click="closeDialog">Close</button> -->
  
  <script setup>
  import { useStore } from "~/store";
  const emit = defineEmits(["closeDialog", "openUserSelectionDialog"]);
  const add_users_status = ref(true);
  const added_user_list = ref([]);
  const event_user_list = ref([]);
  import {
    createEventParty,
    get_all_users_from_school_on_event,
    getEventParticapantsByEventId,
  } from "~/apiConfig/apiConfig";
  import { ref, computed } from "vue";
  
  const props = defineProps(["eventDetails"]);
  console.log(props.eventDetails.event_id, "event id ");
  const store = useStore();
  
  function openUserSelectionDialog() {
    add_users_status.value = false;
  }
  function closeDialog() {
    emit("closeDialog");
  }
  const handle_back = () => {
    add_users_status.value = true;
  };
  const partyName = computed({
    get: () => store.partyName,
    set: (value) => store.setPartyName(value),
  });
  
  const partyTagline = computed({
    get: () => store.partyTagline,
    set: (value) => store.setPartyTagline(value),
  });
  let participants = ref([]);
  const studentNames = computed(() =>
    participants.value.map((participant) => participant.participant.student_name)
  );
  
  const fetchInitialData = async () => {
    try {
      const participantsResponse = await getEventParticapantsByEventId(
        props.eventDetails.event_id
      );
      const get_all_users = await get_all_users_from_school_on_event(
        props.eventDetails.event_id
      );
      if (get_all_users.statusCode == 200) {
        event_user_list.value = get_all_users.data;
      }
      participants.value = participantsResponse.data.data;
    } catch (error) {
      console.error("Error fetching initial data:", error);
    }
  };
  const submitForm = async () => {
    try {
      const eventPartyData = {
        event_id: props.eventDetails.event_id,
        event_party_name: store.partyName,
        event_party_tagline: store.partyTagline,
        mentor_id: "mentor 1",
        members:added_user_list.value.map((val)=>val.id)
      };
      const response = await createEventParty(eventPartyData);
      console.log(response.data);
      closeDialog();
    } catch (error) {
      console.error("Error creating event party:", error);
      alert("Error creating event party. Please try again!");
    }
  };
  onMounted(fetchInitialData);
  
  const handle_add_user = (data) => {
    added_user_list.value = [...added_user_list.value, data];
    event_user_list.value = event_user_list.value.filter(
      (val) => val.id != data.id
    );
  };
  const handle_remove_user = (data) => {
    added_user_list.value = added_user_list.value.filter(
      (val) => val.id != data.id
    );
    event_user_list.value = [...event_user_list.value, data];
  };
  </script>
  
  <style scoped>
  .form-container {
    max-height: 400px;
    overflow-y: auto;
    padding: 15px;
  }
  .group {
    display: flex;
    line-height: 28px;
    align-items: center;
    position: relative;
  }
  
  .input {
    margin-bottom: 0px;
    width: 100%;
    height: 40px;
    line-height: 28px;
    padding: 0 1rem;
    padding-left: 2.5rem;
    border: 2px solid transparent;
    border-radius: 8px;
    outline: none;
    background-color: #f3f3f4;
    color: #0d0c22;
    transition: 0.3s ease;
  }
  
  .input::placeholder {
    color: #9e9ea7;
  }
  
  .input:focus,
  input:hover {
    outline: none;
    border-color: rgba(136, 132, 255, 0.4);
    background-color: #fff;
    box-shadow: 0 0 0 4px rgba(126, 104, 255, 0.1);
  }
  
  .icon {
    position: absolute;
    left: 1rem;
    fill: #9e9ea7;
    width: 1rem;
    height: 1rem;
  }
  </style>
  