<template>
  <div class="w-100">
    <div v-if="if_value">
      <input @change="handle_add_text('text_title',title)"  placeholder="Text" type="text" class="fs-3 w-100  input_heading"  v-model="title" >
      <textarea @change="handle_add_text('text_description',description)" placeholder="'what’s the bill about'" v-model="description" name="" class="w-100" id="" cols="30" rows="1"></textarea>
    </div>

    <div class="d-flex w-100 justify-content-between border-top border-bottom  my-2 py-2 px-3">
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




      <button  class="d-flex py-2 mx-3" v-if="!store.single_bill_id">
        <div>
          <IconsCloseEye />
        </div>
        <span class=" name_preview text-gray text-center ">
          Preview Bill
        </span>
      </button>


      <button
       v-else
        type="button"
        data-bs-toggle="modal"
        data-bs-target="#large"
        class="py-2 d-flex mx-3"
       
      >
        <div class="d-flex">
          <IconsEye />
        </div>
        <span
          class="text-center name_preview text-dark"
          >Preview Bill</span
        >
      </button>
      <!-- Button trigger modal -->

      <!--large size Modal -->
      <UtilsPreview/>
    </div>
  </div>
</template>

<script setup>
import { Default } from "~/store/default";
import {single_bill} from '~/apiConfig/apiConfig'
const {$toast} = useNuxtApp()
const if_value = ref(true);
const store = Default();
const title = ref(null)
const description =ref()
const change_value = () => {
  if_value.value = !if_value.value;
  store.toggle_content_fun();
};

const fetch_bill_details =async()=>{
  const id = store.single_bill_id
   const res =  await single_bill(id)
   if(res.status == 200){
     title.value = res.data?.data?.title;
     description.value = res.data?.data?.description;
     store.text_title = res.data.data?.title
   }
}
watch(()=>store.single_bill_id,()=>{
  if(store.single_bill_id){
     fetch_bill_details()
   }
})
onMounted(()=>{
   if(store.single_bill_id){
    fetch_bill_details()
   }
})
const handle_add_chapter = (data) => {
  store.handle_state_bill(data);
};
const handle_add_comment = (data) => {
  if(store.single_bill_id==null){
     $toast.error('cannot sent comment when bill creation')
  }else{
    store.handle_comment_state(data,store.single_bill_id);
  }

};
const handle_preview = () => {
  if (store.handle_bill == "single_bill") {
  }
};
const handle_add_text = (field,data)=>{
     store.handle_text(field,data)
    //  store.set_auto_save_refresh()
}
</script>

<style scoped>
.name_preview {
  color: rgb(163, 163, 172);
  font-weight: 600;
  font-size: 14px;
}
* {
  color: rgba(47, 62, 109, 1)
}
.input_heading{
  font-weight: 600;
  font-size: 24px;
}
</style>
