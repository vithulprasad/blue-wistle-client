<script setup>
const { name, color } = defineProps(["name", "color", "disabled", "size"]);
const emit = defineEmits(["click"]);
const handle_button_click = () => {
  emit("click");
};
</script>

<template>
  <button class="border-0":class="color" @click="handle_button_click" :style="size=='small'?'width:120px;font-size:small ;padding:4px;':null">
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6.39961 10.2001H7.59961V7.6001H10.1996V6.4001H7.59961V3.8001H6.39961V6.4001H3.79961V7.6001H6.39961V10.2001ZM7.00421 13.4001C6.12337 13.4001 5.29405 13.2334 4.51628 12.9001C3.7385 12.5668 3.05794 12.1084 2.47461 11.5251C1.89128 10.9418 1.43294 10.2614 1.09961 9.48413C0.766276 8.70681 0.599609 7.87625 0.599609 6.99246C0.599609 6.10866 0.766276 5.28065 1.09961 4.50843C1.43294 3.73621 1.89128 3.05843 2.47461 2.4751C3.05794 1.89176 3.73827 1.43343 4.51558 1.1001C5.2929 0.766764 6.12345 0.600098 7.00724 0.600098C7.89104 0.600098 8.71905 0.766764 9.49128 1.1001C10.2635 1.43343 10.9413 1.89176 11.5246 2.4751C12.1079 3.05843 12.5663 3.73745 12.8996 4.51216C13.2329 5.28689 13.3996 6.11466 13.3996 6.9955C13.3996 7.87634 13.2329 8.70565 12.8996 9.48343C12.5663 10.2612 12.1079 10.9418 11.5246 11.5251C10.9413 12.1084 10.2623 12.5668 9.48754 12.9001C8.71282 13.2334 7.88504 13.4001 7.00421 13.4001Z"
        fill="white"
      />
    </svg>

    {{ name }}
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <mask
        id="mask0_343_40700"
        style="mask-type: alpha"
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="16"
        height="16"
      >
        <rect width="16" height="16" fill="#D9D9D9" />
      </mask>
      <g mask="url(#mask0_343_40700)">
        <path
          d="M4.79935 14.4001L3.66602 13.2668L8.93268 8.0001L3.66602 2.73343L4.79935 1.6001L11.1993 8.0001L4.79935 14.4001Z"
          fill="white"
        />
      </g>
    </svg>
  </button>
</template>

<style scoped>
.dark {
  background: #0e3ca8;
  border-radius: 5px;
  color: white;
  padding: 7px;
  font-weight: lighter;
  box-shadow: #6980b5 0px 0px 13px;
}
.medium {
  background: #2766da;
  border-radius: 5px;
  color: white;
  padding: 7px;
  font-weight: lighter;

}
.light {
  background: #608bdb;
  border-radius: 5px;
  color: white;
  padding:7px;
  font-weight: lighter;

}
</style>
