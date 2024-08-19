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
const handle_item = async (name, clause_id) => {
  try {
    const find = store.single_chapter_id.children.find(
      (val) => val.id == clause_id
    );
    const length = find.children.length - 1;
    const item_data = {
      bill_id: store.single_bill_id,
      bill_sub_clause_id: find.children[length].id,
      item_number: item.value ?? "no item ",
      created_by: 2,
    };
    const create = await create_item(item_data);
    if (create.status == 200) {
      $toast.success("item created successfully");
      const da = {
        id: create.data.data.bill_item_id,
        name: create.data.data.item_number,
        children: [],
      };
      const find = store.single_chapter_id.children.findIndex(
        (val) => val.id == clause_id
      );
      if (find != -1) {
        store.single_chapter_id?.children[find]?.children[
          store.single_chapter_id?.children[find]?.children?.length - 1
        ].children.push(da);
      }
    } else {
      $toast.error(create.message);
    }
  } catch (error) {
    $toast.error(error.message);
  }
};
const handle_sub_clause = async (name, clause_id) => {
  try {
    const sub_clause_data = {
      bill_id: store.single_bill_id,
      bill_clause_id: clause_id,
      sub_clause_number: sub_clause.value ?? "no sub clause added",
      created_by: 2,
    };
    const create_sub = await create_sub_clause(sub_clause_data);
    if (create_sub.status == 200) {
      $toast.success("sub clause added");
      const da = {
        id: create_sub.data.data.bill_sub_clause_id,
        name: create_sub.data.data.sub_clause_number,
        children: [],
      };
      const find = store.single_chapter_id.children.findIndex(
        (val) => val.id == clause_id
      );
      if (find != -1) {
        store.single_chapter_id.children[find].children.push(da);
      }
    } else {
      $toast.error(create_sub.message);
    }
  } catch (error) {
    $toast.error(error.message);
  }
};

const handle_extra = async (a, b) => {
  const total = store.single_chapter_id?.children.length+1
  const clause_data = {
    bill_id: store.single_bill_id,
    Bill_chapter_id: store.single_chapter_id.chapter,
    clause_number:
      "clause " + total ??
      "no clause added",
    created_by: 2,
  };
  const add_clause = await create_clause(clause_data);
  if (add_clause.status == 200) {
    const data = {
      id: add_clause.data.data.bill_clause_id,
      name: add_clause.data.data.clause_number,
      children: [],
    };
    store.single_chapter_id.children.push(data);
  }
};







//---------------------------delete sub clause ------------------------------------------------------>>
const handle_delete_sub_clause = async (a, b) => {
  const find = store.single_chapter_id.children.findIndex((val) => val.id == a);
  const find_subclause = store.single_chapter_id.children[
    find
  ].children.findIndex((val) => val.id == b);
  if (
    store.single_chapter_id.children[find].children[find_subclause].children
      .length == 0
  ) {
    const res = await delete_sub_clause(b);
    if (res.status == 200) {
      $toast.success("sub clause deleted successfully");
      const find = store.single_chapter_id.children.findIndex(
        (val) => val.id == a
      );
      if (find != -1) {
        const find_idex = store.single_chapter_id.children[
          find
        ].children.findIndex((val) => val.id == b);
        if (find_idex != -1) {
          store.single_chapter_id.children[find].children.splice(find_idex, 1);
        }
      }
    } else {
      $toast.error(res.message);
    }
  } else {
    $toast.error("please remove the items first");
  }
};

//------------------------------------delete item--------------------------------------->>
const handle_delete_item = async (a, b, c) => {
  const res = await delete_item(b);
  if (res.status == 200) {
    $toast.success("item deleted successfully");

    const find = store.single_chapter_id.children.findIndex(
      (val) => val.id == a
    );
    if (find != -1) {
      const find_idex = store.single_chapter_id.children[
        find
      ].children.findIndex((val) => val.id == c);
      if (find_idex != -1) {
        const id = store.single_chapter_id.children[find].children[
          find_idex
        ].children.findIndex((va) => va.id == b);
        if (id != -1) {
          store.single_chapter_id.children[find].children[
            find_idex
          ].children.splice(id, 1);
        }
      }
    }
  } else {
    $toast.error(res.message);
  }
};
//-----------------------------------------------------delete clause ------------------------------------>>
const handle_clause_delete = async (id) => {
  const ind = store.single_chapter_id.children.findIndex(
      (val) => val.id == id
    );
    const exist = store.single_chapter_id.children[ind].children.length 
  if(exist == 0){
  const res = await delete_clause(id);
  if (res.status == 200) {
    $toast.success("clause deleted successfully");
    const ind = store.single_chapter_id.children.findIndex(
      (val) => val.id == id
    );
    if (ind != -1) {
      store.single_chapter_id.children.splice(ind, 1);
    }
  } else {
    $toast.error("failed to delete clause");
  }
}else{
  $toast.error('please remove sub clause first')
}
};

//---------------------------------------------------------------delete chapter------------------------------->>
const handle_chapter_delete = async () => {
  const id = store.single_chapter_id.id;
  if(store.single_chapter_id.children.length ==0){
    const res = await delete_chapter(id);
  if (res.status == 200) {
    $toast.success("chapter deleted successfully");
    store.set_single_chapter_id([]);
    store.add_refresh();
  } else {
    $toast.error("failed to delete chapter");
  }
  }else{
    $toast.error("please remove clause first");
  }

};
</script>

<template>
  <div
    class="d-flex justify-content-between my-2"
    v-if="store?.bill_data"

  >
    <input type="text" v-model="chapter_name" class="fs-4" style="height: 30px;" />
    <button class="py-0 px-2 border rounded-3" @click="handle_chapter_delete()">
      <span>DeleteChapter</span>
      <!-- <svg
        class="w-6 h-6 text-gray-800 dark:text-white"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        fill="red"
        viewBox="0 0 24 24"
      >
        <path
          fill-rule="evenodd"
          d="M8.586 2.586A2 2 0 0 1 10 2h4a2 2 0 0 1 2 2v2h3a1 1 0 1 1 0 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8a1 1 0 0 1 0-2h3V4a2 2 0 0 1 .586-1.414ZM10 6h4V4h-4v2Zm1 4a1 1 0 1 0-2 0v8a1 1 0 1 0 2 0v-8Zm4 0a1 1 0 1 0-2 0v8a1 1 0 1 0 2 0v-8Z"
          clip-rule="evenodd"
        />
      </svg> -->
    </button>
  </div>
  <div
    v-for="(clause, index) in store.bill_data"
    class="border row mx-2 p-2 position-relative main_clause_div rounded-3"
  
  >
    <button
      class="border rounded-3 border_add px-2 position-absolute top-0 start-50 translate-middle"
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
    <!-- <div class="w-100 d-flex justify-content-end">
            <button
             @click="handle_click"
              class="border rounded-3 border_add"
            >
              <span> Clause {{ store.single_chapter_id?.chapter }}</span>
            </button>
     
          </div> -->

    <div class="my-4 w-100 d-flex justify-content-between"   >
      <input
        type="text"
        class="border-0 w-50 fs-5 px-2"
        :value="clause?.name"
      />
      <div>
        <button
          @click="handle_add_comment('clause', clause?.id)"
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
              d="M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-6.616l-2.88 2.592C8.537 20.461 7 19.776 7 18.477V17H5a2 2 0 0 1-2-2V6Zm4 2a1 1 0 0 0 0 2h5a1 1 0 1 0 0-2H7Zm8 0a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2h-2Zm-8 3a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2H7Zm5 0a1 1 0 1 0 0 2h5a1 1 0 1 0 0-2h-5Z"
              clip-rule="evenodd"
            />
          </svg>
        </button>
        <button class="py-3 px-1" @click="handle_clause_delete(clause?.id)">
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
    <div class="rounded-3 sub_clause p-2">
      <ol type="1">
        <li class="py-2" v-for="sub_clause in clause?.children">
          {{ sub_clause?.name }}
          <div class="d-flex justify-content-end" style="margin-top: -36px">
            <button
              @click="handle_add_comment('subClause', sub_clause?.id)"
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
                  d="M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-6.616l-2.88 2.592C8.537 20.461 7 19.776 7 18.477V17H5a2 2 0 0 1-2-2V6Zm4 2a1 1 0 0 0 0 2h5a1 1 0 1 0 0-2H7Zm8 0a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2h-2Zm-8 3a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2H7Zm5 0a1 1 0 1 0 0 2h5a1 1 0 1 0 0-2h-5Z"
                  clip-rule="evenodd"
                />
              </svg>
            </button>
            <button
              @click="handle_delete_sub_clause(clause?.id, sub_clause?.id)"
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
            <li class="py-2" v-for="item in sub_clause?.children">
              {{ item.name }}
              <div class="d-flex justify-content-end" style="margin-top: -36px">
                <button
                  @click="handle_add_comment('item', item?.id)"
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
                      d="M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-6.616l-2.88 2.592C8.537 20.461 7 19.776 7 18.477V17H5a2 2 0 0 1-2-2V6Zm4 2a1 1 0 0 0 0 2h5a1 1 0 1 0 0-2H7Zm8 0a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2h-2Zm-8 3a1 1 0 1 0 0 2h2a1 1 0 1 0 0-2H7Zm5 0a1 1 0 1 0 0 2h5a1 1 0 1 0 0-2h-5Z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </button>
                <button
                  @click="
                    handle_delete_item(clause?.id, item?.id, sub_clause?.id)
                  "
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
            </li>
          </ol>
        </li>
      </ol>

      <div class="w-100 d-flex align-items-center pl-5">
        <button @click="handle_item('item', clause?.id)">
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
          class="w-100 px-3"
          placeholder="Enter the items here"
          v-model="item"
          name=""
          id=""
          cols="30"
          rows="1"
        ></textarea>
      </div>
    </div>
    <div class="d-flex w-100">
      <button @click="handle_sub_clause('sub_clause', clause?.id)">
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
        class="w-100 p-2"
        placeholder="Enter sub clause here"
        id=""
        cols="30"
        rows="1"
        v-model="sub_clause"
      ></textarea>
    </div>

    <button
      class="border rounded-3 border_add px-2 position-absolute top-100 start-50 translate-middle"
      @click="handle_extra(index, 'bottom')"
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
</template>

<style scoped>
.sub_clause {
  background-color: rgb(255, 255, 255);
}
.main_clause_div {
  background-color: rgba(248, 249, 251, 1);
}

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
