<script setup >
      import {get_tree_data} from "~/apiConfig/apiConfig"
        import { Default } from "~/store/default";
        const store = Default()
        const tree_data = ref([])

        const fetch_data = async(data)=>{
            const tree_res = await get_tree_data(data)
            if(tree_res.status == 200){
            tree_data.value = tree_res?.data?.data;
        
            }
        }
        watch(()=>store.refresh,()=>{
        fetch_data(store.single_bill_id)
        })
        onMounted(()=>{

        if(store.single_bill_id){
            fetch_data(store.single_bill_id)
        }

        })
</script>

<template>
    <div
        class="modal fade text-left"
        id="large"
        tabindex="-1"
        role="dialog"
        aria-labelledby="myModalLabel17"
        aria-hidden="true"
      >
        <div
          class="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-lg position-relative bg-light border p-5"
          role="document"
        >
          <div class="modal-content">
            <div class="modal-body">
              <div class="text-center">
                <h4>{{ tree_data?.bill?.title }}</h4>
                <h5>A Bill</h5>
                <p>
                  <em>
                    {{ tree_data?.bill?.description }}
                  </em
                  >
                </p>
                <h6>
                  BE it enacted by Parliament in the Seventieth Year of the
                  Republic of India as follows:–
                </h6>
              </div>

              <div v-for="(chapter,index) in tree_data.chapters">
                <h4 class="text-center">Chapter {{ index+1 }}</h4>
                <div class="d-flex justify-content-center ">
                  <span class="text-center">{{ chapter?.name }}</span>
                </div>
                <ol>
                <li v-for="clause in chapter?.children">
                    <ol type="I">
                      <li v-for="sub_clause in clause?.children">
                        {{ sub_clause?.name }}
                        <ol type="a">
                          <li v-for="item in sub_clause?.children">
                            {{ item.name }}
                          </li>
                        </ol>
                      </li>        
                    </ol>
                  </li>
                </ol>
              </div>
            </div>
            <button
              type="button"
              class="btn btn-light-secondary position-absolute top-0 end-0"
              data-bs-dismiss="modal"
            >
              <i class="bx bx-x d-block d-sm-none"></i>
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
        </div>
      </div>
</template>

<style scoped>


ol[type="a"] {
  font-weight: normal; /* Reset font weight */
}

ol[type="a"] li::marker {
  font-weight: 900; /* Set font weight of the marker */
}

ol[type="I"] {
  font-weight: normal; /* Reset font weight */
}

ol[type="I"] li::marker {
  font-weight: bolder; /* Set font weight of the marker */
}

ol[type="1"] {
  font-weight: normal; /* Reset font weight */
}

ol[type="1"] li::marker {
  font-weight: bolder; /* Set font weight of the marker */
}



</style>