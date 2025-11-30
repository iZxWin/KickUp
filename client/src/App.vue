<template>
  <div id="app">
    <!-- Render the content of the current page view -->
    <Navbar v-if="$route.path !== '/login' && $route.path !== '/admin' && $route.path !== '/register'" />
    <router-view />
  </div>
</template>

<script>
import Navbar from "./views/NavBar.vue";

export default {
  components: { Navbar }
};
</script>

<style>
#app {
  font-family: 'Avenir', Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
}
</style>
