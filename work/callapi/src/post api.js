import axios from "axios"

export function getPosts() {
  return axios.get("https://dummyjson.com/posts")
}