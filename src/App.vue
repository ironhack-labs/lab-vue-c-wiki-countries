<script>
import Navbar from "./components/navbar.vue";
import CountriesList from "./components/CountriesList.vue";
import countriesData from "./countries.json";

export default {
  components: {
    Navbar,
    CountriesList,
  },
  data() {
    return {
      countries: countriesData,
    };
  },
};
</script>

<template>
  <Navbar />
  <div class="container">
    <div class="row">
      <aside class="col-5">
        <CountriesList :countries="countries" />
      </aside>
      <main class="col-7">
        <p v-if="!$route.params.alpha3Code">Sélectionne un pays dans la liste.</p>
        <router-view v-else :countries="countries" />
      </main>
    </div>
  </div>
</template>