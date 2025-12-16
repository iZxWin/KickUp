<template>
  <div class="reservations-container">
    <h2>My Reservations</h2>
    
    <table class="reservations-table">
      <thead>
        <tr>
          <th>Location</th>
          <th>Type</th>
          <th>Size</th>
          <th>Date</th>
          <th>Start time</th>
          <th>Finish time</th>
          <th>Amount</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        <tr v-if="loading" class="loading-row">
          <td colspan="8">
            <div class="loading-spinner">
              <i class="fas fa-spinner fa-spin"></i>
              Loading reservations...
            </div>
          </td>
        </tr>
        <tr v-else-if="sortedReservations.length === 0" class="loading-row">
          <td colspan="8">
            <div class="no-reservations">
              <i class="fas fa-calendar-times"></i>
              You don't have any reservations yet.
            </div>
          </td>
        </tr>
        <tr v-else v-for="r in sortedReservations" :key="r.id_reservation">
          <td data-label="Location">{{ getFieldLocation(r.id_field) }}</td>
          <td data-label="Type">{{ getFieldType(r.id_field) }}</td>
          <td data-label="Size">{{ getFieldSize(r.id_field) }}</td>
          <td data-label="Date">{{ formatDate(r.date) }}</td>
          <td data-label="Start time">{{ r.start_time }}</td>
          <td data-label="Finish time">{{ r.finish_time }}</td>
          <td data-label="Amount">{{ getAmount(r.id_reservation) }}</td>
          <td data-label="Actions">
            <button 
              v-if="r._links && r._links.cancel"
              @click="cancelReservation(r)"
              class="cancel-reservation-btn"
              title="Cancel reservation">
              <i class="fas fa-times"></i>
              Cancel
            </button>
            <span v-else class="cannot-cancel">Cannot cancel</span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { Api } from "@/Api";
import Swal from "sweetalert2";

export default {
  name: "Reservations",

  data() {
    return {
      reservations: [],
      fields: [],
      payments: [],
      loading: true
    };
  },

  computed: {
    sortedReservations() {
      if (!this.reservations || this.reservations.length === 0) {
        return [];
      }
      
      return [...this.reservations].sort((a, b) => {

        const dateA = new Date(a.date);
        const dateB = new Date(b.date);
        
        // If dates are the same, sort by start time
        if (dateA.getTime() === dateB.getTime()) {
          const timeA = a.start_time.split(':').map(Number);
          const timeB = b.start_time.split(':').map(Number);
          const minutesA = timeA[0] * 60 + timeA[1];
          const minutesB = timeB[0] * 60 + timeB[1];
          return minutesA - minutesB; // Ascending by time
        }
        
        // Sort by date ascending (oldest first)
        return dateA - dateB;
      });
    }
  },

  methods: {
    formatDate(date) {
      const d = new Date(date);
      const day = String(d.getDate()).padStart(2, '0');
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const year = d.getFullYear();
      return `${day}/${month}/${year}`;
    },
    getFieldLocation(id_field) {
      const field = this.fields.find(f => f.id_field === id_field);
      return field ? field.location : "N/A";
    },
    getFieldType(id_field) {
      const field = this.fields.find(f => f.id_field === id_field);
      return field ? field.type : "N/A";
    },
    getFieldSize(id_field) {
      const field = this.fields.find(f => f.id_field === id_field);
      return field ? field.size : "N/A";
    },
    getAmount(id_reservation) {
      const payment = this.payments.find(p => p.id_reservation === id_reservation);
      return payment ? `${payment.amount} Kr` : "N/A";
    },
    async cancelReservation(reservation) {
       const result = await Swal.fire({
          title: 'Delete Reservation',
          html: 'Are you sure you want to delete your reservation?',
          showCancelButton: true,
          confirmButtonText: 'Yes, delete it!',
          confirmButtonColor: '#22c55e',
          cancelButtonText: 'Cancel',
          cancelButtonColor: '#ef4444'
        });
        if (!result.isConfirmed) {
          return;
        }

      // Use HATEOAS link instead of hardcoded URL
      Api.delete(reservation._links.cancel.href)
        .then(() => {
          // Get the current user to filter reservations
          const userData = localStorage.getItem('user');
          const user = JSON.parse(userData);
          const userId = user.id_user;
          
          return Api.get(`/reservations?user_id=${userId}`);
        })
        .then(response => {
          this.reservations = response.data;
        })
        .catch(err => {
          alert("Failed to cancel reservation.");
        });
    }
  },

  async mounted() {
    try {
      // Get the current user from localStorage
      const userData = localStorage.getItem('user');
      if (!userData) {
        alert('No user data found. Please log in again.');
        this.$router.push('/login');
        return;
      }
      
      const user = JSON.parse(userData);
      const userId = user.id_user;
      
      if (!userId) {
        alert('Invalid user data. Please log in again.');
        this.$router.push('/login');
        return;
      }
      
      // Fetch only the reservations for the current user
      const reservationsResponse = await Api.get(`/reservations?user_id=${userId}`);
      this.reservations = reservationsResponse.data;
      
      this.fields = (await Api.get("/fields")).data;
      this.payments = (await Api.get("/payments")).data;
    } catch (e) {
      alert('Error loading reservations. Please try again.');
    } finally {
      this.loading = false;
    }
  }
};
</script>

<style src ="../assets/Reservations.css"></style>