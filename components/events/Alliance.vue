<template>
  <div class="d-flex justify-content-between align-items: center mt-2 pt-2">
    <h6 class="involved_parties">Involved Alliance</h6>

    <utils-buttons-colored-add-button
      :name="'Map Party'"
      :color="'dark'"
      @click="handle_button_click"
    />
  </div>
  <div class="mt-2">
    <div
      v-for="alliance in alliance_list"
      class="d-flex align-items-center mainCard rounded-2 my-2 p-2 border"
      style="background-color: white"
    >
      <!-- <div class="flex-shrink-0 mx-2">
        <img class="rounded-3" src="/static/icon/image_sv.svg" alt="" />
      </div> -->
      <div>
        <div style="width: 100px" class="wrap">
          <img
            v-for="(party, index) in alliance.parties"
            :key="index"
            :style="{
              left: `${index * 10}px`,
              top: `${index * 10}px`,
              zIndex: alliance.parties.length - index,
            }"
            src="/static/icon/image_sv.svg"
            class="stacked-image"
          />
        </div>
      </div>

      <div @click="viewPartyDialog(alliance)" style="cursor: pointer;" class="flex-grow-1 my-1">
        <div class="d-flex">
          <div class="flex-grow-1">
            <h5
              style="
                font-size: 1.3rem;
                font-weight: 500;
                color: #2f3e6d;
                line-height: 1;
              "
              class="card-title mx-1 d-flex flex-wrap"
            >
              <!-- Citizenship Education Seminar -->

              <p
                v-for="(heading, i) in alliance"
                style="
                  margin: 0;
                  line-height: 1;
                  font-size: 1.3rem;
                  font-weight: 500;
                  color: #2f3e6d;
                "
              >
                {{ heading.alliance_name }}
               
              </p>
            </h5>
          </div>
        </div>
        <!-- subheading -->
         <div class="d-flex flex-wrap">

      
        <p
         v-for="(value, i) in alliance.parties"
          class="card-text my-1 "
          style="
            font-size: 1rem;
            font-weight: 500;
            margin-bottom: 0px;
            color: #3c4c7c;
          "
        >
        {{ value.party_name }} , 
        <!-- <span v-if="value.parties.length - 1 != i">,</span> -->
        </p>
      </div>
        <!-- icons -->
        <div class="d-flex">
          <div
              v-for="(value, i) in alliance.parties"
            class="d-flex border rounded-2 p-1 ms-2"
            style="background-color: #f8f9fb"
          >
            <img
              class="rounded-5"
              style="width: 20px; height: 20px"
              src="/static/icon/image_sv.svg"
              alt=""
            />
            <p class="m-0 px-2" style="height: 5px">
              {{ value.members_count }} Members
            </p>
          </div>
        </div>
      </div>

      <div class="h-100">
        <!-- <div class="dropdown-center ms-auto">
            <button
              class="btn btn-secondary menu"
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <img src="/static/icon/more_vert.svg" alt="" />
            </button>
            <ul class="dropdown-menu" style="">
              <li>
                <NuxtLink
                  class="dropdown-item"
                  :to="'/events/listEvents/' + eventValues.event_id"
                >
                  View Details
                </NuxtLink>
              </li>
              <li><a class="dropdown-item" href="#">Edit</a></li>
              <li><a class="dropdown-item" href="#">Delete</a></li>
            </ul>
          </div> -->
        <div class="h-100" style="margin-top: -40px">
          <button @click="edit_aliance_handler" class="p-0 border-0 mx-1">
            <img style="height: 20px" src="/static/icon/Edit_sv.svg" alt="" />
          </button>
          <button class="p-0 border-0 mx-1">
            <img style="height: 20px" src="/static/icon/Delete_sv.svg" alt="" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { fetch_alliance } from "~/apiConfig/apiConfig";
let alliaceName = "this is alliance name";
let allianceTagline = "This is alliacne taghline";
const emit = defineEmits(["openAddDialog", "openViewDilog", "openEditDilog"]);
const { eventDetails } = defineProps(["eventDetails"]);
const alliance_list = ref([]);

function viewPartyDialog(data) {
  console.log("opening view aliance");
  emit("openViewDilog",data);
}
const handle_button_click = () => {
  console.log("opening add aliance");
  emit("openAddDialog");
};
const edit_aliance_handler = () => {
  console.log("opening edit aliance");
  emit("openEditDilog");
};
const fetch_alliance_fun = async () => {
  const res = await fetch_alliance(eventDetails.event_id);
  if (res.statusCode == 200) {
    alliance_list.value = res.data;
  }
};
onMounted(() => {
  fetch_alliance_fun();
});
</script>

<style scoped>
.involved_parties {
  color: #3c4c7c;
  font-size: 16px;
  font-family: Inter;
  font-weight: 600;
  line-height: 20px;
  word-wrap: break-word;
}
.party_title {
  color: #2f3e6d;
  font-size: 16px;
  font-family: Inter;
  font-weight: 600;
  line-height: 20px;
  word-wrap: break-word;
}
.party_tag {
  color: #3c4c7c;
  font-size: 12px;
  font-family: Inter;
  font-weight: 500;
  line-height: 14px;
  word-wrap: break-word;
}
.menu {
  border: 0cap !important;
  background: none !important;
}
.wrap {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  height: 50px; /* Adjust based on image size */
  width: fit-content;
  margin: 0 auto;
}

.stacked-image {
  position: absolute;
  top: 0;
  width: 50px; /* Adjust based on your image size */
  height: 50px; /* Adjust based on your image size */
  transition: transform 0.3s ease;
  border-radius: 5%;
}

.stacked-image:hover {
  transform: scale(1.1); /* Optional: Scale image on hover */
}
</style>
