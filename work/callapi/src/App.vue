<template>
  <div class="container">

    <div class="card" v-for="post in posts" :key="post.id">
      <h3>{{ post.title }}</h3>
      <p>Views: {{ post.views }}</p>

      <button @click="goToDetails(post.id)">
        View Details
      </button>
    </div>

  </div>
</template>

<script>
import axios from "axios"

export default {
  data() {
    return {
      posts: []
    }
  },

  mounted() {
    axios.get("https://dummyjson.com/posts")
      .then((response) => {
        this.posts = response.data.posts
      })
  },

  methods: {
    goToDetails(id) {
      this.$router.push(`/post/${id}`)
    }
  }
}
</script>

<style>
.container{
  display: grid;
  grid-template-columns: 1fr 1fr; /* two columns */
  gap: 20px;
  padding: 20px;
}

.card{
  border: 1px solid #ccc;
  padding: 15px;
  border-radius: 8px;
  background: #f9f9f9;
}

button{
  margin-top: 10px;
  padding: 8px 12px;
  background: #42b983;
  color: white;
  border: none;
  cursor: pointer;
}
</style>