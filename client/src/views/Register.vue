<template> 
    <div class = 'register-title'>
        <h2>Fill in your information below!</h2>
        
        <!--boxes to input user's information-->
        <div class = 'input-group'>
            <input type="text", v-model="email" placeholder="Email"></input>
            <input type="text", v-model="first_name" placeholder="First_name"/>
            <input type="text", v-model="last_name" placeholder="Last_name"/>
            <input type="password", v-model="password" placeholder="Password"/>


        </div>

        <button class = 'register-btn' @click="register"> Register </button>

        <p class="error" v-if="error"> {{ error }}</p>
    </div>

</template>

<script>
import {Api} from "@/Api";

export default{
    name: "Register",
    data(){
        return {
            email: "",
            first_name: "",
            last_name: "",
            password: "",
            error: ""
        };
    },
    methods: {
        async register() {
            try{
                const response = await Api.post("/users/register", {
                    email: this.email,
                    first_name: this.first_name,
                    last_name: this.last_name,
                    password: this.password
                });
                this.error="";
                this.$router.push("/login");
            } catch (err) {
                this.error = err.response?.data?.message || "Register failed";
            }
        }
    }
};

</script>

<style src="../assets/register.css"></style>