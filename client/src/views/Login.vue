<template>
  <div class="auth">
    <!-- Left panel -->
    <div class="left">
      <div class="left-content">
        <h2 class="welcome-text">Hello, Welcome to</h2>
        <h2 class="app-name">KickUp</h2>
        <p>Don't have an account yet?</p>
        <button class="register-btn" @click="goRegister">Register</button>
      </div>
    </div>

    <!-- Right panel -->
    <div class="right">
        <div class="login-title">
      <h3>Login</h3>
      </div>

      <div class="input-group">
        <i class="fa-solid fa-user"></i>
        <input type="text" v-model="email" placeholder="Email" />
      </div>

      <div class="input-group">
        <i class="fa-solid fa-lock"></i>
        <input type="password" v-model="password" placeholder="Password" />
      </div>

      <p class="forgot">Forgot Password?</p>

      <button class="login-btn" @click="login">LOGIN</button>

      <p class="social-text">or login with social platforms</p>
      <div class="social-icons">
        <div class="social-icon"><i class="fa-brands fa-google"></i></div>
        <div class="social-icon"><i class="fa-brands fa-facebook-f"></i></div>
        <div class="social-icon"><i class="fa-brands fa-x-twitter"></i></div>
        <div class="social-icon"><i class="fa-brands fa-linkedin-in"></i></div>
      </div>

      <p class="error" v-if="error">{{ error }}</p>
    </div>
  </div>
</template>

<script>
import { Api } from "@/Api";

export default {
  name: "Login",
  data() {
    return {
      email: "",
      password: "",
      error: ""
    };
  },
  methods: {
    async login() {
      try {
        const response = await Api.post("/users/sessions", {
          email: this.email,
          password: this.password
        });
        
        const user = response.data.user;
        localStorage.setItem("user", JSON.stringify(response.data.user));
        this.error = "";

        if (user.role === "admin") {
            this.$router.push("/admin");
        } else {
            this.$router.push("/home");
        }

      } catch (err) {
        this.error = err.response?.data?.message || "Login failed";
      }
    },
    goRegister() {
      this.$router.push("/register");
    }
  }
};
</script>

<style src="../assets/login.css"></style>