<script setup >
definePageMeta({
  layout: "main",
});
import { Event } from "~/store/event";
  const store = Event(); 
</script>

<template>
 <div class="w-100" style="background-color: #F8F9FB;" >
      <div >
        <EventsAmmandentHeader v-if="store.ammendment_action == false" @set_feedback="handle_data"/>
    
        <div class="my-3" style="background-color: #F8F9FB;">
            <EventsAmmandentBody @set_feedback="handle_data"/>
        </div>
     
      </div>
    </div>
</template>


<style scoped>
* {
  color: #2f3e6d;
  background-color: rgba(255, 255, 255, 1);
}
</style>