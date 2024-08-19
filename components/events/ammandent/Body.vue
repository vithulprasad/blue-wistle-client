<script setup>
import { find_all_Ammanded_bill } from "~/apiConfig/apiConfig";
import { Event } from "~/store/event";
  const store = Event(); 
const { $toast } = useNuxtApp();
const list = ref([]);
const find_all = async () => {
  const res = await find_all_Ammanded_bill(store.event_id);

  if (res.data.statusCode == 200) {
    list.value = res.data.data.chapters;
  } else {
    $toast.error(res.data.message);
  }
};
onMounted(() => {find_all()});
</script>

<template>
  <div v-if="store.ammendment_action == false">
    <div v-if="list.length > 0" style="background-color: #f8f9fb">
        body
    </div>
    <div v-else style="background-color: #f8f9fb">
      <EventsAmmandentEmpty />
    </div>
  </div>

</template>

<style scoped>
</style>
