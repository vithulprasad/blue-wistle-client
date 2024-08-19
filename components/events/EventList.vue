<template>
  <div class="d-flex align-items-center mainCard rounded my-2 p-2">
    <div
      class="flex-shrink-0 mx-2 rounded-3 p-1"
      @click="handle_event_details(eventValues.event_id)"
    >
      <!-- <img src="..." alt="..." /> -->
      <!-- <svg
        class="bd-placeholder-img rounded-3"
        width="100"
        height="100"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Placeholder: Image"
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
      >
        <title>Placeholder</title>
        <rect width="100%" height="100%" fill="#e5e5e5"></rect>
      </svg> -->

      <img
        v-if="eventValues.event_cover_image"
        class="rounded-3"
        style="width: 90px; height: 90px"
        :src="Image_url + eventValues.event_cover_image"
        alt=""
      />
      <div v-else class="border rounded-3"   style="width: 90px; height: 90px;color: #2f3e6d;line-height: 1.5; ">
        <div class="text-center pt-2">
          <span>No</span>
        </div>
        <div class="text-center">
          <span>Image</span>
        </div>
        <div class="text-center">
          <span>Added</span>
        </div>
      </div>
    </div>
    <div
      class="flex-grow-1 my-1"
      @click="handle_event_details(eventValues.event_id)"
    >
      <div class="d-flex">
        <div class="flex-grow-1">
          <h5
            style="
              font-size: 1.3rem;

              font-weight: 500;
              color: #2f3e6d;
            "
            class="card-title mx-1"
          >
            <!-- Citizenship Education Seminar -->
            {{ eventValues?.event_name }}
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
      <div class="d-flex my-1">
        <p
          class="card-text icon-text"
          style="margin-bottom: 0px; font-size: 1rem"
        >
          <small style="font-size: 0.7rem" class="text-body-secondary"
            ><img src="/static/icon/account_circle.svg" alt="" />
            {{ members}} Joined</small
          >
        </p>
        <p
          class="card-text pl-2 ml-2 icon-text my-0"
          style="margin-bottom: 0px"
        >
          <small style="font-size: 0.7rem" class="text-body-secondary"
            ><img src="/static/icon/theater_comedy.svg" alt="" />
            {{ eventValues.event_type }}
          </small>
        </p>
        <p
          class="card-text pl-2 ml-2 icon-text my-0"
          style="margin-bottom: 0px"
        >
          <small style="font-size: 0.7rem" class="text-body-secondary"
            ><img src="/static/icon/calendar_month.svg" alt="" /> 2 Days</small
          >
        </p>
        <p
          class="card-text pl-2 ml-2 icon-text my-0"
          style="margin-bottom: 0px"
        >
          <small style="font-size: 0.7rem" class="text-body-secondary"
            ><img src="/static/icon/clinical_notes.svg" alt="" /> 13 yrs+</small
          >
        </p>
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
        <button class="p-0 border-0 mx-1">
          <img style="height: 20px" src="/static/icon/Edit_sv.svg" alt="" />
        </button>
        <button class="p-0 border-0 mx-1">
          <img style="height: 20px" src="/static/icon/Delete_sv.svg" alt="" />
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Image_url } from "../../apiConfig/apiConfig.js";
const props = defineProps(["eventValues"]);

const handle_event_details = (data) => {
  navigateTo("/events/listEvents/" + data);
};


</script>

<style scoped>
.mainCard {
  background-color: white;
}
.menu {
  border: 0cap !important;
  background: none !important;
}
</style>
