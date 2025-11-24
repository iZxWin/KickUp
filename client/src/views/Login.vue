<template>
  <div class="login-page">
    <h2>Login</h2>
    <b-form @submit.prevent="login">
      <b-form-group label="Email">
        <b-form-input v-model="email" type="email" required></b-form-input>
      </b-form-group>
      <b-form-group label="Password">
        <b-form-input v-model="password" type="password" required></b-form-input>
      </b-form-group>
      <b-button id="login-button" type="submit" variant="primary">Login</b-button>
      <p class="register-text">
        Don't have an account? 
        <b-button variant="link" @click="goRegister">Register</b-button>
      </p>
      <p class="error-message" v-if="error">{{ error }}</p>
    </b-form>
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
        const response = await Api.post('/users/login', {
          email: this.email,
          password: this.password
        });

        // Save user in localStorage
        localStorage.setItem('user', JSON.stringify(response.data.user));

        this.error = "";
        //alert(`Logged in as ${response.data.user.first_name}`);
        this.$router.push('/home');
      } catch (err) {
        console.error(err);
        this.error = err.response?.data?.message || "Login failed";
      }
    },
    goRegister() {
      alert("Register not implemented yet");
    }
  }
};
</script>

<style src="../assets/login.css" scoped></style>
