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
        <tr v-for="r in sortedReservations" :key="r.id_reservation">
          <td>{{ getFieldLocation(r.id_field) }}</td>
          <td>{{ getFieldType(r.id_field) }}</td>
          <td>{{ getFieldSize(r.id_field) }}</td>
          <td>{{ formatDate(r.date) }}</td>
          <td>{{ r.start_time }}</td>
          <td>{{ r.finish_time }}</td>
          <td>{{ getAmount(r.id_reservation) }}</td>
          <td>
            <button 
              @click="cancelReservation(r.id_reservation)"
              class="cancel-btn"
              title="Cancel reservation">
              <i class="fas fa-times"></i>
              Cancel
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { Api } from "@/Api";

export default {
  name: "Reservations",

  data() {
    return {
      reservations: [],
      fields: [],
      payments: []
    };
  },

  computed: {
    sortedReservations() {
      return [...this.reservations].sort((a, b) => {
        return new Date(a.date) - new Date(b.date);
      });
    }
  },

  methods: {
    formatDate(date) {
      return new Date(date).toLocaleDateString();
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
    cancelReservation(id_reservation) {
      if (!confirm("Are you sure you want to cancel this reservation?")) {
        return;
      }

      Api.delete(`/reservations/${id_reservation}`)
        .then(() => {
          return Api.get("/reservations");
        })
        .then(response => {
          this.reservations = response.data;
        })
        .catch(err => {
          console.error("Error canceling reservation:", err);
          alert("Failed to cancel reservation.");
        });
    }
  },

  async mounted() {
    try {
      this.reservations = (await Api.get("/reservations")).data;
      this.fields = (await Api.get("/fields")).data;
      this.payments = (await Api.get("/payments")).data;
    } catch (e) {
      console.error("Reservations fetch error:", e);
    }
  }
};
</script>

<style src ="../assets/Reservations.css"></style>