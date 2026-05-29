import { defineStore } from "pinia"

export const useStore = defineStore("index", () => {
  const navActive = ref(false)

  return {
    navActive
  }
});
