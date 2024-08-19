<script setup>
import { Event } from "~/store/event";
const store = Event();
const handleAskQuestion = () => {
  store.set_event_state("addQuestion");
};
const current_button = ref(null)
const set_current_button = (data)=>{
        store.set_question_view(data)
        current_button.value = data
}
</script>

<template>
  <div
    class="w-100 d-flex justify-content-between"
    style="background-color: #f8f9fb"
  >
    <div>
      <h3 style="background-color: #f8f9fb">
        Let's Raise your voice, Ask questions
      </h3>
      <p style="background-color: #f8f9fb; color: #6e7ca8">
        Amplify your voice, pose questions – an invitation to engage, inquire,
        and foster dialogue
      </p>
    </div>

    <button
      v-if="store.user_role != 'mentor'"
      style="
        height: 34px;
        background-color: #0e3ca8;
        
      "
      class="d-flex align-content-center rounded-2 px-2 mx-1 pt-1 text-light"
      @click="handleAskQuestion"
    >
      Ask Question
    </button>
  </div>
  <div
    class="d-flex justify-content-between mb-4"
    style="height: 32px; background-color: #f8f9fb"
  >
    <div
      class="d-flex w-100"
      style="background-color: #f8f9fb"
      v-if="store.user_role == 'privet_member' || store.user_role == 'mentor'"
    >
      <button
        @click="set_current_button('WaitingForApproval')"
        class="rounded-3 py-2 px-2 fs-6 d-flex align-items-center border"

        :style="current_button == 'WaitingForApproval' ? 'background-color:#2766da;color:white': 'background-color: #9FA6B2; color:white'"
      >
        WaitingForApproval
      </button>
      <button
      @click="set_current_button('Approved')"
        class="rounded-3 px-2 d-flex align-items-center border mx-1"
        :style="current_button == 'Approved' ? 'background-color:#2766da;color:white': 'background-color: #9FA6B2; color:white'"
      >
        ApprovedQuestions
      </button>
      <button
      @click="set_current_button('Rejected')"
      
        class="rounded-3 px-2 mx-1 d-flex align-items-center border mx-1"
        :style="current_button == 'Rejected' ? 'background-color:#2766da;color:white': 'background-color: #9FA6B2; color:white'"
      >
        Rejected
      </button>
    </div>
    <div
      class="d-flex w-100 justify-content-around"
      style="background-color: #f8f9fb"
      v-else
    >
      <button
       @click="set_current_button('ByMe')"

        class="rounded-3 py-2 px-2 fs-6 d-flex align-items-center border mx-1"
        :style="current_button == 'ByMe' ? 'background-color:#2766da;color:white': 'background-color: #f1f2f8 ; color:black'"
      >
        ByMe
      </button>

      <button
      @click="set_current_button('ForMe')"

        class="rounded-3 d-flex px-2 align-items-center border mx-1"
        :style="current_button == 'ForMe' ? 'background-color:#2766da;color:white': 'background-color: #f1f2f8'"
      >
        ForMe
      </button>

      <div class="d-flex " v-if="store.user_role  == 'President'">
        <button
        @click="set_current_button('ByParty')"

          class="rounded-3 px-2 d-flex align-items-center border"
          :style="current_button == 'ByParty' ? 'background-color:#2766da;color:white': 'background-color: #f1f2f8'"
        >
          ByParty
        </button>
        <button
        @click="set_current_button('ByAlliance')"

          class="rounded-3 px-2 d-flex align-items-center border"
          :style="current_button == 'ByAlliance' ? 'background-color:#2766da;color:white': 'background-color: #f1f2f8'"
        >
          ByAlliance
        </button>
      </div>
      <div v-else>
        <button
        @click="set_current_button('ForMinisterOfState')"

          class="rounded-3 px-2 d-flex align-items-center border"
          :style="current_button == 'ForMinisterOfState' ? 'background-color:#2766da;color:white': 'background-color: #f1f2f8'"
        >
          ForMinisterOfState
        </button>
    
      </div>
    
    </div>

    <div
      class="d-flex w-100 justify-content-end"
      style="background-color: #f8f9fb"
    >
      <div class="dropdown" v-if="store.user_role == 'mentor'">
        <button
          class="rounded-3 m-0 p-1 px-2 d-flex align-items-center border dropdown-toggle me-1"
          type="button"
          id="dropdownMenuButton"
          data-bs-toggle="dropdown"
          aria-haspopup="true"
          aria-expanded="false"
        >
          Party : All
        </button>

        <div class="dropdown-menu" aria-labelledby="dropdownMenuButton">
          <a class="dropdown-item" href="#">
            <div class="rounded-5 mr-2">
              <img
                style="width: 20px; height: 20px"
                class="rounded-5"
                src="https://i.pinimg.com/564x/54/f3/3b/54f33b45252ce3e0b8afe96efd6fc6fc.jpg"
                alt=""
              />
              <span class="mx-3"> UPP</span>
            </div>
          </a>
          <a class="dropdown-item" href="#">
            <div class="rounded-5 mr-2">
              <img
                style="width: 20px; height: 20px"
                class="rounded-5"
                src="https://i.pinimg.com/736x/f0/3e/48/f03e48cb1e3a3ecc5bee9942cbaf8fc1.jpg"
                alt=""
              />
              <span class="mx-3"> UPP</span>
            </div>
          </a>
          <a class="dropdown-item" href="#">
            <div class="rounded-5 mr-2">
              <img
                style="width: 20px; height: 20px"
                class="rounded-5"
                src="https://i.pinimg.com/564x/dd/a8/49/dda849a19e9d0c7a339045b1f0aab235.jpg"
                alt=""
              />
              <span class="mx-3"> UPP</span>
            </div>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped></style>
