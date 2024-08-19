<template>
  <div class="d-flex justify-content-between align-items: center mt-2 pt-2">
    <h6 class="involved_parties">Involved Parties</h6>
    <!-- <v-btn
      class="text-none text-subtitle-1"
      color="#5865f2"
      size="small"
      variant="flat"
      @click="addPartyDialog"
    >
      Create party
    </v-btn> -->
    <utils-buttons-colored-add-button :name="'New Party'" :color="'dark'" @click="handle_button_click" />
  </div>
  <div class="mt-2">
    <div
      v-for="party in partyDetails"
      :key="party.event_party_id"
      class="card mb-2"
    >
      <div  class="d-flex align-items-center mainCard rounded my-2 px-2">
        <div class="flex-shrink-0 mx-2">
          <img class="rounded-3" src="/static/icon/image_sv.svg" alt="" />
        </div>
        <div @click="viewPartyDialog(party)" style="cursor: pointer;" class="flex-grow-1 my-1">
          <div class="d-flex">
            <div class="flex-grow-1">
              <h5
                style="
                  font-size: 1.3rem;
                  margin-bottom: 0px;
                  font-weight: 500;
                  color: #2f3e6d;
                "
                class="card-title mx-1"
              >
                <!-- Citizenship Education Seminar -->
                {{ party.parties.party_name }}
              </h5>
            </div>
          </div>
          <!-- subheading -->
          <p
            class="card-text my-1"
            style="
              font-size: 1rem;
              font-weight: 500;
              margin-bottom: 0px;
              color: #3c4c7c;
            "
          >
            <img src="/static/icon/distance.svg" alt="" />
            Wellness Convention Center
          </p>
          <!-- icons -->
          <div class="d-flex">
            <div
              class="d-flex border rounded-2 p-1"
              style="background-color: #f8f9fb"
            >
              <img
                class="rounded-5"
                style="width: 20px; height: 20px"
                src="https://cdn.vuetifyjs.com/images/john.png"
                alt=""
              />
              <p class="m-0 px-2" style="height: 5px">Regina</p>
              <span
                class="border border-primary px-1 rounded-2"
                style="
                  color: #1850c5;
                  border: solid 2px #1850c5;
                  background-color: #e7f2fe;
                "
                >Speaker</span
              >
            </div>
            <div
              class="d-flex border rounded-2 p-1 ms-2"
              style="background-color: #f8f9fb"
            >
              <img
                class="rounded-5 mr-1"
                style="width: 20px; height: 20px"
                src="/static/icon/image_sv.svg"
                alt=""
              />
              <p style="height: 5px;">{{party.userCount}} Members</p>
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
            <button @click="edit_Dialog(party)" class="p-0 border-0 mx-1">
              <img style="height: 20px" src="/static/icon/Edit_sv.svg" alt="" />
            </button>
            <button class="p-0 border-0 mx-1">
              <img
                style="height: 20px"
                src="/static/icon/Delete_sv.svg"
                alt=""
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const emit = defineEmits(["openAddDialog", "openViewDilog","openEditDilog"]);
defineProps(["partyDetails"]);

function handle_button_click() {
  emit("openAddDialog");
}
function viewPartyDialog(data) {
  console.log('veiew the party')
  emit("openViewDilog",data);
}
function edit_Dialog(data) {
  console.log('edit dialog')
  emit("openEditDilog",data);
}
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
</style>
