<template>
  <div class="admin-layout">
    <!-- Sidebar -->
    <aside class="sidebar">
      <div class="sidebar-header">
        <i class="fas fa-shield-alt"></i>
        <h2>Admin Panel</h2>
      </div>
      
      <nav class="sidebar-nav">
        <button 
          @click="section = 'users'" 
          :class="{ active: section === 'users' }"
          class="nav-item">
          <i class="fas fa-users"></i>
          <span>Users</span>
        </button>
        
        <button 
          @click="section = 'fields'" 
          :class="{ active: section === 'fields' }"
          class="nav-item">
          <i class="fas fa-futbol"></i>
          <span>Fields</span>
        </button>
        
        <button 
          @click="section = 'reservations'" 
          :class="{ active: section === 'reservations' }"
          class="nav-item">
          <i class="fas fa-calendar-check"></i>
          <span>Reservations</span>
        </button>
        
        <button 
          @click="section = 'payments'" 
          :class="{ active: section === 'payments' }"
          class="nav-item">
          <i class="fas fa-credit-card"></i>
          <span>Payments</span>
        </button>

        <button 
          @click="$router.push('/login')" 
          class="logout-btn-admin">
          <i class="fas fa-sign-out-alt"></i>
          <span>Logout</span>
        </button>
      </nav>
    </aside>

    <!-- Main Content -->
    <main class="main-content">
      <div class="admin-container">
        <!-- users section -->
        <div v-if="section === 'users'">
          <h2 class="section-title">
            <i class="fas fa-users"></i>
            Users Management
            <span class="total-count">{{ totalUsers }} total</span>
          </h2>

          <div class="table-container">
            <div v-if="loadingUsers && users.length === 0" class="simple-loading">
              <i class="fas fa-spinner fa-spin"></i>
            </div>

            <table v-else class="admin-table">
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
                  <td data-label="User ID">{{ u.id_user }}</td>
                  <td data-label="Email">{{ u.email }}</td>
                  <td data-label="Role">
                    <span :class="['role-badge', u.role]">
                      {{ u.role }}
                    </span>
                  </td>
                  <td data-label="First Name">{{ u.first_name }}</td>
                  <td data-label="Last Name">{{ u.last_name }}</td>
                  <td data-label="Actions">
                    <button 
                      @click="toggleUserRole(u.id_user, u.role)"
                      :class="['role-btn', u.role]"
                      :title="`Change to ${u.role === 'customer' ? 'admin' : 'customer'}`">
                      <i class="fas fa-user-shield"></i>
                      {{ u.role === 'customer' ? 'Make Admin' : 'Make Customer' }}
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>

            <div v-if="loadingUsers && users.length > 0" class="simple-loading-small">
              <i class="fas fa-spinner fa-spin"></i>
            </div>

            <!-- Intersection observer target -->
            <div ref="userScrollTrigger" class="scroll-trigger"></div>

            <!-- End of list indicator -->
            <div v-if="!hasMoreUsers && users.length > 0" class="end-indicator">
              No more users to load
            </div>
          </div>
        </div>

        <!-- fields section -->
        <div v-if="section === 'fields'">
          <h2 class="section-title">
            <i class="fas fa-futbol"></i>
            Fields Management
          </h2>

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
                <td data-label="Field ID">{{ f.id_field }}</td>
                <td data-label="Location">{{ f.location }}</td>
                <td data-label="Type">{{ f.type }}</td>
                <td data-label="Size">{{ f.size }}</td>
                <td data-label="Price">
                  <span class="price-tag">{{ f.base_price }} Kr</span>
                </td>

                <td data-label="Update Price" class="update-price-cell">
                  <div class="price-update-container">
                    <input type="number" v-model="f.newPrice" placeholder="New price" class="price-input"/>

                    <button 
                      @click="updatePrice(f.id_field, f.newPrice)"
                      class="save-btn"
                      title="Save">
                      <i class="fas fa-check"></i>
                    </button>

                    <button 
                      @click="f.newPrice = null"
                      class="cancel-btn"
                      title="Clear">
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
          <h2 class="section-title">
            <i class="fas fa-calendar-check"></i>
            Reservations Management
          </h2>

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
                <td data-label="Reservation ID">{{ r.id_reservation }}</td>
                <td data-label="User ID">{{ r.id_user }}</td>
                <td data-label="User Email">{{ getUserEmail(r.id_user) }}</td>
                <td data-label="Field ID">{{ r.id_field }}</td>
                <td data-label="Date">{{ formatDate(r.date) }}</td>
                <td data-label="Start Time">{{ r.start_time }}</td>
                <td data-label="Finish Time">{{ r.finish_time }}</td>
                <td data-label="Total Amount">
                  <span class="price-tag">{{ r.total_amount }} Kr</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- payments section -->
        <div v-if="section === 'payments'">
          <h2 class="section-title">
            <i class="fas fa-credit-card"></i>
            Payments Management
          </h2>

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
                <td data-label="Payment ID">{{ p.id_payment }}</td>
                <td data-label="Reservation ID">{{ getIdReservation(p.id_reservation) }}</td>
                <td data-label="User Email">{{ getUserEmailByPayment(p) }}</td>
                <td data-label="Amount">
                  <span class="price-tag">{{ p.amount }} Kr</span>
                </td>
                <td data-label="Method">
                  <span class="method-badge">{{ p.method }}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>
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
      payments: [],
      // Infinite scrolling state
      currentPage: 1,
      totalUsers: 0,
      hasMoreUsers: true,
      loadingUsers: false,
      userScrollObserver: null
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

    // Infinite scrolling methods
    async loadUsers(page = 1, append = false) {
      if (this.loadingUsers) return;
      
      this.loadingUsers = true;
      
      try {
        await new Promise(resolve => setTimeout(resolve, 500));
        const response = await Api.get(`/users?page=${page}&limit=5`);
        const { users, pagination } = response.data;
        
        if (append) {
          this.users = [...this.users, ...users];
        } else {
          this.users = users;
        }
        
        this.totalUsers = pagination.totalUsers;
        this.hasMoreUsers = pagination.hasNextPage;
        this.currentPage = pagination.currentPage;
        
      } catch (err) {
        console.error("Error loading users:", err);
      } finally {
        this.loadingUsers = false;
      }
    },

    async loadMoreUsers() {
      if (this.hasMoreUsers && !this.loadingUsers) {
        await this.loadUsers(this.currentPage + 1, true);
      }
    },

    setupInfiniteScroll() {
      if (this.userScrollObserver) {
        this.userScrollObserver.disconnect();
      }

      this.userScrollObserver = new IntersectionObserver(
        (entries) => {
          const target = entries[0];
          if (target.isIntersecting && this.hasMoreUsers && !this.loadingUsers) {
            this.loadMoreUsers();
          }
        },
        {
          root: null,
          rootMargin: '100px',
          threshold: 0.1
        }
      );

      // Start observing when the trigger element is available
      this.$nextTick(() => {
        if (this.$refs.userScrollTrigger) {
          this.userScrollObserver.observe(this.$refs.userScrollTrigger);
        }
      });
    },

    resetUserList() {
      this.users = [];
      this.currentPage = 1;
      this.hasMoreUsers = true;
      this.totalUsers = 0;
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
          alert("Failed to update price.");
        });
    },
    async toggleUserRole(id_user, currentRole) {
      const newRole = currentRole === 'customer' ? 'admin' : 'customer';
      
      if (!confirm(`Are you sure you want to change this user's role to ${newRole}?`)) {
        return;
      }

      try {
        await Api.put(`/users/${id_user}`, { role: newRole });
        
        // Update the user in the current list instead of reloading everything
        const userIndex = this.users.findIndex(u => u.id_user === id_user);
        if (userIndex !== -1) {
          this.users[userIndex].role = newRole;
        }
        
      } catch (err) {
        alert("Failed to update user role.");
      }
    }
  },

  watch: {
    section(newSection) {
      if (newSection === 'users') {
        this.$nextTick(() => {
          this.setupInfiniteScroll();
        });
      }
    }
  },

  async mounted() {
    try {
      // Load initial users with pagination
      await this.loadUsers(1);
      
      // Load other data normally
      this.fields = (await Api.get("/fields")).data;
      this.reservations = (await Api.get("/reservations")).data;
      this.payments = (await Api.get("/payments")).data;

      // Setup infinite scroll for users section
      if (this.section === 'users') {
        this.setupInfiniteScroll();
      }

    } catch (e) {
      console.error("Admin fetch error:", e);
    }
  },

  beforeUnmount() {
    if (this.userScrollObserver) {
      this.userScrollObserver.disconnect();
    }
  }
};
</script>

<style src="../assets/homeAdmin.css"></style>