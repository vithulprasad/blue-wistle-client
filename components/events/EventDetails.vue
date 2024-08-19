<template>
  <div class="">
    <div class="row">
      <div class="col-lg-12 col-md-12 col-sm-12 mx-auto">
        <div class="card mt-4">
          <div class="card-body">
            <h5 class="card-title event_title" style="font-weight: 600; font-family: Sans-serif;font-size: 1.2rem;color: #3C4C7C" >About This event</h5>
            <p class="card-text event_description" style="font-weight: 400; font-family: Sans-serif;font-size: 1rem;color: #6E7CA8" >
              With supporting text below as a natural lead-in to additional
              content. {{ eventDetails.event_name }}
            </p>
          </div>
        </div>
        <div class="card mt-4">
          <div class="card-body">
            <h5 class="card-title date_venue"  style="font-weight: 600; font-family: Sans-serif;font-size: 1.2rem;color: #3C4C7C"  >Date and Venue</h5>

            <div class="d-flex justify-content-between">
              <div class="d-flex align-items-center">
                <img src="/static/icon/Frame.svg" alt="..." />
                <p class="pl-3 pt-4 date_time" style="font-weight: 600; font-family: Sans-serif;font-size: 1rem;color: #6E7CA8" >
                 {{formatDate(eventDetails.event_start_date)}}{{ calculateTime(eventDetails.event_start_time) }} <br />
                  <small class="text-body-secondary time_tag">
                    Even Starts</small
                  >
                </p>
              </div>
              <div class="d-flex align-items-center">
                <img src="/static/icon/hourglass_bottom.svg" alt="..." />
                <p class="pl-3 pt-4 date_time" style="font-weight: 600; font-family: Sans-serif;font-size: 1rem;color: #6E7CA8" >
                  {{formatDate(eventDetails.event_end_date)}}{{ calculateTime(eventDetails.event_end_time) }} <br />
                  <small class="text-body-secondary time_tag" style="font-weight: 600; font-family: Sans-serif;font-size: .8rem;color: #6E7CA8"> Even ends</small>
                </p>
              </div>
            </div>
            <div class="d-flex justify-content-between">
              <div class="d-flex align-items-center">
                <img src="/static/icon/orient.svg" alt="..." />
                <p class="pl-3 pt-4 date_time" style="font-weight: 600; font-family: Sans-serif;font-size: 1rem;color: #6E7CA8" >
                  {{formatDateAndTime(eventDetails.event_orientation_date)}}<br />
                  <small class="text-body-secondary time_tag" style="font-weight: 600; font-family: Sans-serif;font-size: .8rem;color: #6E7CA8"  >
                    Orientation Date</small
                  >
                </p>
              </div>

              <div class="d-flex align-items-center" style="min-width: 205px;">
                <img src="/static/icon/orient_venue.svg" alt="..." />
                <p class="pl-3 pt-4 date_time" style="font-weight: 600; font-family: Sans-serif;font-size: 1rem;color: #6E7CA8" >
                 {{ eventDetails.event_venue }}<br />
                  <small class="text-body-secondary time_tag" style="font-weight: 600; font-family: Sans-serif;font-size: .8rem;color: #6E7CA8">
                    Orientation Venue</small
                  >
                </p>
              </div>
            </div>
          </div>
        </div>
        <div class="card mt-4">
          <div class="card-body">
            <h5 class="card-title co-ordinators" style="font-weight: 600; font-family: Sans-serif;font-size: 1.2rem;color: #3C4C7C"  >Coordinators</h5>
            <div class="d-flex my-2">
              <!-- <v-chip pill  link>
                <v-avatar start>
                  <v-img
                    src="https://cdn.vuetifyjs.com/images/john.png"
                  ></v-img>
                </v-avatar>

                John Leider
                <v-chip class="ml-2" color="primary" size="x-small">
                  speaker</v-chip
                >
              </v-chip> -->
              <div class="d-flex border rounded-2 p-1 mx-2" v-for="data in mentors" style="background-color: #F8F9FB;">
                  <img class="rounded-5" style="width: 20px;height: 20px;" src="https://cdn.vuetifyjs.com/images/john.png" alt="">
                  <p class="m-0 px-2" style="height: 5px;">{{ data?.mentor_name }}</p>
                  <span class="border border-primary px-1 rounded-2" style="color:#1850C5;border: solid 2px #1850C5;background-color: #E7F2FE;">mentor</span>
              </div>
            </div>
          </div>
        </div>
        <div class="card mt-4">
          <div class="card-body">
            <h5 class="card-title ministries"  style="font-weight: 600; font-family: Sans-serif;font-size: 1.2rem;color: #3C4C7C">Ministries</h5>
            <div class="d-flex">
            
              <div class="border rounded-3 px-2 mx-2"  v-for="data in ministery" style="background-color: #E3E6F0;">
                 {{ data?.ministry_name }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const {eventDetails} = defineProps(["eventDetails"]);
import {get_all_event_ministery_by_id,get_all_mentors_by_id} from '../../apiConfig/apiConfig'
const ministery = ref([])
const mentors = ref([])

function formatDate(inputDate) {
  const date = new Date(inputDate);
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const ampm = date.getHours() >= 12 ? 'PM' : 'AM';
  const day = String(date.getDate()).padStart(2, '0');
  const month = monthNames[date.getMonth()];
  const year = date.getFullYear();
  const hours = String(date.getHours() % 12 || 12).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${day} ${month}, ${year}`
}
function calculateTime(inputTime) {
    const [hours, minutes, seconds] = inputTime.split(':').map(Number);
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const formattedHours = hours % 12 || 12;
    return `${String(formattedHours).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${ampm}`;
}
function formatDateAndTime(inputDate) {
  // Parse the input date
  const date = new Date(inputDate);

  // Define arrays for month names and AM/PM
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const ampm = date.getHours() >= 12 ? 'PM' : 'AM';

  // Format components
  const day = String(date.getDate()).padStart(2, '0');
  const month = monthNames[date.getMonth()];
  const year = date.getFullYear();
  const hours = String(date.getHours() % 12 || 12).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');

  // Return formatted date string
  return `${day} ${month}, ${year}, ${hours}:${minutes} ${ampm}`;
}
const fetch_ministery = async()=>{
  const res = await get_all_event_ministery_by_id(eventDetails.event_id)
  if(res.statusCode == 200){
    ministery.value = res.data
  }
}
const fetch_mentors = async()=>{
  const res = await get_all_mentors_by_id(eventDetails.event_id)
  if(res.statusCode == 200){
    mentors.value = res.data
  }
}
watch(()=>eventDetails._id,()=>{
  fetch_ministery()
  fetch_mentors()
})
onMounted(()=>{
  fetch_ministery()
  fetch_mentors()
})
</script>

<style scoped>
.card {
  border-width: 0cap;
}
.date_time {
  font-size: 14px;
  line-height: 1rem;
  font-weight: 500;
  color: #3c4c7c;
}
.time_tag {
  font-size: 12px;
  font-weight: 600;
  line-height: 1rem;
  color: #6e7ca8;
}
.event_title {
  font-size: 14px;
  line-height: 1rem;
  font-weight: 600;
  font-family: Inter;

  color: #3c4c7c;
  word-wrap: break-word;
}
.event_description {
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
  color: #3c4c7c;
}
.date_venue {
  color: #3c4c7c;
  font-size: 14px;
  font-family: Inter;
  font-weight: 600;
  line-height: 16px;
  word-wrap: break-word;
}
.co-ordinators {
  color: #3c4c7c;
  font-size: 14px;
  font-family: Inter;
  font-weight: 600;
  line-height: 16px;
  word-wrap: break-word;
}
.ministries {
  color: #3c4c7c;
  font-size: 14px;
  font-family: Inter;
  font-weight: 600;
  line-height: 16px;
  word-wrap: break-word;
}
</style>
