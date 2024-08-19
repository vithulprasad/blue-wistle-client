<script setup>
import { Default } from "~/store/default";
import { single_bill } from "~/apiConfig/apiConfig";
import Index from "~/pages/index.vue";
const { $toast } = useNuxtApp();
const store = Default();
const state_of_bill = ref(null);
const main_heading = ref("");
const text_clause = ref("");
const text_sub_clause = ref("");
const text_item = ref("");
let clause = 0;
const clause_length = ref([
  {
    clause: "",
    sub_clause: [
      // {
      //   sub_clause_value: "",
      //   item: [
      //     {
      //       item_value: "",
      //     },
      //   ],
      // },
    ],
  },
]);
const single_bill_res = ref(null);
const fetch_bill_details = async () => {
  const id = store.single_bill_id;
  const res = await single_bill(id);
  if (res.status == 200) {
    single_bill.value = res.data.data;
  } else {
    single_bill.value = [];
  }
};

watch(
  () => store.refresh,
  () => {
    main_heading.value = "";
    text_clause.value = null;
    text_sub_clause.value = null;
    text_item.value = "";
    clause_length.value = [
      {
        clause: "",
        sub_clause: [
          // {
          //   sub_clause_value: "",
          //   item: [
          //     {
          //       item_value: "",
          //     },
          //   ],
          // },
        ],
      },
    ];
  }
);
watch(
  () => store.toggle_content,
  () => {
    console.log("changed");
  }
);
watch(
  () => store.handle_single_bill,
  () => {
    state_of_bill.value = store.handle_single_bill;
  }
);

// onMounted(()=>{
//   state_of_bill.value = store.handle_single_bill
// })

const handle_clause_add = (data, index) => {
  console.log(
    clause_length.value,
    "[[[[[[[[[[[[[[]]]]]]]]]]]]]]",
    index,
    "--------",
    data
  );
  clause++;
  state_of_bill.value = data;
  const value = [
    {
      clause: clause,
      sub_clause: [],
    },
  ];

  const idx = clause_length.value.indexOf(index - 1); // Find the index of the element with value 2
  if (idx !== -1) {
    clause_length.value.splice(idx + 1, 0, value); // Insert 10 before the element with value 2
  }

  clause_length.value.push(value);
  store.add_nested_value(clause_length.value);
};
const sub_clause = ref(null);
const add_sub_clause = (data, index) => {
  sub_clause.value = data + "_" + index;
  if (text_sub_clause.value.length > 0) {
    console.log(index, "-------", clause_length.value[index][0].sub_clause);
    const value = {
      sub_clause: text_sub_clause.value,
      item: [],
    };
    clause_length.value[index][0].sub_clause.push(value);
    text_sub_clause.value = "";
  }
  store.add_nested_value(clause_length.value);
};
const clause_item = ref(null);
const add_item = (data, index) => {
  clause_item.value = data + "_" + index;
  console.log(
    index,
    "-------",
    clause_length.value[index][0].sub_clause[
      clause_length.value[index][0].sub_clause.length - 1
    ].item.length
  );
  if (text_item.value.length > 0) {
    const item = {
      value: text_item.value,
    };
    clause_length.value[index][0].sub_clause[
      clause_length.value[index][0].sub_clause.length - 1
    ].item.push(item);
    text_item.value = "";
  }
  store.add_nested_value(clause_length.value);
};
const fetch_bill_chapters = async () => {};

onMounted(() => {
  clause = 0;
  fetch_bill_chapters();
  if (store.single_bill_id != null) {
    fetch_bill_details();
  }
});

const change_text = (field, data) => {
  store.handle_text(field, data);
  //  store.set_auto_save_refresh()
};
const handle_delete_clause = (clause_index, sub_clause_index) => {
  clause_length.value[clause_index][0]?.sub_clause.splice(sub_clause_index, 1);
  store.add_nested_value(clause_length.value);
};
const handle_delete = (i) => {
  clause_length.value.splice(i, 1);
  store.add_nested_value(clause_length.value);
};
</script>

<template>
  <div class="d-flex">
    <div class="w-25 h-100">
      <h6 class="my-3">Bill Chapters</h6>
      <UtilsTreeNode />
    </div>

    <div class="w-75 h-100 p-3">
      <div v-if="store.handle_bill == 'add'">
        <span class="border rounded-1">
          CHAPTER {{ store.single_bill_id ? 2 : 1 }}
        </span>
        <div class="position-relative">
          <input
            v-model="main_heading"
            @change="change_text('main_heading', main_heading)"
            type="text"
            placeholder="Chapter Name"
            class="border-0 p-1 input_heading"
          />
        </div>

        <div
          class="position-relative"
          v-for="(values, index) in clause_length"
          :key="index"
        >
          <button
            class="border rounded-3 border_add px-2 position-absolute top-0 start-50 translate-middle bg-light"
            @click="handle_clause_add('clause', index)"
          >
            <svg
              class="w-6 h-6 text-gray-800 dark:text-white"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                fill-rule="evenodd"
                d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm11-4.243a1 1 0 1 0-2 0V11H7.757a1 1 0 1 0 0 2H11v3.243a1 1 0 1 0 2 0V13h3.243a1 1 0 1 0 0-2H13V7.757Z"
                clip-rule="evenodd"
              />
            </svg>
            <span> Clause </span>
          </button>
          <div
            v-if="index > 0"
            class="border row h-50 mx-2 p-2 main_clause_div rounded-3"
          >
            <div class="w-100 d-flex justify-content-between">
              <button
                class="border rounded-3 border_add"
                @click="handle_clause_add('clause', index)"
              >
                <span> Clause {{ index }}</span>
              </button>
              <div>
                <!-- <button  class="py-3 px-1">
                <svg
                  class="w-6 h-6 text-gray-800 dark:text-white"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill-rule="evenodd"
                    d="M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-6.616l-2.88 2.592C8.537 20.461 7 19.776 7 18.477V17H5a2 2 0 0 1-2-2V6Zm4 2a1 1 0 0 0 0 2h5a1 1 0 1 0 0-2H7Zm8 0a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2h-2Zm-8 3a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2H7Zm5 0a1 1 0 1 0 0 2h5a1 1 0 1 0 0-2h-5Z"
                    clip-rule="evenodd"
                  />
                </svg>
              </button> -->
                <button @click="handle_delete(index)" class="py-3 px-1">
                  <svg
                    class="w-6 h-6 text-gray-800 dark:text-white"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M8.586 2.586A2 2 0 0 1 10 2h4a2 2 0 0 1 2 2v2h3a1 1 0 1 1 0 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8a1 1 0 0 1 0-2h3V4a2 2 0 0 1 .586-1.414ZM10 6h4V4h-4v2Zm1 4a1 1 0 1 0-2 0v8a1 1 0 1 0 2 0v-8Zm4 0a1 1 0 1 0-2 0v8a1 1 0 1 0 2 0v-8Z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div class="my-4">
              <div>
                <span>{{ values.clause }}</span>
              </div>
              <!-- <input
              type="text"
              class="border-0 w-100 fs-5 px-2"
              placeholder="Enter Clause Description"
              v-model="text_clause"
              @change="change_text('text_clause',text_clause)"
            /> -->
            </div>
            <div
              :class="
                sub_clause == 'add_sub_clause_' + index
                  ? 'rounded-3 sub_clause p-2'
                  : 'rounded-3 sub_clause '
              "
            >
              <ol type="1">
                <li
                  class="py-2"
                  v-for="(sub_clause, i) in values[0]?.sub_clause"
                >
                  {{ sub_clause.sub_clause }}
                  <div
                    class="d-flex justify-content-end"
                    style="margin-top: -36px"
                  >
                    <!-- <button class="py-3 px-1">
                <svg
                  class="w-6 h-6 text-gray-800 dark:text-white"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill-rule="evenodd"
                    d="M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-6.616l-2.88 2.592C8.537 20.461 7 19.776 7 18.477V17H5a2 2 0 0 1-2-2V6Zm4 2a1 1 0 0 0 0 2h5a1 1 0 1 0 0-2H7Zm8 0a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2h-2Zm-8 3a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2H7Zm5 0a1 1 0 1 0 0 2h5a1 1 0 1 0 0-2h-5Z"
                    clip-rule="evenodd"
                  />
                </svg>
              </button> -->
                    <button
                      @click="handle_delete_clause(index, i)"
                      class="py-3 px-1"
                    >
                      <svg
                        class="w-6 h-6 text-gray-800 dark:text-white"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          fill-rule="evenodd"
                          d="M8.586 2.586A2 2 0 0 1 10 2h4a2 2 0 0 1 2 2v2h3a1 1 0 1 1 0 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8a1 1 0 0 1 0-2h3V4a2 2 0 0 1 .586-1.414ZM10 6h4V4h-4v2Zm1 4a1 1 0 1 0-2 0v8a1 1 0 1 0 2 0v-8Zm4 0a1 1 0 1 0-2 0v8a1 1 0 1 0 2 0v-8Z"
                          clip-rule="evenodd"
                        />
                      </svg>
                    </button>
                  </div>
                  <ol type="I">
                    <li class="py-2" v-for="item in sub_clause?.item">
                      {{ item.value }}
                    </li>
                  </ol>
                </li>
              </ol>

              <div class="px-5" v-if="sub_clause == 'add_sub_clause_' + index">
                <div class="d-flex px-5">
                  <button class="" @click="add_item('add_item', index)">
                    <svg
                      class="w-6 h-6 text-gray-800 dark:text-white my-2"
                      aria-hidden="true"
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm11-4.243a1 1 0 1 0-2 0V11H7.757a1 1 0 1 0 0 2H11v3.243a1 1 0 1 0 2 0V13h3.243a1 1 0 1 0 0-2H13V7.757Z"
                        clip-rule="evenodd"
                      />
                    </svg>
                  </button>
                  <textarea
                    class="w-100 px-1 py-2 border-0"
                    placeholder="Enter the items here"
                    name=""
                    id=""
                    cols="30"
                    rows="1"
                    v-model="text_item"
                    @change="change_text('text_item', text_item)"
                  ></textarea>
                </div>
              </div>
            </div>

            <div class="d-flex">
              <button
                class="button_da"
                @click="add_sub_clause('add_sub_clause', index)"
              >
                <svg
                  class="w-6 h-6 text-gray-800 dark:text-white my-2"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill-rule="evenodd"
                    d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm11-4.243a1 1 0 1 0-2 0V11H7.757a1 1 0 1 0 0 2H11v3.243a1 1 0 1 0 2 0V13h3.243a1 1 0 1 0 0-2H13V7.757Z"
                    clip-rule="evenodd"
                  />
                </svg>
              </button>
              <textarea
                class="w-100 p-2 border-0"
                placeholder="Enter sub clause here"
                id=""
                cols="30"
                rows="1"
                v-model="text_sub_clause"
                @change="change_text('text_sub_clause', text_sub_clause)"
              ></textarea>
            </div>

            <button
              class="border rounded-3 border_add px-2 position-absolute top-100 start-50 translate-middle"
              @click="handle_clause_add('clause', index)"
            >
              <svg
                class="w-6 h-6 text-gray-800 dark:text-white"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  fill-rule="evenodd"
                  d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm11-4.243a1 1 0 1 0-2 0V11H7.757a1 1 0 1 0 0 2H11v3.243a1 1 0 1 0 2 0V13h3.243a1 1 0 1 0 0-2H13V7.757Z"
                  clip-rule="evenodd"
                />
              </svg>
              <span> Clause </span>
            </button>
          </div>
        </div>

        <!-- <div v-if="state_of_bill == 'clause'" class="border row h-50 p-2">
          <button
            class="border rounded-3 border_add"
            @click="handle_clause_add('clause')"
          >
            <span> Clause 20</span>
          </button>
          <div class="my-4">
            <input
              type="text"
              class="border-0 w-50 fs-5"
              placeholder="Enter Clause Description"
            />
          </div>
          <div>
            <svg
              class="w-6 h-6 text-gray-800 dark:text-white my-2"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                fill-rule="evenodd"
                d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm11-4.243a1 1 0 1 0-2 0V11H7.757a1 1 0 1 0 0 2H11v3.243a1 1 0 1 0 2 0V13h3.243a1 1 0 1 0 0-2H13V7.757Z"
                clip-rule="evenodd"
              />
            </svg>
            <span class="mx-2">Sub Clause</span>
          </div>
        </div> -->
      </div>
      <!-- <div v-else-if="store.handle_bill == 'comment'">add comment</div> -->
      <div v-else-if="store.handle_bill == 'single_bill'">
        <UtilsSingleChapter />
      </div>
    </div>
  </div>
</template>

<style scoped>
.sub_clause {
  background-color: rgb(255, 255, 255);
}
.main_clause_div {
  background-color: rgba(248, 249, 251, 1);
}
.button_da {
}
.data_box {
  margin-top: -45px;
}
.border_add {
  width: 100px;
  height: 30px;
}
.small-icon {
  width: 200px; /* Set width to desired size */
  height: 200px; /* Set height to desired size */
}
.data {
  height: 500px;
}
* {
  color: rgba(47, 62, 109, 1);
}
.input_heading {
  font-size: 20px;
  color: #000;
  margin: 10px 0px 10px 0px;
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

.image_div {
  width: 390px;
}
</style>
