<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import countries from '../countries.json'

const route = useRoute()

const country = computed(() =>
  countries.find((c) => c.alpha3Code === route.params.alpha3Code)
)
</script>

<template>
  <div v-if="country">
    <h1>{{ country.name.common }}</h1>
    <table class="table">
      <tbody>
        <tr>
          <th>Capitale</th>
          <td>{{ country.capital[0] }}</td>
        </tr>
        <tr>
          <th>Superficie</th>
          <td>{{ country.area }} km²</td>
        </tr>
        <tr>
          <th>Borders</th>
          <td>
            <ul>
              <li v-for="code in country.borders" :key="code">
                <router-link :to="`/${code}`">{{ code }}</router-link>
              </li>
            </ul>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  <p v-else>Sélectionne un pays dans la liste.</p>
</template>