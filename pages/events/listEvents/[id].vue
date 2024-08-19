<template>
  <div class="">
    <div class="row">
      <div
        :class="{
          'col-lg-6': isDialogOpen ,
          'col-lg-12': !isDialogOpen ,
        }"
        class="col-md-12 col-sm-12 pt-2"
      >
        <div class="row">
          <div class="col-lg-12 col-md-12 col-sm-12 mx-auto">
            <div class="container bg-white rounded">
              <div class="mt-5 pt-2 pb-2 d-flex align-items-center">
                <img src="/static/icon/arrow_back.svg" alt="" class="pt-2 mt-3 mb-1" />
                <NuxtLink style="font-weight: 600; font-family: Sans-serif;font-size: 14px" class="link pt-2 pl-1 mt-3 mb-1" :to="`/events`">
                  Back to Events
                </NuxtLink>
                <!-- <a class="link pt-2 pl-1" href="">Back to Events</a> -->
              </div>
              <v-card class="mx-auto">
                <v-img
                  class="rounded"
                  :src="Image_url+events?.data?.event_cover_image"
                  height="200px"
                  cover
                ></v-img>
             
                <div class="flex-grow-1 ms-3 mt-2 pt-2">
                  <div class="d-flex">
                    <div class="flex-grow-1">
                      <h5 class="card-title event_title" style="font-weight: bold; font-family: Sans-serif;font-size: 2rem" >
                        <!-- event name -->
                        <!-- Mock Parliment Debate -->
                        {{
                          events && events.data && events.data.event_name
                            ? events.data.event_name
                            : "Loading..."
                        }}

                        <!-- {{ events?.data?.event_name || "Loading..." }} -->
                      </h5>
                    </div>
                    <div class="">
                      <div class="dropdown-center ms-auto">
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
                            <a class="dropdown-item" @click="event_handle_details">View Details</a>
                          </li>
                          <li><a class="dropdown-item" @click="handel_edit_event">Edit</a></li>
                          <li><a class="dropdown-item" href="#">Delete</a></li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div class="d-flex flex-wrap">
                    <p class="card-text px-2 icon-text">
                      <!-- event venue -->
                      <small style="font-weight: 400; font-family: Sans-serif;font-size: 1rem;color: #6E7CA8"  class="text-body-secondary"
                        ><img src="/static/icon/distance.svg" alt="" />{{ events?.data?.event_venue ? events?.data.event_venue:'not added'}} </small
                      >
                    </p>
                    <p class="card-text px-2 icon-text  ">
                      <small style="font-weight: 400; font-family: Sans-serif;font-size: 1rem;color: #6E7CA8"  class="text-body-secondary"
                        ><img src="/static/icon/account_circle.svg" alt="" /> {{ members }} 
                        Joined</small
                      >
                    </p>
                    <p class="card-text  px-2 icon-text">
                      <small style="font-weight: 400; font-family: Sans-serif;font-size: 1rem;color: #6E7CA8"  class="text-body-secondary"
                        ><img src="/static/icon/theater_comedy.svg" alt="" />
                        Debate</small
                      >
                    </p>
                    <p class="card-text px-2 icon-text">
                      <small style="font-weight: 400; font-family: Sans-serif;font-size: 1rem;color: #6E7CA8"  class="text-body-secondary"
                        ><img src="/static/icon/calendar_month.svg" alt="" /> {{generate_days(events?.data)}}
                        Days</small
                      >
                    </p>
                    <p class="card-text px-2 icon-text">
                      <small style="font-weight: 400; font-family: Sans-serif;font-size: 1rem"  class="text-body-secondary"
                        ><img src="/static/icon/clinical_notes.svg" alt="" /> 13
                        yrs+</small
                      >
                    </p>
                  </div>
                </div>
              </v-card>

              <v-card>
                <v-tabs
                  v-model="tab"
                  color="deep-purple-accent-4"
                  align-tabs="start"
                >
                  <v-tab class="tabs_title" :value="1"><p style="font-weight: bold;font-size: 1.2rem;">Event Details</p></v-tab>
                  <v-tab class="tabs_title" :value="2"><p style="font-weight: bold;font-size: 1.2rem;">Parties</p></v-tab>
                  <v-tab class="tabs_title" :value="3"><p style="font-weight: bold;font-size: 1.2rem;">Alliance</p></v-tab>
                  <v-tab class="tabs_title" :value="4"><p style="font-weight: bold;font-size: 1.2rem;">Committee</p></v-tab>
                </v-tabs>
              </v-card>
            </div>
            <div class="">
              <div v-if="events && events.data">
            
                <template v-if="tab === 1">
                  <EventDetails :eventDetails="events.data"
                    @openAddDialog="addPartyDialog"
                    @openViewDilog="openViewDilog"
                    @openEditDilog="edit_Dialog"
                  />
                </template>
                <template v-else-if="tab === 2">
                  <Parties
                    :partyDetails="eventParty.data"
                    @openAddDialog="addPartyDialog"
                    @openViewDilog="openViewDilog"
                    @openEditDilog="edit_Dialog"
                  />
                </template>
                <template v-else-if="tab === 3">
                  <Alliance :eventDetails="events?.data" 
                    @openAddDialog="addPartyDialog"
                    @openViewDilog="openViewDilog"
                    @openEditDilog="edit_Dialog"
                  />
                </template>
                <template v-else-if="tab === 4">
                  <Committee />
                </template>
              </div>
            </div>
          </div>
        </div>
      </div>
    

      <div
        v-if="isDialogOpen || isViewDialog"
        class="col-lg-6 col-md-12 col-sm-12 mt-4"
      >
      
        <div class="row">
          <div class="col-lg-12 col-md-12 col-sm-12 mx-auto" >
            <!-- party if else block -->
  <!-- ------------------------------------------------------------------for the party -->

            <template v-if="isDialogOpen && tab === 2">
            
              <template v-if="isDialogOpen == 'edit'"">
                <EventsEditParty  
                  :details="details" 
                  :eventDetails="events.data"
                  @closeDialog="closeDialog"
                  @openUserSelectionDialog="openUserSelectionDialog" />
              </template>
              <template v-if="isDialogOpen == 'view'"">
                <EventsViewParty :data="details"  @closeviewDilog="closeviewDilog" />
              </template>
              <template v-if="isDialogOpen == 'add'">
                <EventsAddParty
                  :eventDetails="events.data"
                  @closeDialog="closeDialog"
                  @openUserSelectionDialog="openUserSelectionDialog"
                />
              </template>
            </template>
  <!-- ------------------------------------------------------------------for the alliance -->
            <template v-if="isDialogOpen && tab === 3">
             
              <template v-if="isDialogOpen == 'edit'">
                <EventsEditAliance :eventsData="events?.data"  :eventParty="eventParty?.data"  @backToAlliance="closeAllianceDialog" />
              </template>
              <template v-if="isDialogOpen == 'view'">
                <EventsViewAlliance @closeviewDilog="closeviewDilog"/>
              </template>
              <template v-if="isDialogOpen == 'add'"">
                <EventsAddAlliance :eventsData="events?.data"  :eventParty="eventParty?.data"  @backToAlliance="closeAllianceDialog"/>
              </template>
            </template>

  <!-- ------------------------------------------------------------------for the event -->

            <template v-if="isDialogOpen && tab === 1">
              <template v-if="isDialogOpen == 'edit'"">
                <EventsEditEvent :eventsData="events?.data"  :eventParty="eventParty?.data"  @backToAlliance="closeAllianceDialog"/>
              </template>
              <template v-if="isDialogOpen == 'view'"">
                <EventsViewEvent @closeviewDilog="closeviewDilog"/>
              </template>
            </template>
          </div>
          
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import EventDetails from "~/components/events/EventDetails.vue";
import Alliance from "~/components/events/Alliance.vue";
import Parties from "~/components/events/Parties.vue";
import Committee from "~/components/events/Committee.vue";
import { getOneEvent, getPartyByEventId ,Image_url} from "~/apiConfig/apiConfig";
const {$Toaster} = useNuxtApp()
const isDialogOpen = ref(false);
const isUserDialogOpen = ref(false);
const isViewDialog = ref(false);
const details = ref(null)


const members = ref(0)
const tab = ref(null);
const events = ref(null);
const eventParty = ref(null);
const { id } = useRoute().params;

//--------------sidebar actions------------------------
const addPartyDialog = () => {
  isDialogOpen.value = 'add';
  
};
const openViewDilog = (data) => {
  details.value = data
  console.log('view is trying to open',data)
  isDialogOpen.value = 'view';

};
const edit_Dialog =(data)=> {
  details.value =data
  console.log(data,'this is the data')
  isDialogOpen.value = 'edit';

 
}

const event_handle_details =()=>{
  isDialogOpen.value = 'view';
}



// const handel_edit_event = ()=>{
//   isDialogOpen.value = 'edit';
// }

// const openUserSelectionDialog = () => {
//   isUserDialogOpen.value = true;
//   console.log("this func from parent ");
// };

const closeviewDilog = () => {
  isViewDialog.value = null;
  isDialogOpen.value = false;
};
// const backToAddParty = () => {
//   isUserDialogOpen.value = false;
// };


const addAllianceDialog = () => {
  isDialogOpen.value = true;
};
const closeDialog = () => {
  isDialogOpen.value = false;
};
const closeAllianceDialog = () => {
  isDialogOpen.value = false;
};
const fetchInitialData = async () => {
  try {
    const res = await getOneEvent(id);
    console.log(res.data)
    events.value = res.data;
    members.value = res.data.members
    const partResponse = await getPartyByEventId(id);
    eventParty.value = partResponse.data;
  } catch (error) {
    console.error("Error fetching initial data:", error);
  }
};

const generate_days = (data)=>{
  console.log(data,'this is the day gap')
  if(data){
      const start = new Date(data.event_start_date);
      const end = new Date(data.event_end_date);
      const diffInMs = end - start;
      const diffInDays = diffInMs / (1000 * 60 * 60 * 24);
      return diffInDays.toFixed(0)
  }
}
onMounted(() => {
  fetchInitialData();
});
definePageMeta({
  layout: "main",
});
</script>

<style scoped>
*{
 font-family: sans-serif
}
.v-card {
  border-radius: 0%;
}
.v-card--variant-elevated {
  box-shadow: none !important;
}
.menu {
  border: 0cap !important;
  background: none !important;
}
.link {
  text-decoration: none;
  color: #1850c5;
  font-size: 12px;
  font-family: Inter;
  font-weight: 500;
  line-height: 14px;
  word-wrap: break-word;
}
.event_title {
  color: #2f3e6d;
  font-size: 24px;
  font-family: Inter;
  font-weight: 600;
  line-height: 32px;
  word-wrap: break-word;
}
/* .icon-text{
  color: #6E7CA8;
font-size: 0.75rem;
font-family: Inter;
font-weight: 500;
line-height: 14px;
word-wrap: break-word
} */
.tabs_title {
  color: #1850c5;
  font-size: 14px;
  font-family: Inter;
  font-weight: 600;
  line-height: 16px;
  word-wrap: break-word;
  text-transform: none;
}
</style>
