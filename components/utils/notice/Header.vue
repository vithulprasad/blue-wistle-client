<script setup >
  import { Event } from "~/store/event";
  const store = Event(); 
  const {$toast} = useNuxtApp()
  const handle_add =()=>{
    store.set_notice_add()
  }
  const button = ref('waiting')
  const handle_notice_state =(data)=>{
    button.value = data
      store.set_notice_view(data)
  }
  const buttonClass = (state) => {
  return button.value === state
    ? 'active-button'
    : 'inactive-button';
};
</script>

<template>
      <div class=" w-100 d-flex justify-content-between" style="background-color: #F8F9FB;">
        <div  style="background-color: #F8F9FB;">
            <h3  style="background-color: #F8F9FB;">Notices</h3>
            <p  style="color: #6e7ca8 ;background-color: #F8F9FB;">
                Amplify your voice, pose questions – an invitation to engage, inquire, and foster dialogue
            </p>
        </div>
        <div  class="w-50 d-flex justify-content-end align-items-center"  style="background-color: #F8F9FB;">
            <button @click="handle_add" class="p-2 rounded-2 text-light pt-1" style="background-color: #2766da;height: 33px;">
             Submit Notice
            </button>
        </div>
       
        <div>
        </div>
    
    </div>
    <div class="d-flex justify-content-between " style="height: 33px ; background-color: #F8F9FB;">
      <div class="d-flex w-100 "  style="background-color: #F8F9FB;">
        <button
      @click="handle_notice_state('waiting')"
      :class="['rounded-3', 'px-2', 'mx-2', 'fs-6', 'd-flex', 'align-items-center','border', buttonClass('waiting')]"
    >
      Waiting for approval
    </button>
    <button
      @click="handle_notice_state('approved')"
      :class="['rounded-3', 'mx-2', 'px-2', 'd-flex', 'align-items-center', 'border', buttonClass('approved')]"
    >
      Approved
    </button>
    <button
      @click="handle_notice_state('rejected')"
      :class="['rounded-3', 'px-2', 'mx-2', 'd-flex', 'align-items-center', 'border', buttonClass('rejected')]"
    >
      Rejected
    </button>
      </div>
      <div v-if="store.user_role == 'privet_member'" style="background-color: #F8F9FB;">
            <span style="background-color: #F8F9FB;" class="d-flex ">NoticeCount:2</span>
      </div>
      <div v-else class="d-flex w-100 justify-content-end"  style="background-color: #F8F9FB;">
        <div class="dropdown">
          <button
            class="rounded-3 m-0 p-1 px-2 d-flex align-items-center border dropdown-toggle me-1"
            type="button"
            id="dropdownMenuButton"
            data-bs-toggle="dropdown"
            aria-haspopup="true"
            aria-expanded="false"
          >
          Party : All
          </button>
          <div class="dropdown-menu" aria-labelledby="dropdownMenuButton">
            <a class="dropdown-item" href="#">
                <div class="rounded-5 mr-2">
                <img
                  style="width: 20px; height: 20px"
                  class="rounded-5"
                  src="https://i.pinimg.com/564x/54/f3/3b/54f33b45252ce3e0b8afe96efd6fc6fc.jpg"
                  alt=""
                />
                 <span class="mx-3"> UPP</span>
              </div>

            </a>
            <a class="dropdown-item" href="#">
                <div class="rounded-5 mr-2">
                <img
                  style="width: 20px; height: 20px"
                  class="rounded-5"
                  src="https://i.pinimg.com/736x/f0/3e/48/f03e48cb1e3a3ecc5bee9942cbaf8fc1.jpg"
                  alt=""
                />
                 <span class="mx-3"> UPP</span>
              </div>
            </a>
            <a class="dropdown-item" href="#">
                <div class="rounded-5 mr-2">
                <img
                  style="width: 20px; height: 20px"
                  class="rounded-5"
                  src="https://i.pinimg.com/564x/dd/a8/49/dda849a19e9d0c7a339045b1f0aab235.jpg"
                  alt=""
                />
                 <span class="mx-3"> UPP</span>
              </div>
            </a>
          </div>
        </div>
      
      </div>
    
    </div>
</template>

<style  scoped>
* {
  color: #2f3e6d;
  background-color: rgba(255, 255, 255, 1);
}

.active-button {
  background-color: #2766da;
  color: white;
  font-size: 12px;
}

.inactive-button {
  background-color: #f1f2f8;
  color: black;
  font-size: 12px;
}

</style>