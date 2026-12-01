import { createRouter, createWebHistory } from "vue-router";
import CountryDetails from "../components/CountryDetails.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: CountryDetails,
    },
    {
      path: "/:alpha3Code",
      name: "country-details",
      component: CountryDetails,
    },
  ],
});

export default router;