<template>
  <div class="empty-without-dialog">
    <div class="empty" v-if="bill_list?.length == 0">
      <img src="/static/img/Group 23.svg" alt="" />
      <div>
        <h5 class="heading">
          It looks like there are <br />
          no events available at <br />
          the moment.
        </h5>
        <p class="sub-heading">
          Stay tuned for exciting updates and <br />
          upcoming opportunities
        </p>
      </div>
    </div>
    <div v-else v-for="bill in bill_list">
      <div class="p-3 border my-2" @click="handle_select_bill(bill.bill_id)">
        <h4>{{ bill.title }}</h4> 
        <span>{{  }}</span>
      </div>
       
    </div>
  </div>
</template>

<script setup>
   import {Default} from '~/store/default'
   import {find_all_bill} from "~/apiConfig/apiConfig"
  const store = Default()
   const bill_list = ref([])
   const fetch_all_bills = async()=>{

       const req = await find_all_bill()
        if(req.status == 200){
           bill_list.value = req.data.data
        }
   }
   onMounted(()=>{
    fetch_all_bills()
   })
   const handle_select_bill =(data)=>{
     store.set_single_bill_id(data)
     navigateTo("bills/newBill")
   }
</script> 

<style scoped>
.empty {
  display: flex;
  justify-content: center;
  align-items: center;
  padding-top: 4rem;
}
.heading {
  font-size: 1.5rem;
  font-weight: 600;
  line-height: 2rem;
  padding-left: 2rem;
  color: #2f3e6d;
}
.sub-heading { 
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.25;
  padding-left: 2rem;
  color: #6e7ca8;
}
.empty-with-dialog {
  width: 50%; /* Adjust the width as needed */
}

.empty-without-dialog {
  width: 100%;
}
* {
  color: rgba(47, 62, 109, 1)
}
</style>
