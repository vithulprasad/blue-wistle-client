<script setup>
import { Event } from "~/store/event";
  const store = Event(); 
import {
  create_clause,
  create_sub_clause,
  create_item,
  delete_sub_clause,
  delete_item,
  delete_clause,
  delete_chapter,
} from "~/apiConfig/apiConfig";
const { $toast } = useNuxtApp();
const chapter_name = ref("");
const item = ref("");
const sub_clause = ref("");
watch(
  () => store.single_chapter_id,
  () => {
    chapter_name.value = store.single_chapter_id.name;
  }
);
const handle_click = () => {
  console.log(store.single_chapter_id, "----------------");
};
const handle_add_comment = (data, id) => {
  if (store.single_bill_id == null) {
    $toast.error("cannot sent comment when bill creation");
  } else {
    store.handle_comment_state(data, id);
  }
};
watch(
  () => store.single_bill_id,
  () => {
    if (store.single_bill_id == null) {
      store.set_single_chapter_id([]);
    }
  }
);





</script>

<template>
    <div class="container mt-4">
      <div
        v-for="(clause, index) in store.bill_data"
        :key="index"
        class="border row mx-2 p-2 position-relative main_clause_div rounded-3 mb-4"
      >
        <div class="col-12 rounded-3 sub_clause p-3 "style="background-color:  #F8F9FB">
          <h5 class="border-bottom pb-2 mb-3">{{ clause.name }}</h5>
           <span class="border px-2 py-1 rounded-2 my-2">clause {{ index+1 }}</span>
           <ol type="1" class="ps-3 my-3"  style="background-color:  rgba(255, 255, 255, 1);;">
            <li class="py-2" v-for="(sub_clause, subIndex) in clause.children" :key="subIndex">
              
                {{ sub_clause.name }}
                <div class="action-buttons">
              
                </div>
        
              <ol type="I" class="ps-4">
                <li class="py-2" v-for="(item, itemIndex) in sub_clause.children" :key="itemIndex">
                
                   {{ item.name }}
                    <div class="action-buttons">
                  
                    </div>
            
                </li>
              </ol>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </template>

<style scoped>
.sub_clause {
  background-color: rgb(255, 255, 255);
}
/* .main_clause_div {
  background-color: rgba(248, 249, 251, 1);
} */

.border_add {
  width: 100px;
}
.small-icon {
  width: 200px; /* Set width to desired size */
  height: 200px; /* Set height to desired size */
}
.data {
  height: 500px;
}
* {
  color: rgba(110, 124, 168, 1);
}
.input_heading {
  font-size: 30px;
}
ol[type="1"] {
  list-style-type: none; /* Remove default list-style */
  counter-reset: my-counter; /* Reset the counter */
}

ol[type="1"] li {
  counter-increment: my-counter; /* Increment the counter for each list item */
  padding-left: 20px; /* Add some left padding */
}

ol[type="1"] li:before {
  content: "(" counter(my-counter) ")"; /* Display counter value in parentheses */
  margin-right: 5px; /* Add some space between the counter and the content */
  font-weight: bolder; /* Set font weight to bold */
}
ol[type="I"] {
  list-style-type: none; /* Remove default list-style */
  counter-reset: my-counter; /* Reset the counter */
}

ol[type="I"] li {
  counter-increment: my-counter; /* Increment the counter for each list item */
  padding-left: 20px; /* Add some left padding */
}

ol[type="I"] li:before {
  content: "(" counter(my-counter, lower-alpha) ")"; /* Display counter value in parentheses */
  margin-right: 5px; /* Add some space between the counter and the content */
  font-weight: bolder; /* Set font weight to bold */
}
</style>
