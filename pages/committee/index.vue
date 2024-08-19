<script setup>
definePageMeta({
  layout: "main",
});
const isDialogOpen = ref(false);

const openDialog = () => {
  isDialogOpen.value = true;
};
</script>

<template>
  <div class="d-flex justify-content-between my-2">
    <div class="group mx-2">
      <svg class="icon" aria-hidden="true" viewBox="0 0 24 24">
        <g>
          <path
            d="M21.53 20.47l-3.66-3.66C19.195 15.24 20 13.214 20 11c0-4.97-4.03-9-9-9s-9 4.03-9 9 4.03 9 9 9c2.215 0 4.24-.804 5.808-2.13l3.66 3.66c.147.146.34.22.53.22s.385-.073.53-.22c.295-.293.295-.767.002-1.06zM3.5 11c0-4.135 3.365-7.5 7.5-7.5s7.5 3.365 7.5 7.5-3.365 7.5-7.5 7.5-7.5-3.365-7.5-7.5z"
          ></path>
        </g>
      </svg>
      <input placeholder="Search" type="search" class="input" />
    </div>
    <div>
      <button
        class="btn btn-primary rounded-4 ml-2 px-4 py-3 add-button shadow shadow-primary"
        @click="openDialog"
        style="background-color: #0e3ca8; box-shadow: #0e3ca8"
      >
        <img class="plus-icon" src="/static/icon/add_circle.svg" alt="" />
        New Committee
      </button>
    </div>
  </div>
  <div class="my-3">
    <div
      class="w-100 bg-white border p-4 rounded-3 d-flex justify-content-between"
    >
      <div class="d-flex">
        <div>
          <label class="container">
            <input checked="checked" type="checkbox" />
            <div class="checkmark"></div>
          </label>
        </div>
        <div>
          <h5>Committee on Arts and Creative Expression</h5>
        </div>
      </div>

      <div>
        <div class="">
            <div class="my-1 rounded-5"  style="height: 3px;width: 3px; background-color: black;"></div>
            <div class="my-1 rounded-5 " style="height: 3px;width: 3px; background-color: black;"></div>
            <div class="my-1 rounded-5" style="height: 3px;width: 3px; background-color: black;"></div>
        </div>
          
      </div>
    </div>
  </div>
</template>

<style scoped>
.group {
  display: flex;
  line-height: 28px;
  align-items: center;
  position: relative;
  max-width: 290px;
}

.input {
  width: 100%;
  height: 40px;
  line-height: 28px;
  font-weight: 500;
  color: rgb(67, 67, 147);
  padding-left: 2.5rem;
  border: 1px solid rgb(204, 204, 223);
  border-radius: 8px;
  outline: none;
  background-color: #e1e4ea;
  color: #0d0c22;
  transition: 0.3s ease;
}

.input::placeholder {
  color: #7878aa;
}

.input:focus,
input:hover {
  outline: none;
  border-color: rgba(81, 76, 234, 0.4);
  background-color: #fff;
  box-shadow: 0 0 0 4px rgb(234 76 137 / 10%);
}

.icon {
  position: absolute;
  left: 1rem;
  top: 14px;
  fill: #6a6a9a;
  width: 1rem;
  height: 1rem;
}
/* Hide the default checkbox */
.container input {
  display: none;
}

.container {
  display: block;
  position: relative;
  cursor: pointer;
  font-size: 20px;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
}

/* Create a custom checkbox */
.checkmark {
  position: relative;
  top: 0;
  left: 0;
  height: 1.3em;
  width: 1.3em;
  background-color: #2196f300;
  border-radius: 0.25em;
  transition: all 0.25s;
}

/* When the checkbox is checked, add a blue background */
.container input:checked ~ .checkmark {
  background-color: #2196f3;
}

/* Create the checkmark/indicator (hidden when not checked) */
.checkmark:after {
  content: "";
  position: absolute;
  transform: rotate(0deg);
  border: 0.1em solid black;
  left: 0;
  top: 0;
  width: 1.05em;
  height: 1.05em;
  border-radius: 0.25em;
  transition: all 0.25s, border-width 0.1s;
}

/* Show the checkmark when checked */
.container input:checked ~ .checkmark:after {
  left: 0.45em;
  top: 0.25em;
  width: 0.25em;
  height: 0.5em;
  border-color: #fff0 white white #fff0;
  border-width: 0 0.15em 0.15em 0;
  border-radius: 0em;
  transform: rotate(45deg);
}
</style>
