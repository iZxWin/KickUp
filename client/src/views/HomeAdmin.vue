<template>
  <div class="admin-container">

    <h1 class="title">Admin Dashboard</h1>

    <!-- nav buttons -->
    <div class="admin-nav">
      <button @click="section = 'users'">Users</button>
      <button @click="section = 'fields'">Fields</button>
      <button @click="section = 'reservations'">Reservations</button>
      <button @click="section = 'payments'">Payments</button>
    </div>

    <hr />

    <!-- users section -->
    <div v-if="section === 'users'">
      <h2 class="section-title">Users</h2>

      <table class="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Email</th>
            <th>Role</th>
            <th>Name</th>
            <th>Lastname</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="u in users" :key="u.id_user">
            <td>{{ u.id_user }}</td>
            <td>{{ u.email }}</td>
            <td>{{ u.role }}</td>
            <td>{{ u.first_name }}</td>
            <td>{{ u.last_name }}</td>
            <td>
              <button 
                @click="toggleUserRole(u.id_user, u.role)"
                class="role-btn"
                :title="`Change to ${u.role === 'customer' ? 'admin' : 'customer'}`">
                <i class="fas fa-user-shield"></i>
                {{ u.role === 'customer' ? 'Make Admin' : 'Make Customer' }}
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- fields section -->
    <div v-if="section === 'fields'">
      <h2 class="section-title">Fields</h2>

      <table class="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Location</th>
            <th>Type</th>
            <th>Size</th>
            <th>Price</th>
            <th>Update Price</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="f in fields" :key="f.id_field">
            <td>{{ f.id_field }}</td>
            <td>{{ f.location }}</td>
            <td>{{ f.type }}</td>
            <td>{{ f.size }}</td>
            <td>{{ f.base_price }} Kr</td>

            <td class="update-price-cell">
              <div class="price-update-container">

                <input type="number" v-model="f.newPrice" placeholder="New price"class="price-input"/>

                <button 
                  @click="updatePrice(f.id_field, f.newPrice)"
                  class="save-btn"
                  title="Save" >
                  <i class="fas fa-check"></i>
                </button>

                <button 
                  @click="f.newPrice = null"
                  class="cancel-btn"
                  title="Clear" >
                  <i class="fas fa-times"></i>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- reservations section -->
    <div v-if="section === 'reservations'">
      <h2 class="section-title">Reservations</h2>

      <table class="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>User ID</th>
            <th>User Email</th>
            <th>Field ID</th>
            <th>Date</th>
            <th>Start</th>
            <th>Finish</th>
            <th>Total</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="r in reservations" :key="r.id_reservation">
            <td>{{ r.id_reservation }}</td>
            <td>{{ r.id_user }}</td>
            <td>{{ getUserEmail(r.id_user) }}</td>
            <td>{{ r.id_field }}</td>
            <td>{{ formatDate(r.date) }}</td>
            <td>{{ r.start_time }}</td>
            <td>{{ r.finish_time }}</td>
            <td>{{ r.total_amount }} Kr</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- payments section -->
    <div v-if="section === 'payments'">
      <h2 class="section-title">Payments</h2>

      <table class="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Reservation ID</th>
            <th>User Email</th>
            <th>Amount</th>
            <th>Method</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="p in payments" :key="p.id_payment">
            <td>{{ p.id_payment }}</td>
            <td>{{ getIdReservation(p.id_reservation) }}</td>
            <td>{{ getUserEmailByPayment(p) }}</td>
            <td>{{ p.amount }} Kr</td>
            <td>{{p.method}}</td>
          </tr>
        </tbody>
      </table>
    </div>

  </div>
</template>

<script>
import { Api } from "@/Api";

export default {
  name: "AdminHome",

  data() {
    return {
      section: "users",
      users: [],
      fields: [],
      reservations: [],
      payments: []
    };
  },

  methods: {
    formatDate(date) {
      return new Date(date).toLocaleDateString();
    },
    getUserEmail(id) {
      const u = this.users.find(u => u.id_user === id);
      return u ? u.email : "N/A";
    },
    getIdReservation(id) {
      const r = this.reservations.find(r => r.id_reservation === id);
      return r ? r.id_reservation : "N/A";
    },
    getUserEmailByPayment(p) {
      const r = this.reservations.find(r => r.id_reservation === p.id_reservation);
      if (r) {
        const u = this.users.find(u => u.id_user === r.id_user);
        return u ? u.email : "N/A";
      }
      return "N/A";
    },
    updatePrice(id_field, newPrice) {
      if (!newPrice || isNaN(newPrice) || newPrice <= 0) {
        alert("Please enter a valid price.");
        return;
      }

      Api.put(`/fields/${id_field}`, { base_price: newPrice })
        .then(() => {
          // Refresh fields data
          return Api.get("/fields");
        })
        .then(response => {
          this.fields = response.data.map(field => ({
            ...field,
            newPrice: null
          }));
        })
        .catch(err => {
          console.error("Error updating price:", err);
          alert("Failed to update price.");
        });
    },
    toggleUserRole(id_user, currentRole) {
      const newRole = currentRole === 'customer' ? 'admin' : 'customer';
      
      if (!confirm(`Are you sure you want to change this user's role to ${newRole}?`)) {
        return;
      }

      Api.put(`/users/${id_user}`, { role: newRole })
        .then(() => {
          // Refresh users data
          return Api.get("/users");
        })
        .then(response => {
          this.users = response.data;
        })
        .catch(err => {
          console.error("Error updating user role:", err);
          alert("Failed to update user role.");
        });
    }
  },

  async mounted() {
    try {
      this.users = (await Api.get("/users")).data;
      this.fields = (await Api.get("/fields")).data;
      this.reservations = (await Api.get("/reservations")).data;
      this.payments = (await Api.get("/payments")).data;

    } catch (e) {
      console.error("Admin fetch error:", e);
    }
  }
};
</script>

<style src="../assets/homeAdmin.css"></style>
