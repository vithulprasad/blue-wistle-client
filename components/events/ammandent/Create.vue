<script setup>
import { Event } from "~/store/event";
import { find_all_Ammanded_bill } from "~/apiConfig/apiConfig";
const { $toast } = useNuxtApp();

const data = ref(null)
const store = Event();
const demo = ref(false)
const title = ref("THE RIGHTS OF LGBTQ+ COMMUNITY (JOB REFORMS) BILL, 2019");
const description = ref(
  "to provide for upliftment of the LGBTQ+ Community by formulating various policies for ensuring employment opportunities by the State and for matters connected therewith and incidental thereto."
);




const find_all = async () => {
  const res = await find_all_Ammanded_bill(store.event_id);
  if (res.data.statusCode == 200) {
    store.set_bill_data(res.data.data.chapters)
    data.value = res.data.data.chapters
  } else {
    $toast.error(res.data.message);
  }
};


const handle_back = () => {
  navigateTo("/events/ammandment");
};

const handle_change = ()=>{
    demo.value = !demo.value
}

onMounted(() => {find_all()});
</script>

<template>
  <div class="d-flex justify-content-between">
    <span class="p-2"> Propose Amendment</span>
    <div class="d-flex">
      <button
        style="height: 34px; background-color: #0e3ca8"
        class="d-flex align-content-center rounded-2 px-2 pt-1 text-light mx-3"
        @click="handle_back"
      >
        Discard & Close
      </button>

      <button
        style="height: 34px; background-color: #0e3ca8"
        class="d-flex align-content-center rounded-2 px-2 pt-1 text-light mx-3"
      >
        Propose Amedment
      </button>
    </div>
  </div>
  <div class="w-100">
    <div>
      <input
        @change="handle_add_text('text_title', title)"
        placeholder="Text"
        type="text"
        class="fs-3 w-100 input_heading"
        v-model="title"
      />
      <textarea
        @change="handle_add_text('text_description', description)"
        placeholder="'what’s the bill about'"
        v-model="description"
        name=""
        class="w-100"
        id=""
        cols="30"
        rows="1"
      ></textarea>
    </div>

    <div
      class="d-flex w-100 justify-content-between border-top border-bottom my-2 py-2 px-3"
    >
      <div class="h-0 p-2">
        <button class="mx-2" @click="handle_add_chapter('add')">
          <IconsAdd />
          <span class="px-2">Add Chapter</span>
        </button>
        <button class="mx-2" @click="handle_add_comment('bill')">
          <IconsMessage />
          <span class="px-2">Comment</span>
        </button>
      </div>

      <div class="d-flex">
        <button class="d-flex py-2 mx-3">
          <div>
            <IconsCloseEye />
          </div>
          <span class="name_preview text-gray text-center"> Preview Bill </span>
        </button>
        <button @click="handle_change" class="d-flex py-2 mx-3">
          <div>
            <IconsCloseEye />
          </div>
          <span class="name_preview text-gray text-center">
            Show original
          </span>
        </button>
      </div>
    </div>
  </div>
  <div class="d-flex ">
     <div style="width: 400px;">
        <EventsAmmandentSideTree :value="data"/>
     </div>
     <div class="d-flex w-100">
        <div class="w-100  my-2">
           <EventsAmmandentMainTree/>
        </div>
        <div class="w-100  my-2" v-if="demo">
            <EventsAmmandentDemoTree/>
        </div>
     </div>
  
  </div>
</template>

<style scoped></style>
