<template>
  <!-- <div>
    this is view party
    <button @click="closeviewDilog">close</button>
    <div>

    </div>
  </div> -->
  <div class="container bg-white rounded shadow" style="max-height: 100%">
    <div class="p-3">
      <div class="d-flex justify-content-between align-items-center">
        <h4 style="color: #041a5e">Party details</h4>
        <button class="btn" @click="closeviewDilog">
          <img src="/static/icon/close_button.svg" alt="" />
        </button>
      </div>

      <div class="d-flex justify-content-between align-items-center">
        <img
          style="width: 40px; height: 40px"
          class="rounded-2"
          src="/static/icon/image_sv.svg"
          alt=""
        />
        <h5 style="color: #2f3e6d">
          {{ data ? data.parties.party_name : "" }}
        </h5>
        <button
          @click="handle_edit"
          class="p-2 rounded-2 d-flex"
          style="border: 1px solid #2f3e6d; color: #2f3e6d"
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            class="my-auto mx-2"
          >
            <path
              d="M0 12V9.16667L8.8 0.383333C8.93333 0.261111 9.08056 0.166667 9.24167 0.1C9.40278 0.0333333 9.57222 0 9.75 0C9.92778 0 10.1 0.0333333 10.2667 0.1C10.4333 0.166667 10.5778 0.266667 10.7 0.4L11.6167 1.33333C11.75 1.45556 11.8472 1.6 11.9083 1.76667C11.9694 1.93333 12 2.1 12 2.26667C12 2.44444 11.9694 2.61389 11.9083 2.775C11.8472 2.93611 11.75 3.08333 11.6167 3.21667L2.83333 12H0ZM9.73333 3.2L10.6667 2.26667L9.73333 1.33333L8.8 2.26667L9.73333 3.2Z"
              fill="#2F3E6D"
            />
          </svg>

          Edit
        </button>
        <button class="border-0 p-0">
          <img style="height: 20px" src="/static/icon/Delete_sv.svg" alt="" />
        </button>
      </div>
      <div>
        <p style="color: #6e7ca8; font-size: 12px">
          Forging Together, Advancing Forward
        </p>
      </div>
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
          <p style="height: 5px">{{ data.userCount }} Members</p>
        </div>
      </div>
      <div class="pb-3 my-2">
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
      <div>
        <span style="color: #6e7ca8">Leaders</span>
        <div class="d-flex justify-content-between my-2">
          <div class="d-flex">
            <img src="/static/icon/person.svg" alt="" />
            <p style="min-width: 200px" class="my-auto mx-2">
              Sheilah T. Sayasane
            </p>
          </div>
          <div
            class="border px-2 rounded-2"
            style="border: 1px solid #1850c5; background-color: #e7f2fe"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10 9.81894H2C1.73478 9.81894 1.48043 9.93383 1.29289 10.1383C1.10536 10.3429 1 10.6202 1 10.9095C1 11.1987 1.10536 11.4761 1.29289 11.6806C1.48043 11.8851 1.73478 12 2 12H10C10.2652 12 10.5196 11.8851 10.7071 11.6806C10.8946 11.4761 11 11.1987 11 10.9095C11 10.6202 10.8946 10.3429 10.7071 10.1383C10.5196 9.93383 10.2652 9.81894 10 9.81894ZM11 2.73049C10.7348 2.73049 10.4804 2.84538 10.2929 3.0499C10.1054 3.25441 10 3.53179 10 3.82102C10.0001 3.89594 10.0071 3.97066 10.021 4.04403L8.205 5.23326L6.6745 1.89514C6.82322 1.74677 6.92735 1.55284 6.97324 1.3388C7.01913 1.12476 7.00463 0.900589 6.93165 0.695688C6.85867 0.490786 6.73062 0.314719 6.56427 0.190574C6.39793 0.0664281 6.20107 0 5.9995 0C5.79793 0 5.60107 0.0664281 5.43473 0.190574C5.26839 0.314719 5.14033 0.490786 5.06735 0.695688C4.99437 0.900589 4.97987 1.12476 5.02576 1.3388C5.07165 1.55284 5.17578 1.74677 5.3245 1.89514L3.795 5.23326L1.979 4.04403C1.99287 3.97066 1.9999 3.89594 2 3.82102C2 3.60533 1.94135 3.39449 1.83147 3.21515C1.72159 3.03582 1.56541 2.89604 1.38268 2.8135C1.19996 2.73096 0.998891 2.70937 0.80491 2.75144C0.610929 2.79352 0.432746 2.89739 0.292894 3.0499C0.153041 3.20241 0.0578004 3.39673 0.0192152 3.60827C-0.0193701 3.81981 0.000433281 4.03908 0.0761209 4.23835C0.151809 4.43762 0.279981 4.60793 0.44443 4.72776C0.608879 4.84759 0.802219 4.91155 1 4.91155C1.0185 4.91155 1.0355 4.90664 1.0535 4.90555L1.44 8.72841H10.56L10.9465 4.90555C10.9645 4.90555 10.9815 4.91155 11 4.91155C11.2652 4.91155 11.5196 4.79666 11.7071 4.59214C11.8946 4.38763 12 4.11025 12 3.82102C12 3.53179 11.8946 3.25441 11.7071 3.0499C11.5196 2.84538 11.2652 2.73049 11 2.73049Z"
                fill="#1850C5"
              />
            </svg>
            <span class="mx-2" style="color: #1850c5">President</span>
          </div>
        </div>
        <div class="d-flex justify-content-between my-2">
          <div class="d-flex">
            <img src="/static/icon/person.svg" alt="" />
            <p style="min-width: 200px" class="my-auto mx-2">Roy X. Hinde</p>
          </div>
          <div
            class="border px-2 rounded-2"
            style="border: 1px solid #6820ff; background-color: #f5f0ff"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10 9.81894H2C1.73478 9.81894 1.48043 9.93383 1.29289 10.1383C1.10536 10.3429 1 10.6202 1 10.9095C1 11.1987 1.10536 11.4761 1.29289 11.6806C1.48043 11.8851 1.73478 12 2 12H10C10.2652 12 10.5196 11.8851 10.7071 11.6806C10.8946 11.4761 11 11.1987 11 10.9095C11 10.6202 10.8946 10.3429 10.7071 10.1383C10.5196 9.93383 10.2652 9.81894 10 9.81894ZM11 2.73049C10.7348 2.73049 10.4804 2.84538 10.2929 3.0499C10.1054 3.25441 10 3.53179 10 3.82102C10.0001 3.89594 10.0071 3.97066 10.021 4.04403L8.205 5.23326L6.6745 1.89514C6.82322 1.74677 6.92735 1.55284 6.97324 1.3388C7.01913 1.12476 7.00463 0.900589 6.93165 0.695688C6.85867 0.490786 6.73062 0.314719 6.56427 0.190574C6.39793 0.0664281 6.20107 0 5.9995 0C5.79793 0 5.60107 0.0664281 5.43473 0.190574C5.26839 0.314719 5.14033 0.490786 5.06735 0.695688C4.99437 0.900589 4.97987 1.12476 5.02576 1.3388C5.07165 1.55284 5.17578 1.74677 5.3245 1.89514L3.795 5.23326L1.979 4.04403C1.99287 3.97066 1.9999 3.89594 2 3.82102C2 3.60533 1.94135 3.39449 1.83147 3.21515C1.72159 3.03582 1.56541 2.89604 1.38268 2.8135C1.19996 2.73096 0.998891 2.70937 0.80491 2.75144C0.610929 2.79352 0.432746 2.89739 0.292894 3.0499C0.153041 3.20241 0.0578004 3.39673 0.0192152 3.60827C-0.0193701 3.81981 0.000433281 4.03908 0.0761209 4.23835C0.151809 4.43762 0.279981 4.60793 0.44443 4.72776C0.608879 4.84759 0.802219 4.91155 1 4.91155C1.0185 4.91155 1.0355 4.90664 1.0535 4.90555L1.44 8.72841H10.56L10.9465 4.90555C10.9645 4.90555 10.9815 4.91155 11 4.91155C11.2652 4.91155 11.5196 4.79666 11.7071 4.59214C11.8946 4.38763 12 4.11025 12 3.82102C12 3.53179 11.8946 3.25441 11.7071 3.0499C11.5196 2.84538 11.2652 2.73049 11 2.73049Z"
                fill="#1850C5"
              />
            </svg>
            <span class="mx-2" style="color: #6820ff">V.President</span>
          </div>
        </div>
      </div>
      <div>
        <span style="color: #6e7ca8">Members</span>
        <div class="d-flex justify-content-between my-2" v-for="user in members">
          <div class="d-flex">
            <img src="/static/icon/person.svg" alt="" />
            <p style="min-width: 200px" class="my-auto mx-2">{{user?.name}}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { get_users_form_single_party } from '~/apiConfig/apiConfig';
const { $Toaster } = useNuxtApp();
const { data } = defineProps(["data"]);
const emit = defineEmits(["closeviewDilog"]);
const members = ref([]);

const getUsersFromSingleParty = async () => {
  try {
    const res = await get_users_form_single_party(data.parties.id);
    if (res.statusCode === 200) {
      members.value = res.data;
    } else {
      $Toaster(res.message, "Error");
    }
  } catch (error) {
    $Toaster("Failed to fetch users", "Error");
  }
};

// Watch for changes in data.parties.id
watch(() => data.parties.id, () => {
  getUsersFromSingleParty();
});

onMounted(() => {
  getUsersFromSingleParty();
});

function closeviewDilog() {
  emit("closeviewDilog");
}
</script>


<style scoped>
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
