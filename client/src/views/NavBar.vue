<template>
  <header class="navbar">
    <div class="nav-left">
      <img src="/favicon.svg" alt="KickUp Logo" class="logo-icon" />
      <h1 class="logo">KickUp</h1>
    </div>

    <nav class="nav-center">
      <a @click="$router.push('/home')" :class="{ active: $route.path === '/home' }">Home</a>
      <a @click="$router.push('/reservations')" :class="{ active: $route.path === '/reservations' }">My Reservations</a>
      <a @click="$router.push('/contact')" :class="{ active: $route.path === '/contact' }">Contact</a>
    </nav>

    <div class="nav-right">
      <button class="logout-btn" @click="logout">Logout</button>
    </div>
  </header>
</template>

<script>
export default {
  name: "Navbar",

  methods: {
    logout() {
      localStorage.removeItem("user");
      this.$router.push("/login");
    }
  }
};
</script>

<style src ="../assets/navBar.css"></style>
