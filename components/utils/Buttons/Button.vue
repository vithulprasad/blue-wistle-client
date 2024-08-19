<script setup >
const { name, click } = defineProps(["name", "clicked"]);
const emit = defineEmits(["click"]);
const handle_button_click = () => {
  emit("click");
};
</script>

<template>
   <button :style="click==true ?'border:'" @click="handle_button_click">{{ name }}</button>
</template>

<style  scoped>

</style>