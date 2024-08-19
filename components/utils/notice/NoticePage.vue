<script setup>
import { Event } from "~/store/event";
import { crate_notice, update_notice ,fetch_theme_all,find_all_notice,delete_notice,Notice_Action,crate_notice_replay} from "~/apiConfig/apiConfig";


const { $toast } = useNuxtApp();
const store = Event();
const text_data = ref("");
const them = ref("");
const replay_text = ref('')
const reply = ref(true)
const themes = ref([])
const selected_theme = ref(null)
const notice_array = ref([])
const event_name = ref("Student Council Election Nominations Open");
const person_name = ref("");
const current_index = ref(0)
const fetch_theme =async()=>{
   const res = await fetch_theme_all()
     if(res.data.statusCode == 200){
      themes.value = res.data.data
     }else{
     $toast.error(res.data.message)
     }
}

const fetch_notice = async (data) => {
  try {
    const role = store.user_id;
    const find_notice = await find_all_notice(role,data);

    if (find_notice.data.statusCode == 200) {
      notice_array.value = find_notice.data.data;
    } else {
      $toast.error(find_notice.data.message);
    }
  } catch (error) {
    $toast.error("something went wrong in notice fetching");
  }
};

onMounted(() => {
  fetch_notice()
  fetch_theme()
});
const handle_text = async () => {
  if (store.notice == null) {
    const data = {
      event_id: 1,
      notice_theme: selected_theme.value,
      notice: text_data?.value,
      created_by: store.user_id,
    };
    const save = await crate_notice(data);
    store.set_notice_text(text_data);
    store.set_notice_remove();
    if (save.data.statusCode == 200) {
      fetch_notice()
      $toast.success("notice created successfully");
    } else {
      $toast.error(save.message);
    }
  } else {
    console.log("update", store.notice);
    const values = {
      id: store.notice.id,
      event_id: store.notice.event_id,
      notice_theme: selected_theme.value,
      notice: text_data?.value,
    };
    await update_notice(values)
      .then((res) => {
        if (res.data.statusCode == 200) {
          $toast.success("notice updated successfully");
          fetch_notice()
        } else {
          $toast.error(res.data.message);
        }
      })
      .catch((err) => {
        $toast.error(err.message);
      });
  }
};
const handle_notice = () => {
  store.set_notice_remove();
  store.set_notice(null);
};
const handlerFunction = (dat) => {};
const handle_content = (data) => {
  text_data.value = data;
};
const handle_select =(data)=>{
  selected_theme.value = data.target.value
}


const formattedText = (data) => {
  if (data) {
    return data?.replace(/\n/g, "<br>");
  } else {
    const value = "no data";
    return value;
  }
};
const short = (data) => {
  return store.event_state == "feedback" ? data.substring(0, 15) + "..." : data;
};
const set_feedback = (data, id) => {
  store.set_event_state(data);
  store.set_id_for_feedback(id);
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
        const find_index = notice_array.value.findIndex((val) => val.id == data.id);
        if (find_index != -1) {
          notice_array.value.splice(find_index, 1);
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
watch(()=>store.notice_view,()=>{
  console.log(store.notice_view,'approved,rejected,')
  if(store.notice_view =='approved'){
     
     fetch_notice('Approved')
      }else if(store.notice_view == 'rejected'){
      fetch_notice('Rejected')
      }else{
      fetch_notice(null)
      }

})
const handle_accept =async(id,status)=>{
 const res = await Notice_Action(id,status)
   if(res.data.statusCode == 200){
    $toast.success('notice was '+status)
      fetch_notice()
   }else{
    $toast.error(res.data.message)
   }
}
const handle_reject =async(id,status)=>{
  const res = await Notice_Action(id,status)
   if(res.data.statusCode == 200){
    $toast.success('notice was '+status)
      fetch_notice()
   }else{
    $toast.error(res.data.message)
   }
}
const add_reply =(index)=>{
       current_index.value = index
     reply.value = !reply.value
}
const response_from_feedback =()=>{
  fetch_notice()
}
</script>



<template>
  <div class="w-100 rounded-3 my-3"    v-if="store.notice_add == false">
    <div :class="store.event_state != null ? 'd-flex' : null">
      <div>
        <div v-for="val in notice_array">
       

        <div
          class="p-4 border my-3"
    
          :style="store.event_state == 'feedback' ? 'width:540px' : 'color: #6e7ca8'"
     
        >
        <span v-if="val.status == null" style="background-color: #E0E7FF;" class="p-2 py-1 border rounded-3 pt-0 ">Waiting for approval</span>
        <span v-if="val.status == 'Rejected'" style="background-color: #FFB8BB;" class="p-2 py-1 border rounded-3 pt-0 text-danger">Rejected</span>
        <span v-if="val.status == 'Approved'" style="background-color: #E0FFE3;" class="p-2  py-1 border rounded-3 pt-0 text-success">Approved</span>
          <div
            :class="
              store.event_state == 'feedback'
                ? 'w-100 d-flex'
                : 'w-100 d-flex justify-content-between'
            "
           
          >
            <div
              :class="
                store.event_state == 'feedback'
                  ? 'd-flex align-items-center w-100'
                  : 'd-flex align-items-center w-100'
              "
            >
              <h4 class="pt-2" style="color: #3c4c7c">
                {{
                  store.event_state == "feedback"
                    ? event_name.substring(0, 10) + "..."
                    : event_name
                }}
              </h4>
            </div>
            <div
              class="d-flex w-50 justify-content-around"
              style="height: 32px"
              v-if="store.user_role == 'mentor' && val.status == null"
            >
              <button
                :style="
                  store.event_state == 'feedback'
                    ? 'width:70px; height:30px;padding:0 '
                    : null
                "
                @click="set_feedback('feedback', val.id)"
              >
                Feedback
              </button>
              <button
                @click="handle_reject(val.id,'Rejected')"
                :style="
                  store.event_state == 'feedback'
                    ? 'width:70px; height:30px;padding:0 10px 0 10px'
                    : 'width:100px'
                "
                class="border rounded-2 pt-0"
              >
                Reject
              </button>
              <button
                @click="handle_accept(val.id,'Approved')"
                :style="
                  store.event_state == 'feedback'
                    ? 'width:80px; height:30px;padding:0 10px 0 10px'
                    : 'width:100px'
                "
                class="border text-light rounded-2 pt-0"
                style="background-color: #2766da"
              >
                Approve
              </button>
            </div>
            <div v-else class="dropdown">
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
            <button @click="handle_edit(val)" class="dropdown-item" href="#">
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
            <button @click="handle_delete(val)"class="dropdown-item" href="#">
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
          
          
          <div class="d-flex">
            <span style="color: #6e7ca8"> 12/03/2024 6:40 PM</span>
            <button class="border py-0 px-1 mx-2 border">Waiting for approval</button>
          </div>
          <div class="p-3 " style="color: #6e7ca8">
            <p v-html="formattedText(val?.notice)"></p>
          </div>
        
          <div
            :class="
              store.event_state == 'feedback w-100' ? null : 'd-flex w-100 mt-3'
            "
          >
          <div class="w-100">

        
          <div className="border w-100"></div>
            <div class="w-100">
              <div class="d-flex align-items-center">
                <svg
                  width="20px"
                  height="20px"
                  viewBox="0 -3.5 64 64"
                  version="1.1"
                  xmlns="http://www.w3.org/2000/svg"
                  xmlns:xlink="http://www.w3.org/1999/xlink"
                  xmlns:sketch="http://www.bohemiancoding.com/sketch/ns"
                >
                  <title>Person-conversation</title>
                  <desc>Created with Sketch.</desc>
                  <defs></defs>
                  <g
                    id="Page-1"
                    stroke="none"
                    stroke-width="1"
                    fill="none"
                    fill-rule="evenodd"
                    sketch:type="MSPage"
                  >
                    <g
                      id="Person-conversation"
                      sketch:type="MSLayerGroup"
                      transform="translate(1.000000, 1.000000)"
                      stroke="#6B6C6E"
                      stroke-width="2"
                    >
                      <path
                        d="M29.5,41.8 C27.6,40.9 25,39.3 25,37.8 C25,37 25.3,36.5 25.6,36.4 C29.3,34.4 30.6,27.8 30.9,27.8 C32.1,27.8 33,24.8 33,22.8 C33,21.2 32.5,21.2 31.6,20.7 L31.6,20.5 C31.6,15.2 27.4,11 22.1,11 C16.7,11 12.2,15.4 12.2,20.7 L12.2,20.9 C11.3,21.4 11,21.6 11,23.2 C11,25.2 11.7,28.1 13,28.1 C13.2,28.1 14.9,34.3 18.4,36.4 C18.6,36.5 19,36.9 19,37.6 C19,39.3 16.3,40.8 14.3,41.8 C11.9,43 0.1,44 0.1,55 L44.1,55 C44,44 32.5,43.3 29.5,41.8 L29.5,41.8 Z"
                        id="Shape"
                        sketch:type="MSShapeGroup"
                      ></path>
                      <path
                        d="M42.8,18.9 C42.2,18.7 41.6,18.4 41,18.1 C37.3,16.2 34.9,13 35,9.5 C35.1,4 41.3,-0.3 48.8,4.26325641e-14 C56.3,0.2 62.2,4.9 62,10.4 C61.9,15.9 55.7,20.2 48.2,19.9 C47.8,19.9 47.5,19.9 47.1,19.8 L47.1,19.8 L37.9,24 L41,18.2"
                        id="Shape"
                        sketch:type="MSShapeGroup"
                      ></path>
                    </g>
                  </g></svg
                ><span style="font-weight: 600">Notice by</span>
              </div>

              <div class="d-flex">
                <div class="rounded-3 border d-flex p-1">
                  <img
                    style="width: 20px; height: 20px"
                    src="https://i.pinimg.com/564x/8c/88/5c/8c885c7e1f0b7f6beb3813b591eec52b.jpg"
                    alt=""
                  />
                  <span style="font-weight: 500">
                    {{ short(person_name) }}
                  </span>
                  <button
                    class="d-flex mx-3 p-0 border rounded-2 px-1 align-items-center"
                    style="background: #e7f2fe"
                  >
                    <svg
                      width="16px"
                      height="16px"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M5.75 1C6.16421 1 6.5 1.33579 6.5 1.75V3.6L8.22067 3.25587C9.8712 2.92576 11.5821 3.08284 13.1449 3.70797L13.5582 3.87329C14.9831 4.44323 16.5513 4.54967 18.0401 4.17746C18.6711 4.01972 19.1778 4.7036 18.8432 5.26132L17.5647 7.39221C17.2232 7.96137 17.0524 8.24595 17.0119 8.55549C16.9951 8.68461 16.9951 8.81539 17.0119 8.94451C17.0524 9.25405 17.2232 9.53863 17.5647 10.1078L19.1253 12.7089C19.4361 13.2269 19.1582 13.898 18.5721 14.0445L18.472 14.0695C16.7024 14.5119 14.8385 14.3854 13.1449 13.708C11.5821 13.0828 9.8712 12.9258 8.22067 13.2559L6.5 13.6V21.75C6.5 22.1642 6.16421 22.5 5.75 22.5C5.33579 22.5 5 22.1642 5 21.75V1.75C5 1.33579 5.33579 1 5.75 1Z"
                        fill="#1C274C"
                      />
                    </svg>
                    <span
                      style="
                        color: #1850c5;
                        background-color: #e7f2fe;
                        font-weight: 600;
                      "
                    >
                      President
                    </span>
                  </button>
                </div>
                <div class="rounded-3 border d-flex p-1 px-2 mx-2">
                  <div class="rounded-5 mr-2">
                    <img
                      style="width: 20px; height: 20px"
                      class="rounded-5"
                      src="https://i.pinimg.com/564x/54/f3/3b/54f33b45252ce3e0b8afe96efd6fc6fc.jpg"
                      alt=""
                    />
                  </div>

                  <span style="font-weight: 600"> UPP </span>
                </div>
              </div>
            </div>
          </div>
        </div>


          <div
            v-if="val?.feedback"
            v-for="(feedback,index) in val?.feedback"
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
                {{ short(store.user_name) }}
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
            <div style="background-color: #f8f9fb;" class="my-2" v-if="reply == false && index == current_index">
                 <input type="text border px-2 h-100" placeholder="Enter Reply here " v-model="replay_text" style="height: 40px;">
                 <button class="p-1 bg-primary rounded-2 py-0 mx-3" @click="handle_replay(feedback?.id,val.id)">submit</button>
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
              <span class="px-3" style="color: #1850c5;background-color: #f8f9fb">reply</span>
            </button>
            </div>
       
          </div>
        </div>
      </div>
      </div>
      <div v-if="store.event_state == 'feedback'" class="my-3 w-100">
        <UtilsFeedback @set_feedback="response_from_feedback" />
      </div>
      <div v-else-if="store.event_state == 'addQuestion'" class="my-3 w-100">
        <UtilsQuestions />
      </div>
    </div>
  </div>



  <div v-else class="p-3  my-3">
    <div class="w-100 d-flex justify-content-between">
        <h5>Submit Notice</h5>
        <button @click="handle_notice" class="border p-2 rounded-3">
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
              d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm7.707-3.707a1 1 0 0 0-1.414 1.414L10.586 12l-2.293 2.293a1 1 0 1 0 1.414 1.414L12 13.414l2.293 2.293a1 1 0 0 0 1.414-1.414L13.414 12l2.293-2.293a1 1 0 0 0-1.414-1.414L12 10.586 9.707 8.293Z"
              clip-rule="evenodd"
            />
          </svg>
        </button>
      </div>

      <div>
        <p>Theme</p>
        <div class="w-100">
          <select class="w-100 p-2 form-control" name="" id="" @change="handle_select">
               <option selected disabled> please select theme</option>
               <option :value="opt.id" v-if="themes.length > 0" v-for="opt in themes">{{ opt?.theme }}</option>
          </select>
        </div>
      </div>

      <div class="my-3 p-3" style="background-color: #f8f9fb">
        <!-- <div class="w-100 my-3">
                <textarea v-model="text_data"  placeholder="Text here" class="w-100" name="" id="" cols="30" rows="20"></textarea>
            </div> -->
        <UtilsTextEditor @input="handle_content" />
      </div>
      <div class="w-100 d-flex justify-content-end">
        <button class="p-2 rounded-2 bg-primary px-4" @click="handle_text">
          Submit
        </button>
      </div>
    </div>
  
</template>

<style scoped></style>
