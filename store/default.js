import { defineStore } from "pinia";
import { ref } from "vue";


  export const Default = defineStore('default', () => {
     const toggle_content = ref(true)
     const toggle_content_fun=()=>{
        toggle_content.value = !toggle_content.value
     }

     const handle_bill = ref(null)
     const handle_state_bill = (data)=>{
      handle_bill.value = data
     }

     const handle_single_bill = ref(null)
     const set_handle_single_bill = (data)=>{
      handle_single_bill.value = data
     }
     const comment_state = ref(null)
     const comment_id = ref(null)

     
     const handle_comment_state=(data,id)=>{
      console.log(data,id,'pppppppppppppppppppp')
      comment_state.value = data
      comment_id.value = id
    
     }

     const single_bill_id = ref(null)
     const set_single_bill_id = (data)=>{
      single_bill_id.value =data
     }
     const main_heading = ref('')
     const text_clause = ref('')
     const text_sub_clause = ref('')
     const text_item = ref('')
     const text_title = ref('')
     const text_description = ref('')
     const handle_text = (field,data)=>{
         if(field =="main_heading"){
          main_heading.value = data
         }else if(field =="text_clause"){
          text_clause.value =data
         }else if(field =="text_sub_clause"){
          text_sub_clause.value =data
         }else if(field =="text_item"){
          text_item.value =data
         }else if(field =="text_title"){
          text_title.value =data
         }else if(field =="text_description"){
          text_description.value =data
         }
     }

     const refresh = ref(true);
     const add_refresh = ()=>{
        refresh.value = !refresh.value
     }

     const nested_value = ref(null)
     const add_nested_value = (data)=>{
      nested_value.value = data
     }
     const single_chapter_id = ref(null)
     const set_single_chapter_id = (data)=>{
      single_chapter_id.value = data
     }
     const bill_title_id = ref(null)
     const set_bill_title_id = (data)=>{
      bill_title_id.value = data
     }
     const comment_refresh = ref(true)
     const set_comment_refresh=()=>{
      comment_refresh.value = !comment_refresh.value
     }
     const auto_save = ref(true)
     const set_auto_save_refresh =()=>{
         auto_save.value = !auto_save.value
     }
  return {
   set_auto_save_refresh,auto_save,
    set_bill_title_id, comment_id,set_comment_refresh,comment_refresh,
    bill_title_id,
    single_chapter_id,
    set_single_chapter_id,
    add_nested_value,
    nested_value,
    refresh,add_refresh,
    main_heading,
    text_clause,text_sub_clause,text_item,handle_text,text_title,text_description,
    single_bill_id,
    set_single_bill_id,
    comment_state,
    handle_comment_state,
    toggle_content,
    toggle_content_fun,
    handle_bill,
    handle_state_bill,
    handle_single_bill,
    set_handle_single_bill
  };
});
