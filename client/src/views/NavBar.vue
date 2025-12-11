<template>
  <header class="navbar">
    <div class="nav-left">
      <img src="/favicon.svg" alt="KickUp Logo" class="logo-icon" @click="$router.push('/home')" />
      <h1 @click="$router.push('/home')" class="logo">KickUp</h1>
    </div>

    <nav class="nav-center">
      <a @click="$router.push('/home')" :class="{ active: $route.path === '/home' }">Home</a>
      <a @click="$router.push('/reservations')" :class="{ active: $route.path === '/reservations' }">My Reservations</a>
      <a @click="$router.push('/about-us')" :class="{ active: $route.path === '/about-us' }">About us</a>
    </nav>

    <div class="nav-right">
      <button class="logout-btn" @click="logout">
        <i class="fa-solid fa-right-from-bracket"></i>
        <span>Logout</span>
      </button>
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
