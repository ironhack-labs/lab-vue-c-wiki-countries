<script setup>
import countries from '../countries.json'
</script>

<template>
  <div class="list-group">
    <router-link
      v-for="country in countries"
      :key="country.alpha3Code"
      :to="`/${country.alpha3Code}`"
      class="list-group-item list-group-item-action"
    >
      {{ country.name.common }}
    </router-link>
  </div>
</template>