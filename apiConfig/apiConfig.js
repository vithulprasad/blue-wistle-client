import axios from "axios";
const baseUrl = "http://localhost:8088/api/";
const image_upload_url = "http://localhost:8088/"
// Events
export const Image_url = "http://localhost:8088/uploads/"
export const getAllEvents = async () => {
  return (await axios.get(`${baseUrl}get_all_events`)).data;
};

export const getOneEvent = async (id) => {
  return await axios.get(`${baseUrl}get_event/${id}`);
};

export const createEvent = async (eventData) => {
  return await axios.post(`${baseUrl}create_event`, eventData);
};

// Users

export const createUser = async (formData) => {
  return await axios.post(`${baseUrl}create_student`, formData);
};
export const getAllStudents = async () => {
  return (await axios.get(`${baseUrl}get_all_students`)).data;
};
export const updateUserStatus = async (userId, newStatus) => {
  return await axios.put(`${baseUrl}update_user_status/${userId}`, {
    userStatus: newStatus,
  });
};
export const getUserById = async (id) => {
  return (await axios.get(`${baseUrl}get_student/${id}`)).data;
};
export const updateUserById = async (id, data) => {
  return await axios.put(`${baseUrl}update_one_student/${id}`, data);
};
export const loginUser = async (formData) => {
  return await axios.post(`${baseUrl}user_login`, formData);
};

export const sendResetLink = async (email) => {
  return await axios.post(`${baseUrl}forgot-password`, { email });
};

export const resetPassword = async (token, formData) => {
  return await axios.post(`${baseUrl}reset-password/${token}`, formData);
};

//Schools
export const createSchool = async (formData) => {
  return await axios.post(`${baseUrl}create_school`, formData);
};
export const getAllSchools = async () => {
  return (await axios.get(`${baseUrl}get_all_schools`)).data;
};
export const getSchoolById = async (id) => {
  return (await axios.get(`${baseUrl}get_school_byId/${id}`)).data;
};
export const updateSchoolById = async (id, data) => {
  return await axios.put(`${baseUrl}update_school_byId/${id}`, data);
};
export const deleteSchoolById = async (id) => {
  return await axios.delete(`${baseUrl}delete_school_byId/${id}`);
};

export const getUserBySchool = async (schoolId) => {
  console.log(schoolId, "school Id in the apiconfig");
  return await axios.get(`${baseUrl}get_users/${schoolId}`);
};
// Mininstry

export const createMinistry = async (formData) => {
  return await axios.post(`${baseUrl}create_ministry`, formData);
};
export const getAllMinstry = async () => {
  return (await axios.get(`${baseUrl}get_all_ministry`)).data;
};
// Mentors
export const createMentor = async () => {
  return await axios.post(`${baseUrl}create_mentor`);
};

export const getAllMentors = async () => {
  return (await axios.get(`${baseUrl}get_all_mentors`)).data;
};

// Speakers
export const createSpeaker = async () => {
  return await axios.post(`${baseUrl}create_speaker`);
};

export const getAllSpeakers = async () => {
  return (await axios.get(`${baseUrl}get_all_speakers`)).data;
};

//event_school
export const createEventSchool = async (eventSchoolData) => {
  console.log(eventSchoolData, "event school data of api config");

  return await axios.post(`${baseUrl}create_event_school`, eventSchoolData);
};
// Example of getting all event schools
export const getAllEventSchools = async () => {
  return (await axios.get(`${baseUrl}get_all_event_schools`)).data;
};
//event_mentor
export const createEventMentor = async (eventMentorData) => {
  return await axios.post(`${baseUrl}create_event_mentor`, eventMentorData);
};
//event_speaker
export const createEventSpeaker = async (eventSpeakerData) => {
  return await axios.post(`${baseUrl}create_event_speakers`, eventSpeakerData);
};
//evetn_ministry
export const createEventMinistry = async (eventMinistryData) => {
  return await axios.post(
    `${baseUrl}create_event_ministries`,
    eventMinistryData
  );
};
//event Party Route
export const createEventParty = async (eventPartyData) => {
  return await axios.post(`${baseUrl}create_event_party`, eventPartyData);
};
export const getEventParty = async () => {
  return await axios.get(`${baseUrl}get_all_party`);
};

export const getPartyByEventId = async (id) => {
  return await axios.get(`${baseUrl}get_all_party_eventsId/${id}`);
};



//Event Particapants routes
export const getEventParticapantsByEventId = async (id) => {
  return await axios.get(`${baseUrl}get_eventPartticapants_by_eventId/${id}`);
};


//--------------------bill section------------------------

export const create_bill = async (payload) => {
  return await axios.post(`${baseUrl}create_bill`,payload);
};
export const update_bill = async (payload) => {
  return await axios.post(`${baseUrl}update_bill`,payload);
};
export const single_bill = async (id) => {
  return await axios.get(`${baseUrl}single_bill?id=${id}`);
};
export const find_all_bill = async () => {
  return await axios.get(`${baseUrl}find_all_bill`);
};
export const delete_bill = async (id) => {
  return await axios.delete(`${baseUrl}delete_bill/${id}`);
};

//-----------------------chapter ------------------------------
export const create_chapter = async (payload) => {
  return await axios.post(`${baseUrl}create_chapter`,payload);
};
export const update_chapter = async (payload) => {
  return await axios.post(`${baseUrl}update_chapter`,payload);
};
export const single_chapter = async (id) => {
  return await axios.get(`${baseUrl}single_chapter/${id}`);
};
export const find_all_chapter = async () => {
  return await axios.get(`${baseUrl}find_all_chapter`);
};
export const delete_chapter = async (id) => {
  return await axios.delete(`${baseUrl}delete_chapter?id=${id}`);
};

//---------------------------clause ---------------------------
export const create_clause = async (payload) => {
  return await axios.post(`${baseUrl}create_clause`,payload);
};
export const update_clause = async (payload) => {
  return await axios.post(`${baseUrl}update_clause`,payload);
};
export const single_clause = async (id) => {
  return await axios.get(`${baseUrl}single_clause/${id}`);
};
export const find_all_clause = async () => {
  return await axios.get(`${baseUrl}find_all_clause`);
};
export const delete_clause = async (id) => {
  return await axios.delete(`${baseUrl}delete_clause?id=${id}`);
};
//-------------------------sub clause--------------------------------------
export const create_sub_clause = async (payload) => {
  return await axios.post(`${baseUrl}create_sub_clause`,payload);
};
export const update_sub_clause = async (payload) => {
  return await axios.post(`${baseUrl}update_sub_clause`,payload);
};
export const single_sub_clause = async (id) => {
  return await axios.get(`${baseUrl}single_sub_clause/${id}`);
};
export const find_all_sub_clause = async () => {
  return await axios.get(`${baseUrl}find_all_sub_clause`);
};
export const delete_sub_clause = async (id) => {
  return await axios.delete(`${baseUrl}delete_sub_clause?id=${id}`);
};
//------------------------item --------------------------
export const create_item = async (payload) => {
  return await axios.post(`${baseUrl}create_item`,payload);
};
export const update_item = async (payload) => {
  return await axios.post(`${baseUrl}update_item`,payload);
};
export const single_item = async (id) => {
  return await axios.get(`${baseUrl}single_item/${id}`);
};
export const find_all_item = async () => {
  return await axios.get(`${baseUrl}find_all_item`);
};
export const delete_item = async (id) => {
  return await axios.delete(`${baseUrl}delete_item?id=${id}`);
};
//-----------------------comment ----------------------------
export const create_comment = async (payload) => {
  return await axios.post(`${baseUrl}create_comment`,payload);
};
export const update_comment = async (payload) => {
  return await axios.post(`${baseUrl}update_comment`,payload);
};
export const single_comment = async (id,state) => {
  return await axios.get(`${baseUrl}single_comment?id=${id}&&state=${state}`);
};
export const find_all_comment = async () => {
  return await axios.get(`${baseUrl}find_all_comment`);
};
export const delete_comment = async (id) => {
  return await axios.delete(`${baseUrl}delete_comment/${id}`);
};

//===============data fetch==============
export const get_tree_data = async (id) => {
  return await axios.get(`${baseUrl}get_tree_data?id=${id}`);
};

//create Ammandend_clause

export const crate_Ammanded_clause = async (payload) => {
  return await axios.post(`${baseUrl}crate_Ammanded_clause`,payload);
};
export const update_Ammanded_clause = async (payload) => {
  return await axios.post(`${baseUrl}update_Ammanded_clause`,payload);
};
export const find_one_Ammanded_clause = async (id) => {
  return await axios.get(`${baseUrl}find_one_Ammanded_clause?id=${id}`);
};
export const find_all_Ammanded_clause = async () => {
  return await axios.get(`${baseUrl}find_all_Ammanded_clause`);
};
export const delete_Ammanded_clause = async (id) => {
  return await axios.get(`${baseUrl}delete_Ammanded_clause?id=${id}`);
};

//create Ammandend_sub_clause

export const crate_Ammanded_subClause = async (payload) => {
  return await axios.post(`${baseUrl}crate_Ammanded_subClause`,payload);
};
export const update_Ammanded_subClause = async (payload) => {
  return await axios.post(`${baseUrl}update_Ammanded_subClause`,payload);
};
export const find_one_Ammanded_subClause = async (id) => {
  return await axios.get(`${baseUrl}find_one_Ammanded_subClause?id=${id}`);
};
export const find_all_Ammanded_subClause = async () => {
  return await axios.get(`${baseUrl}find_all_Ammanded_subClause`);
};
export const delete_Ammanded_subClause = async (id) => {
  return await axios.get(`${baseUrl}delete_Ammanded_subClause?id=${id}`);
};

//create Ammandend_items

export const crate_Ammanded_item = async (payload) => {
  return await axios.post(`${baseUrl}crate_Ammanded_item`,payload);
};
export const update_Ammanded_item = async (payload) => {
  return await axios.post(`${baseUrl}update_Ammanded_item`,payload);
};
export const find_one_Ammanded_item = async (id) => {
  return await axios.get(`${baseUrl}find_one_Ammanded_item?id=${id}`);
};
export const find_all_Ammanded_item = async () => {
  return await axios.get(`${baseUrl}find_all_Ammanded_item`);
};
export const delete_Ammanded_item = async (id) => {
  return await axios.get(`${baseUrl}delete_Ammanded_item?id=${id}`);
};
export const find_all_Ammanded_bill = async (id) => {
  return await axios.get(`${baseUrl}find_all_Ammanded_bill?id=${id}`);
};

//create notice

export const crate_notice = async (payload) => {
  return await axios.post(`${baseUrl}crate_notice`,payload);
};
export const update_notice = async (payload) => {
  return await axios.post(`${baseUrl}update_notice`,payload);
};
export const find_one_notice = async (id) => {
  return await axios.get(`${baseUrl}find_one_notice?id=${id}`);
};
export const find_all_notice = async (role,status) => {
  return await axios.get(`${baseUrl}find_all_notice?role=${role}&&status=${status}`);
};
export const delete_notice = async (id) => {
  return await axios.delete(`${baseUrl}delete_notice?id=${id}`);
};
//create feed back notice

export const crate_notice_feedback = async (payload) => {
  return await axios.post(`${baseUrl}crate_notice_feedback`,payload);
};
export const update_notice_feedback = async (payload) => {
  return await axios.post(`${baseUrl}update_notice_feedback`,payload);
};
export const find_one_notice_feedback = async (id) => {
  return await axios.get(`${baseUrl}find_one_notice_feedback?id=${id}`);
};
export const find_all_notice_feedback = async () => {
  return await axios.get(`${baseUrl}find_all_notice_feedback`);
};
export const delete_notice_feedback = async (id) => {
  return await axios.get(`${baseUrl}delete_notice_feedback?id=${id}`);
};
//create replay notice

export const crate_notice_replay = async (payload) => {
  return await axios.post(`${baseUrl}crate_notice_replay`,payload);
};
export const update_notice_replay = async (payload) => {
  return await axios.post(`${baseUrl}update_notice_replay`,payload);
};
export const find_one_notice_replay = async (id) => {
  return await axios.get(`${baseUrl}find_one_notice_replay?id=${id}`);
};
export const find_all_notice_replay = async () => {
  return await axios.get(`${baseUrl}find_all_notice_replay`);
};
export const delete_notice_replay = async (id) => {
  return await axios.get(`${baseUrl}delete_notice_replay?id=${id}`);
};
export const Notice_Action = async (id,state) => {
  return await axios.put(`${baseUrl}notice_action?id=${id}&&state=${state}`);
};

//-----------------question--------------------------
export const crate_Question = async (payload) => {
  return await axios.post(`${baseUrl}crate_Question`,payload);
};
export const update_Question = async (payload) => {
  return await axios.post(`${baseUrl}update_Question`,payload);
};
export const find_one_Question = async (id) => {
  return await axios.get(`${baseUrl}find_one_Question?id=${id}`);
};
export const find_all_Question = async (id,state) => {
  return await axios.get(`${baseUrl}find_all_Question?id=${id}&&state=${state}`);
};
export const delete_Question = async (id) => {
  return await axios.delete(`${baseUrl}delete_Question?id=${id}`);
};

export const Question_action = async (id,state) => {
  return await axios.put(`${baseUrl}question_action?id=${id}&&state=${state}`);
};

export const crate_Question_feedback = async (payload) => {
  return await axios.post(`${baseUrl}crate_Question_feedback`,payload);
};
export const update_Question_feedback = async (payload) => {
  return await axios.post(`${baseUrl}update_Question_feedback`,payload);
};
export const find_one_Question_feedback = async (id) => {
  return await axios.get(`${baseUrl}find_one_Question_feedback?id=${id}`);
};
export const find_all_Question_feedback = async () => {
  return await axios.get(`${baseUrl}find_all_Question_feedback`);
};
export const delete_Question_feedback = async (id) => {
  return await axios.get(`${baseUrl}delete_Question_feedback?id=${id}`);
};
export const crate_Question_replay = async (payload) => {
  return await axios.post(`${baseUrl}crate_Question_replay`,payload);
};
export const update_Question_replay = async (payload) => {
  return await axios.post(`${baseUrl}update_Question_replay`,payload);
};
export const find_one_Question_replay = async (id) => {
  return await axios.get(`${baseUrl}find_one_Question_replay?id=${id}`);
};
export const find_all_Question_replay = async () => {
  return await axios.get(`${baseUrl}find_all_Question_replay`);
};
export const delete_Question_replay = async (id) => {
  return await axios.get(`${baseUrl}delete_Question_replay?id=${id}`);
};

//-----theme 
export const fetch_theme_all= async () => {
  return await axios.get(`${baseUrl}get_all_event_theme`);
};
export const get_all_parties= async () => {
  return await axios.get(`${baseUrl}get_all_parties`);
}
export const uploadImage= async (payload) => {
  return await axios.post(`${image_upload_url}upload`,payload,{
    headers: {
      Accept: "application/json",
      "Content-Type": "multipart/form-data",
    },
  });
}

export const get_all_event_ministery_by_id= async (id) => {
  return (await axios.get(`${baseUrl}get_all_event_ministery_by_id?id=${id}`)).data
}
export const get_all_mentors_by_id= async (id) => {
  return (await axios.get(`${baseUrl}get_all_mentors_by_id?id=${id}`)).data
}

export const get_all_users_from_school_on_event= async (id) => {
  return (await axios.get(`${baseUrl}get_all_users_from_school_on_event?id=${id}`)).data
}

export const crete_alliance = async(data)=>{
  return (await axios.post(`${baseUrl}create_alliance`,data)).data
}
export const fetch_alliance = async(data)=>{
  return (await axios.get(`${baseUrl}fetch_alliance?id=${data}`)).data
}

export const get_users_form_single_party = async(data)=>{
  return (await axios.get(`${baseUrl}get_users_form_single_party?id=${data}`)).data
}



const get_token = ()=>{
  return localStorage.getItem('token') ?? null
}

//---user management
export const UserAccess = async(data)=>{
  return (await axios.get(`${baseUrl}get_user_access`,{
    headers:{
       Authorization:get_token()
    }
  })).data
}