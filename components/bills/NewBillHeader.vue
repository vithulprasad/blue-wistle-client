<template>
  <div class="d-flex mb-3">
    <div class="me-auto p-2 d-flex">
      <h6>Draft a bill</h6>
      <div>
        <v-chip class="Hchip" variant="outlined" size="x-small">
          Unpublished
        </v-chip>
      </div>
    </div>
    <div class="p-2">
      <button
        @click="handle_back"
        type="button"
        class="btn btn-outline-secondary"
      >
        Discard & close
      </button>
    </div>
    <div class="p-2">
      <button
        @click="handle_save_bill"
        type="button"
        class="btn btn-primary text-light"
      >
        Save Bill
      </button>
    </div>
  </div>
</template>

<script setup>
import { Default } from "~/store/default";
import {
  create_bill,
  create_chapter,
  create_clause,
  create_sub_clause,
  create_item,
  update_bill
} from "~/apiConfig/apiConfig";
const { $toast } = useNuxtApp();
const store = Default();
const handle_back = () => {
  navigateTo(`/bills`);
  store.set_single_bill_id(null)
};


const handle_save_bill = async () => {
  try {
    if( store.text_title){
    if(store.nested_value ){

  
  const nested = store.nested_value;
    // if(nested == null){
    //   $toast.error("please add atleast one chapter ")
    //   return
    // }
  nested.splice(0, 1);
  let bill_id;
  let chapter;
  if (store.single_bill_id == null) {
    const bill_data = {
      event_id: 1,
      title: store.text_title ?? "no title",
      description: store.text_description ?? "no description",
      created_by: 2,
    };
    // if(!store.text_title){
    //    $toast.error('please add bill title to save')
    //    return
    // }
    const add_bill = await create_bill(bill_data);
    if (add_bill.status == 200) {

      bill_id = add_bill.data.data.bill_id;
    }
  } else {
    const val ={
      bill_id:store.single_bill_id,
      title: store.text_title ?? "no title",
      description: store.text_description ?? "no description",
    }
     await update_bill(val)
    bill_id = store.single_bill_id;
  }
if(store.main_heading != null){
  const chapter_data = {
    bill_id: bill_id,
    chapter_name: store.main_heading ?? "no chapter heading",
    chapter_number: 1,
    created_by: 2,
  };
  const add_chapter = await create_chapter(chapter_data);
  if (add_chapter.status == 200) {
    chapter = add_chapter?.data?.data?.Bill_chapter_id;
  }

  for (let data of nested) {
   
    const clause_data = {
      bill_id: bill_id,
      Bill_chapter_id: chapter,
      clause_number: "clause "+data[0]?.clause ?? "no clause added",
      created_by: 2,
    };
    const add_clause = await create_clause(clause_data);
    if (add_clause.status == 200) {
      if (data[0]?.sub_clause.length > 0) {
        for (let sub_clause of data[0]?.sub_clause) {
          const sub_clause_data = {
            bill_id: bill_id,
            bill_clause_id: add_clause.data.data.bill_clause_id,
            sub_clause_number: sub_clause.sub_clause ?? "no sub clause added",
            created_by: 2,
          };
      

          const add_sub_clause = await create_sub_clause(sub_clause_data);
          if (add_sub_clause.status == 200) {
            if (sub_clause.item.length > 0) {
              for (let item of sub_clause.item) {
                const item_data = {
                  bill_id: bill_id,
                  bill_sub_clause_id:add_sub_clause.data.data.bill_sub_clause_id,
                  item_number: item.value ?? "no item ",
                  created_by: 2,
                };
                await create_item(item_data);
              }
            }
          }
        }
      }
    }
  
  }
}
 

        store.set_single_bill_id(bill_id);
        store.add_refresh();
      }else{
        $toast.error("please add atleast one chapter ")
      }
    }else{
      $toast.error('please add bill title to save')
    }
  } catch (error) {
    $toast.error(error.message)
  }
 
};

watch(()=>store.auto_save,()=>{
  setTimeout(() => {
    handle_save_bill()
}, 20* 1000); 
})

</script>

<style scoped>
.Hchip {
  margin-left: 10px;
  margin-bottom: 7px;
}
h6 {
  font-size: 1rem;
  font-weight: 600;
  line-height: 20px;
  color: #2f3e6d;
}
* {
  color: rgba(47, 62, 109, 1);
}
</style>
