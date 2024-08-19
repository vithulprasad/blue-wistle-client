<script setup>
import { Event } from "~/store/event";
import { find_all_notice, delete_notice ,crate_notice_replay} from "~/apiConfig/apiConfig";
import { ref, onMounted, watch } from "vue";
const store = Event();
const { $toast } = useNuxtApp();
const notice_list = ref([]);
const reply = ref(true)
const replay_text = ref('')
const current_index = ref(0)


const add_reply =(index)=>{
       current_index.value = index
     reply.value = !reply.value
}
// Watcher for store.notice_view to fetch notices based on its state
watch(() => store.notice_view, (newVal) => {
  if (newVal === 'approved') {
    fetch_notice('Approved');
  } else if (newVal === 'rejected') {
    fetch_notice('Rejected');
  } else {
    fetch_notice(null);
  }
});



const fetch_notice = async (state) => {
  try {
    const find_notice = await find_all_notice(store.user_id, state);
    if (find_notice.data.statusCode == 200) {
      notice_list.value = find_notice.data.data;
    } else {
      $toast.error(find_notice.data.message);
    }
  } catch (error) {
    $toast.error("Something went wrong in notice fetching");
  }
};

onMounted(() => {
  fetch_notice(null);
});

// Watcher for store.notice_text to fetch notices
watch(() => store.notice_text, () => {
  fetch_notice(store.notice_view);
});

const formattedText = (data) => {
  if (data) {
    return data?.replace(/\n/g, "<br>");
  } else {
    return "no data";
  }
};

const handle_edit = (data) => {
  store.set_notice_add();
  store.set_notice(data);
};

const handle_delete = async (data) => {
  if (data.id) {
    try {
      const res = await delete_notice(data.id);
      if (res.data.statusCode == 200) {
        $toast.success(res.data.message);
        const find_index = notice_list.value.findIndex((val) => val.id == data.id);
        if (find_index != -1) {
          notice_list.value.splice(find_index, 1);
        }
      } else {
        $toast.error(res.data.message);
      }
    } catch (error) {
      $toast.error("Failed to delete notice");
    }
  } else {
    $toast.error("ID is missing");
  }
};
const handle_replay=async(id,notice)=>{
  console.log('replay')
     const feedback = {
         feedback_id :id,
         notice_id :notice,
         reply:replay_text.value,
         created_by:store.user_id
     }
     console.log(feedback,'this is the feedback')
     add_reply(null)
     const create_reply = await crate_notice_replay(feedback)
     console.log(create_reply,'ooooo')
     if(create_reply.data.statusCode == 200){
       $toast.success('replay added')
      fetch_notice()
     }else{
      $toast.error(create_reply.data.message)
     }
}
onMounted(() => {
  store.set_notice(null);
});
</script>


<template>
  <div v-if="notice_list?.length > 0">
    <div
      v-for="notice in notice_list"
      class="border p-3 rounded-2 my-3"
      style="background-color: rgba(255, 255, 255, 1);"
    >
      <div class="d-flex justify-content-between">
        <div class="d-flex">
          <span>Notice 1</span>
          <h5>Student Council Election Nominations Open---</h5>
        </div>

        <div class="dropdown">
          <button
            class="dropdown-toggle border p-2 rounded-2"
            type="button"
            id="dropdownMenuButton"
            data-bs-toggle="dropdown"
            aria-haspopup="true"
            aria-expanded="false"
          >
            <svg
              class="w-6 h-6 text-gray-800 dark:text-white"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                stroke-linecap="round"
                stroke-width="2"
                d="M12 6h.01M12 12h.01M12 18h.01"
              />
            </svg>
          </button>
          <div class="dropdown-menu" aria-labelledby="dropdownMenuButton">
            <button @click="handle_edit(notice)" class="dropdown-item" href="#">
              <svg
                class="w-6 h-6 text-gray-800 dark:text-white"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M10.779 17.779 4.36 19.918 6.5 13.5m4.279 4.279 8.364-8.643a3.027 3.027 0 0 0-2.14-5.165 3.03 3.03 0 0 0-2.14.886L6.5 13.5m4.279 4.279L6.499 13.5m2.14 2.14 6.213-6.504M12.75 7.04 17 11.28"
                />
              </svg>

              Edit
            </button>
            <button @click="handle_delete(notice)"class="dropdown-item" href="#">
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

              Delete
            </button>
          </div>
        </div>
      </div>
      <div class="d-flex my-3" style="height: 25px">
        <span>12/03/2024 6:40 PM</span>
        <button class="p-1 border pt-0 rounded-2 mx-3">
          Waiting for approval
        </button>
      </div>
      <div>
        <!-- <p>{{ formattedText }}</p> -->
        <p v-html="formattedText(notice?.notice)"></p>
      </div>
      <span style="font-weight: bolder;">Feedback</span>
      <div
            v-if="notice?.feedback"
            v-for="(feedback,index) in notice?.feedback"
            class="my-3 p-3 border"
            style="background-color: #f8f9fb"
          >
            <div class="rounded-3 border d-flex p-1" style="width: 170px">
              <img
                style="width: 20px; height: 20px"
                src="https://i.pinimg.com/564x/8c/88/5c/8c885c7e1f0b7f6beb3813b591eec52b.jpg"
                alt=""
              />
              <span style="font-weight: 500">
                {{ "regina" }}
              </span>
              <button
                class="d-flex mx-3 p-0 border rounded-2 px-1 align-items-center"
                style="background: #e7f2fe"
              >
                <span
                  style="
                    color: #6820ff;
                    background-color: #e7f2fe;
                    font-weight: 600;
                  "
                >
                  Mentor
                </span>
              </button>
            </div>
            <span class="mb-3" style="background-color: #f8f9fb"
              >{{ feedback?.feedback }}
            </span>
            <div class="w-100 border"  ></div>
            <div style="background-color: #f8f9fb" class="my-2" v-if="reply == false && index == current_index">
                 <input type="text" v-model="replay_text">
                 <button class="p-1 bg-primary rounded-2 py-0 mx-3" @click="handle_replay(feedback?.id,notice.id)">submit</button>
            </div>
            <div style="background-color: #f8f9fb" v-else>
         
            <div style="background-color: #f8f9fb" class="my-3" v-if="feedback.replies" v-for="reply in feedback.replies">
              <div class="rounded-3 border d-flex p-1" style="width: 80px">
              <img
                style="width: 20px; height: 20px"
                src="https://i.pinimg.com/564x/f4/4b/c1/f44bc15bfc89dd0811b534584081c7cb.jpg"
                alt=""
              />
              <span style="font-weight: 500">
                {{ 'You'}}
              </span>
            
            </div>
              {{ reply?.reply }}
            </div>
            <button @click="add_reply(index)" class="p-0 d-flex justify-content-center align-items-center ">
              <svg width="16"  height="16"  id="i-reply" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="#1850c5" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
                  <path d="M10 6 L3 14 10 22 M3 14 L18 14 C26 14 30 18 30 26"></path>
              </svg>
              <span class="px-3 " style="color: #1850c5;background-color: #f8f9fb">reply</span>
            </button>
            </div>
       
          </div>
        </div>
    </div>



  <div v-else style="background-color: #f8f9fb">
    <UtilsNoticeEmptyPage />
  </div>
</template>

<style scoped>
.dropdown-toggle::after {
  display: none !important;
}
</style>
