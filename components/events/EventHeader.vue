<template>
  <div>
    <nav class="navbar navbar-expand-lg navbar-light">
      <div class="container">
        <div class="collapse navbar-collapse" id="navbarNav">
          <form class="form-inline my-2 my-lg-0">
            <input
              v-model="searchQuery"
              class="form-control mr-sm-2 bg-body-secondary custom-search"
              type="search"
              placeholder="Search Events"
              aria-label="Search"
            />
          </form>
        </div>

        <div>
          <button class="btn btn-primary rounded-2 ml-2 px-4  add-button shadow shadow-primary" @click="openDialog" style="background-color: #0E3CA8;box-shadow: #0E3CA8;">
            <img class="plus-icon" src="/static/icon/add_circle.svg" alt="" />
             New Event
          </button>
        </div>
      </div>
    </nav>

    <div class="container chips">
      <button
        v-for="(chip, index) in chips"
        :key="index"
        :class="['btn btn-sm chip', chip.status === 'disabled' ? 'btn-secondary' : 'btn-primary']"
        :disabled="chip.status === 'disabled'"
        :aria-disabled="chip.status === 'disabled'"
      >
        {{ chip.label }}
      </button>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      searchQuery: '',
      chips: [
        { label: 'Ongoing', status: 'enabled' },
        { label: 'Completed', status: 'disabled' },
        { label: 'Draft', status: 'disabled' }
      ]
    };
  },
  methods: {
    openDialog() {
      // Logic for dialog box opening
      this.$emit("openDialog");
    },
  },
};
</script>

<style scoped>
/* Add any custom styles here if needed */
.left-nav {
  background-color: aqua;
}
.right-nav {
  background-color: blue;
}
.add-button {
  display: flex;
  align-items: center;
}
.plus-icon {
  padding-right: 0.2rem;
}
.chip {
  border-radius: 8px;
}
.chips {
  margin-top: 1rem;
  margin-bottom: 1rem;
}
.custom-search {
  width: 320px;
}
</style>
