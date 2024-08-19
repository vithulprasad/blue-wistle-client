<template>
    <div class="w-100 flex flex-wrap">
      <div class="dropdown w-100 flex flex-wrap">
        <div
          class="dropdown w-100 d-flex justify-content-between border pr-3 rounded-3"
          :class="{ 'border-blue': isDropdownOpen, 'border-default': !isDropdownOpen }"
          @click="toggleDropdown"
        >
          <button class="div-toggle w-90 flex flex-wrap border-0 rounded-3">
            <span v-if="visibleBadges.length === 0" style="color: #C8CEE2;">
              {{ name }}
            </span>
            <template v-else>
              <div class="badges-container">
                <span
                  v-for="(value, index) in visibleBadges"
                  :key="value"
                  class="badge rounded-2"
                >
                  {{ getOptionName(value) }}
                </span>
                <span v-if="remainingBadgeCount > 0" class="badge-count px-2 rounded-2">
                  +{{ remainingBadgeCount }}
                </span>
              </div>
            </template>
          </button>
          <span class="w-10 py-2">
            <svg
              v-if="isDropdownOpen"
              class="w-15 h-15 text-gray-800 dark:text-white "
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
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
              class="w-15 h-15 text-gray-800 dark:text-white"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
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
              v-for="(option, i) in options ?? []"
              :key="option.id"
              class="dropdown-item d-flex mt-5"
            >
              <input
                type="checkbox"
                class="mr-3 bg-primary"
                style="width: 21px;"
                :id="option.id"
                :value="option.id"
                v-model="selectedValues"
              />
              <label class="pt-0 text-primary fw-bolder" :for="option.id">
                {{ option.value }}
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  
  <script setup>
  import { ref, computed, watch } from "vue";
  
  const emit = defineEmits();
  
  const { options, name } = defineProps(['options', 'name']);
  
  const selectedValues = ref([]);
  const isDropdownOpen = ref(false);
  
  const toggleDropdown = () => {
    isDropdownOpen.value = !isDropdownOpen.value;
  };
  
  const getOptionName = (id) => {
    const option = options.find((opt) => opt.id === id);
    return option ? option.value : id;
  };
  
  const visibleBadges = computed(() => selectedValues.value.slice(0, 2));
  const remainingBadgeCount = computed(() => selectedValues.value.length - visibleBadges.value.length);
  
  watch(selectedValues, (newVal) => {
    emit('selected_filed', newVal);
  });
  </script>
  

  
  <style scoped>
  .dropdown {
    position: relative;
    display: inline-block;
    width: 100%;
  }
  
  .div-toggle {
    background-color: #F8F9FB;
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
  .dropdown{
    background: #F8F9FB;
  }
  </style>
  