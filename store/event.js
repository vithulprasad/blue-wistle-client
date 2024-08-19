import { defineStore } from "pinia";
import { ref } from "vue";


  export const Event = defineStore('event', () => {
     const event_state = ref()
     const id_for_feedback = ref(null)
     const set_id_for_feedback = (data)=>{
      id_for_feedback.value = data
     }
     const set_event_state = (data)=>{
        console.log('store event state is working')
        event_state.value = data
     }

     // the user details of who is standing on the page
     const event_id = ref(1) //event id set 1
     const user_name = ref("thomas")
     const user_role = ref("privet_member")//"privet_member","mentor","party_president""minister","speaker"
     const user_id = ref(1)  // 1 for privet_member,2 for someone

     const set_user_name = (data)=>{
         user_name.value = data
     }
     const set_user_id = (data)=>{
         user_id.value = data
     }
     const set_user_role =(data,val)=>{
      user_role.value = data
    }
   const set_event_id = (data)=>{
      event_id.value = data
   }
    const notice_add = ref(false)
    const set_notice_add = ()=>{
        notice_add.value = true
    }
    const set_notice_remove = ()=>{
      notice_add.value = false
    }
    const notice_text = ref(null)
    const set_notice_text =(data)=>{
      notice_text.value = data
    }
    const question_refresh = ref(false)
    const set_question_refresh =()=>{
      question_refresh.value = !question_refresh.value
    }
    const notice = ref(null)
    const set_notice =(data)=>{
       notice.value = data
    }
    const notice_view =ref(null)
    const set_notice_view=(data)=>{
      notice_view.value = data
    }
    const global_refresh = ref(false)
    const set_global_refresh=()=>{
       global_refresh.value = !global_refresh.value
    }
    const question_view = ref(null)
    const set_question_view =(data)=>{
      question_view.value = data
    }
    const question_feedback_id = ref(null)
    const set_question_feedback_id=(data)=>{
      question_feedback_id.value = data
    }
    // ------   ammandment--------------------
    const ammendment_action = ref(false)
    const add_ammentment =()=>{
      ammendment_action.value = true
    }
    const remove_ammentment =()=>{
      ammendment_action.value = false
    }
    const bill_data = ref(null)
    const set_bill_data=(data)=>{
        bill_data.value = data
    }
  return {
    bill_data,set_bill_data,
    ammendment_action,add_ammentment,remove_ammentment,event_id,set_event_id,
    question_feedback_id,set_question_feedback_id,
    question_view,set_question_view,
    global_refresh,set_global_refresh,
    notice_view,set_notice_view,
    set_user_name,user_name,
    set_user_id,user_id,
    notice,set_notice,
    question_refresh,set_question_refresh,
    notice_text,set_notice_text,
    user_role,set_user_role,
    event_state,
    set_event_state,
    notice_add,set_notice_add,set_notice_remove,id_for_feedback,set_id_for_feedback
  };
});
