import response from "primate/response"
import route from "primate/route"

route.get(() => {
  return response.view("Index.svelte")
})
