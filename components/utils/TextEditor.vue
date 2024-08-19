<template>
  <div class="editor-container">

 <div
      class="w-100 border rounded-4 p-2"
      style="background-color: white"
    >
      <button @click="format('insertUnorderedList')">
        <svg class="w-10 h-10  "     width="23"
          height="20"  xmlns="http://www.w3.org/2000/svg" enable-background="new 0 0 24 24" viewBox="0 0 24 24" id="unordered-list"><g><path d="M19 5h-8c-.5527 0-1 .4478-1 1s.4473 1 1 1h8c.5527 0 1-.4478 1-1S19.5527 5 19 5zM19 11h-8c-.5527 0-1 .4478-1 1s.4473 1 1 1h8c.5527 0 1-.4478 1-1S19.5527 11 19 11zM20 18c0-.5522-.4473-1-1-1h-8c-.5527 0-1 .4478-1 1s.4473 1 1 1h8C19.5527 19 20 18.5522 20 18z"></path><circle cx="6" cy="6" r="2"></circle><circle cx="6" cy="18" r="2"></circle><circle cx="6" cy="12" r="2"></circle></g></svg>
      </button>
      <button @click="format('bold')">
        <svg
          class="mx-3"
          xmlns="http://www.w3.org/2000/svg"
          width="10"
          height="16"
          id="bold"
        >
          <path
            fill-rule="evenodd"
            d="M1 2h3.83c2.48 0 4.3.75 4.3 2.95 0 1.14-.63 2.23-1.67 2.61v.06c1.33.3 2.3 1.23 2.3 2.86 0 2.39-1.97 3.52-4.61 3.52H1V2zm3.66 4.95c1.67 0 2.38-.66 2.38-1.69 0-1.17-.78-1.61-2.34-1.61H3.13v3.3h1.53zm.27 5.39c1.77 0 2.75-.64 2.75-1.98 0-1.27-.95-1.81-2.75-1.81h-1.8v3.8h1.8v-.01z"
          ></path>
        </svg>
      </button>
      <button @click="format('italic')">
        <svg
          class="mx-3"
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="16"
          viewBox="0 0 24 24"
          id="format-italic"
        >
          <path fill="none" d="M0 0h24v24H0V0z"></path>
          <path d="M6 15v3h8v-3h-2.21l3.42-8H18V4h-8v3h2.21l-3.42 8z"></path>
        </svg>
      </button>
      <button @click="format('underline')">
        <svg
          class="mx-3"
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="16"
          viewBox="0 0 256 256"
          id="text-underline"
        >
          <rect width="26" height="26" fill="none"></rect>
          <line
            x1="40"
            x2="216"
            y1="216"
            y2="216"
            fill="none"
            stroke="#000"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="24"
          ></line>
          <path
            fill="none"
            stroke="#000"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="24"
            d="M64,56v60a64,64,0,0,0,128,0V56"
          ></path>
        </svg>
      </button>
      <button @click="format('strikethrough')">
        <svg
          class="mx-3"
          xmlns="http://www.w3.org/2000/svg"
          width="15"
          height="15"
          viewBox="0 0 20 20"
          id="text"
        >
          <g fill="none" fill-rule="evenodd">
            <g fill="#000" transform="translate(-100 -2759)">
              <g transform="translate(56 160)">
                <path
                  d="M44 2599v6h2v-4h7v8h-4v2h10v-2h-4v-8h7v4h2v-6H44zm9 20h2v-6h-2v6z"
                ></path>
              </g>
            </g>
          </g>
        </svg>
      </button>
      <button class="fw-bold mx-2" @click="formatHeading(3)">H3</button>
    </div>
    <div
      class="text-editor border-0"
      contenteditable="true"
      ref="editor"
      @input="updateContent"
    ></div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import {Event} from '~/store/event'
const store = Event()
const content = ref('');
const editor = ref(null);
const {text} = defineProps(['text'])
const format = (command) => {
  document.execCommand(command, false, null);
};
onMounted(()=>{
    if(text){
       content.value = text
    }
})
const formatHeading = (level) => {
  document.execCommand('formatBlock', false, `h${level}`);
};
const emit = defineEmits(['input']);
const updateContent = () => {
  content.value = editor.value.innerHTML;
  emit('input', content.value);
};

onMounted(() => {
  editor.value.addEventListener('input', updateContent);
  console.log(store.notice,'this is the notice')
  if(store.notice != null){
    editor.value.innerHTML = store.notice.notice
    emit('input', content.value);
  }
});
</script>

<style>
.editor-container {
  border: 1px solid #ccc;
  padding: 10px;
}
.toolbar {
  margin-bottom: 10px;
}
.toolbar button {
  margin-right: 5px;
}
.text-editor {
  min-height: 200px;
  border: 1px solid #ccc;
  padding: 10px;
  outline: none;
}
</style>
