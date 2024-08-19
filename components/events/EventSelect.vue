<template>
  <div class="w-100 flex flex-wrap">
    <div class="dropdown w-100 flex flex-wrap">
      <div
        class="dropdown w-100 d-flex justify-content-between border pr-3 rounded-3"
        :class="{'border-blue': isDropdownOpen, 'border-default': !isDropdownOpen}"
        @click="toggleDropdown"
      >
        <button class="div-toggle w-90 flex flex-wrap border-0">
          <span v-if="visibleBadges.length === 0">Select options</span>
          <template v-else>
            <div class="badges-container">
              <span
                v-for="(value, index) in visibleBadges"
                :key="value"
                class="badge rounded-2"
              >
                {{ getOptionText(value) }}
              </span>
              <span
                v-if="remainingBadgeCount > 0"
                class="badge-count px-2 rounded-2"
              >
                +{{ remainingBadgeCount }}
              </span>
            </div>
          </template>
        </button>
        <span class="w-10">
          <svg
            v-if="isDropdownOpen"
            class="w-6 h-6 text-gray-800 dark:text-white"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width="10"
            height="10"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="m19 9-7 7-7-7"
            />
          </svg>
          <svg
            v-else
            class="w-6 h-6 text-gray-800 dark:text-white"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width="10"
            height="10"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="m5 15 7-7 7 7"
            />
          </svg>
        </span>
      </div>

      <div
        v-if="isDropdownOpen"
        class="dropdown-content w-100 p-3"
        style="background-color: rgb(255 255 255)"
      >
        <div class="b-3 mb-1" style="background-color: #f8f9fb">
          <div class="border px-2 d-flex rounded-3">
            <svg
              class="text-gray-800 dark:text-white pt-2"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="40"
              height="40"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                stroke-linecap="round"
                stroke-width="2"
                d="m21 21-3.5-3.5M10 7v6m-3-3h6m4 0a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
              />
            </svg>

            <input type="text" class="border-0 m-0" placeholder="Search" />
          </div>
        </div>
        <div class="p-3">
          <div
            v-for="(option, i) in options"
            :key="i"
            class="dropdown-item d-flex mt-5"
          >
            <input
              type="checkbox"
              class="mr-3 bg-primary"
              style="width: 21px;"
              :id="option.school_id"
              :value="option.school_id"
              v-model="selectedValues"
            />
            <label class="pt-0 text-primary fw-bolder" :for="option.school_id">{{ option.school_name }}</label>
          </div>
        </div>

        <button class="border-0 text-primary">
          <svg
            class="w-6 h-6 text-gray-800 dark:text-white"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width="15"
            height="15"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              fill-rule="evenodd"
              d="M11.403 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6.403a3.01 3.01 0 0 1-1.743-1.612l-3.025 3.025A3 3 0 1 1 9.99 9.768l3.025-3.025A3.01 3.01 0 0 1 11.403 5Z"
              clip-rule="evenodd"
            />
            <path
              fill-rule="evenodd"
              d="M13.232 4a1 1 0 0 1 1-1H20a1 1 0 0 1 1 1v5.768a1 1 0 1 1-2 0V6.414l-6.182 6.182a1 1 0 0 1-1.414-1.414L17.586 5h-3.354a1 1 0 0 1-1-1Z"
              clip-rule="evenodd"
            />
          </svg>
          view more
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { getAllSchools } from "~/apiConfig/apiConfig";
const emit = defineEmits()
const options = ref([]);

const fetchAllSchools = async () => {
  const res = await getAllSchools();
  if (res.statusCode === 200) {
    options.value = res.data;
  }
};

onMounted(() => {
  fetchAllSchools();
});

const selectedValues = ref([]);
const isDropdownOpen = ref(false);

const toggleDropdown = () => {
  isDropdownOpen.value = !isDropdownOpen.value;
};

const getOptionText = (value) => {
  const option = options.value.find((opt) => opt.school_id === value);
  return option ? option.school_name : value;
};

const visibleBadges = computed(() => selectedValues.value.slice(0, 2));
const remainingBadgeCount = computed(() => selectedValues.value.length - visibleBadges.value.length);

watch(selectedValues, (newVal) => {
  emit('selected_school', newVal);
});
</script>

<style scoped>
.dropdown {
  position: relative;
  display: inline-block;
  width: 100%;
}

.div-toggle {
  background-color: #ffffff;
  color: #000;
  cursor: pointer;
  width: 100%;
  text-align: left;
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
}

.dropdown-content {
  display: block;
  position: absolute;
  background-color: #f9f9f9;
  box-shadow: 0px 8px 16px 0px rgba(0, 0, 0, 0.2);
  z-index: 1;
  width: 100%;
}

.dropdown-item {
  cursor: pointer;
}

.badges-container {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  width: 100%;
}

.badge {
  border: solid 1px rgb(52, 52, 52);
  background-color: #ffffff;
  color: rgb(46, 46, 46);
  display: flex;
  align-items: center;
}

.badge-count {
  background-color: #ccc;
  color: #000;
  display: flex;
  align-items: center;
}
</style>
