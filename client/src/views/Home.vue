<template>
  <div>
    <div class="stadium-banner">
      <img src="/stadium5.png" alt="Stadium" class="stadium-image" />
      <div class="banner-text">Your next match starts here</div>
      <div class="banner-subtext">search and book your field in just a few clicks!</div>
    </div>

    <div class="calendar-container">
      <h2>Find a Field</h2>

      <div class="filter-inputs simplified">
        <select v-model="location">
          <option value="">Any Location</option>
          <option value="Heden 1">Heden 1</option>
          <option value="Heden 2">Heden 2</option>
          <option value="Heden 3">Heden 3</option>
          <option value="Inlag 1">Inlag 1</option>
          <option value="Inlag 2">Inlag 2</option>
          <option value="Inlag 3">Inlag 3</option>
        </select>

        <select v-model="size">
          <option value="">Any Size</option>
          <option value="football_5">5 vs 5</option>
          <option value="football_7">7 vs 7</option>
          <option value="football_11">11 vs 11</option>
        </select>

        <select v-model="type">
          <option value="">Any Surface</option>
          <option value="synthetic">Synthetic Grass</option>
          <option value="grass">Natural Grass</option>
        </select>
      </div>

      <div class="calendar-widget">
        <div class="calendar-header">
          <button @click="prevMonth">&lt;</button>
          <h3>{{ currentMonthYear }}</h3>
          <button @click="nextMonth">&gt;</button>
        </div>

        <div class="days-of-week">
          <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
        </div>

        <div class="days-grid">
          <div 
            v-for="(day, index) in calendarDays" 
            :key="index"
            :class="['day-cell', { 'is-selected': isSelected(day), 'is-disabled': !day || isPastDay(day) }]"
            @click="selectDate(day)"
          >
            {{ day ? day.getDate() : '' }}
          </div>
        </div>
      </div>
      
      <button class="search-button" @click="handleSearch">Search Fields</button>
    </div>

    <div v-if="searchResults.length > 0" class="fields-container">
      <h3 class="search-results-title">Results for {{ formatSelectedDate(selectedDate) }}</h3>
      
      <div v-for="field in searchResults" :key="field.id_field" class="field-card">
        <div class="field-left">
          <img src="/field1.webp" alt="Field Image" class="field-image">
          <div class="field-details">
            <p class="field-title">{{ field.name }}</p>
            <p class="field-location">
               <i class="fas fa-map-marker-alt"></i> {{ field.location }}
            </p>
            <p class="field-detail">Type: {{ field.type }}</p>
            <p class="field-detail">Size: {{ formatSizeDisplay(field.size) }}</p>
            <p class="field-detail">Price: {{ field.base_price }} Kr</p>
          </div>
        </div>
        
        <div class="field-right">
          <h4 class="timeslots-title">Available Time Slots</h4>
          <div class="timeslots-grid">
            <button class="timeslot-btn" :class="{ selected: selectedFieldId === field.id_field && selectedTimeSlot === '12:00-13:00' }" @click="selectSlot(field.id_field, '12:00-13:00')">12:00 - 13:00</button>
            <button class="timeslot-btn" :class="{ selected: selectedFieldId === field.id_field && selectedTimeSlot === '14:00-15:00' }" @click="selectSlot(field.id_field, '14:00-15:00')">14:00 - 15:00</button>
            <button class="timeslot-btn" :class="{ selected: selectedFieldId === field.id_field && selectedTimeSlot === '15:00-16:00' }" @click="selectSlot(field.id_field, '15:00-16:00')">15:00 - 16:00</button>
            <button class="timeslot-btn" :class="{ selected: selectedFieldId === field.id_field && selectedTimeSlot === '16:00-17:00' }" @click="selectSlot(field.id_field, '16:00-17:00')">16:00 - 17:00</button>
            <button class="timeslot-btn" :class="{ selected: selectedFieldId === field.id_field && selectedTimeSlot === '17:00-18:00' }" @click="selectSlot(field.id_field, '17:00-18:00')">17:00 - 18:00</button>
          </div>
          <button class="reserve-button" @click="reserveField(field, selectedFieldId === field.id_field ? selectedTimeSlot : null)">Reserve Selected Slot</button>
        </div>
      </div>
    </div>
    
    <div v-else-if="searchAttempted" class="fields-container">
      <h3 class="search-results-title">No fields found.</h3>
      <p style="padding-left: 1rem;">Try changing your location, size, or date.</p>
    </div>

    <!-- Payment Modal -->
    <PaymentModal 
      :isVisible="showPaymentModal"
      :reservationData="pendingReservation"
      @close="closePaymentModal"
      @payment-success="handlePaymentSuccess"
    />

  </div>
</template>

<script>
import { Api } from '@/Api'
import PaymentModal from '@/views/PaymentModal.vue'
import Swal from 'sweetalert2';

export default {
  name: 'home',
  components: {
    PaymentModal
  },
  data() {
    return {
      // Filter State
      location: '',
      type: '', 
      size: '',

      // Calendar State
      selectedDate: null, 
      currentDate: new Date(),
      calendarDays: [],
      today: new Date(), 

      // Search Results
      searchResults: [], 
      searchAttempted: false,

      // Global selection - only one slot can be selected at a time
      selectedFieldId: null,
      selectedTimeSlot: null,

      // Payment Modal State
      showPaymentModal: false,
      pendingReservation: {}
    }
  },
  
  computed: {
    currentMonthYear() {
        return this.currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    }
  },

  methods: {

    showSuccessToast(message) {
      Swal.fire({
        position: 'center',
        icon: 'success',
        title: message,
        showConfirmButton: false,
        timer: 2000
      });
    },

    showWarningToast(message) {
      Swal.fire({
        position: 'center',
        icon: 'warning',
        title: message,
        showConfirmButton: false,
        timer: 2000
      });
    },

    selectSlot(fieldId, slot) {
        // Clear any previous selection and set new one
        this.selectedFieldId = fieldId;
        this.selectedTimeSlot = slot;
    },

    // --- Calendar Logic ---
    generateCalendarDays() {
        this.calendarDays = [];
        const date = this.currentDate;
        
        const firstDayOfMonth = new Date(date.getFullYear(), date.getMonth(), 1);
        const startDay = firstDayOfMonth.getDay(); 
        const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
        
        for (let i = 0; i < startDay; i++) {
            this.calendarDays.push(null);
        }
        
        for (let day = 1; day <= lastDay; day++) {
            this.calendarDays.push(new Date(date.getFullYear(), date.getMonth(), day));
        }
    },
    
    prevMonth() {
        if (this.currentDate.getMonth() <= this.today.getMonth() && this.currentDate.getFullYear() <= this.today.getFullYear()) {
            return;
        }
        this.currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() - 1, 1);
        this.generateCalendarDays();
    },
    
    nextMonth() {
        this.currentDate = new Date(this.currentDate.getFullYear(), this.currentDate.getMonth() + 1, 1);
        this.generateCalendarDays();
    },
    
    isPastDay(day) {
        if (!day) return false;
        const todayNoTime = new Date(this.today.getFullYear(), this.today.getMonth(), this.today.getDate());
        return day < todayNoTime;
    },

    selectDate(day) {
        if (day && !this.isPastDay(day)) {
            this.selectedDate = day; 
        }
    },
    
    isSelected(day) {
        if (!day || !this.selectedDate) return false;
        return day.toDateString() === this.selectedDate.toDateString();
    },

    // --- Formatting Helpers ---
    formatDateForApi(date) {
        if (!date) return '';
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    },
    
    formatSelectedDate(date) {
        if (!date) return 'a selected date';
        return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
    },

    formatSizeDisplay(sizeString) {
        if (sizeString === 'football_5') return '5 vs 5';
        if (sizeString === 'football_7') return '7 vs 7';
        if (sizeString === 'football_11') return '11 vs 11';
        return sizeString;
    },
    
    // --- API Interaction ---
    async handleSearch() {
        this.searchAttempted = true;
        this.searchResults = []; 
        // Clear all previous slot selections when doing a new search
        this.selectedFieldId = null;
        this.selectedTimeSlot = null;

        if (!this.selectedDate) {
            this.showWarningToast('Please select a date first!');
            return;
        }

        const queryParams = new URLSearchParams({
            date: this.formatDateForApi(this.selectedDate),
            location: this.location,
            type: this.type,
            size: this.size
        }).toString();

        try {
            const response = await Api.get(`/fields?${queryParams}`);
            this.searchResults = response.data; 
        } catch (error) {
            console.error('Error fetching fields:', error);
        }
    },

    // --- Reservation Logic ---
    async reserveField(field, timeSlotRange) {
        if (!timeSlotRange) {
            this.showWarningToast('Please select a time slot first!');
            return;
        }

        // Get the user ID from localStorage
        const userData = localStorage.getItem('user');
        if (!userData) {
            alert('Please log in to make a reservation.');
            this.$router.push('/login');
            return;
        }

        const user = JSON.parse(userData);
        const userId = user.id_user;

        const result = await Swal.fire({
          title: 'Confirm Reservation',
          html: `Do you want to book field <b>${field.location}</b> during <b>${timeSlotRange}</b> for <b>${field.base_price} Kr</b>?`,
          icon: 'question',
          showCancelButton: true,
          confirmButtonText: 'Yes, book it!',
          confirmButtonColor: '#22c55e',
          cancelButtonText: 'Cancel',
          cancelButtonColor: '#ef4444'
        });
        
        if (!result.isConfirmed) {
          return;
        }

        // Check for conflicts before showing payment modal
        const [start, end] = timeSlotRange.split('-');
        const hasConflict = await this.checkReservationConflict(
            field.id_field,
            this.formatDateForApi(this.selectedDate),
            start.trim(),
            end.trim()
        );

        if (hasConflict) {
            Swal.fire({
                title: 'Time Slot Unavailable',
                text: 'Sorry, this time slot was just booked by someone else. Please select another time.',
                icon: 'error',
                confirmButtonText: 'OK',
                confirmButtonColor: '#ef4444'
            });
            // Refresh search results to show updated availability
            this.handleSearch();
            return;
        }

        // Prepare reservation data before payment
        this.pendingReservation = {
            fieldId: field.id_field,
            fieldName: field.name,
            location: field.location,
            date: this.formatSelectedDate(this.selectedDate),
            timeSlot: timeSlotRange,
            totalAmount: field.base_price || 500,
            userId: userId,
            apiDate: this.formatDateForApi(this.selectedDate),
            startTime: start.trim(),
            finishTime: end.trim()
        };

        // Show payment modal
        this.showPaymentModal = true;
    },

    async checkReservationConflict(fieldId, date, startTime, finishTime) {
        try {
            // Normalize time format to HH:MM for comparison
            const normalizeTime = (time) => {
                if (!time) return '';
                return time.substring(0, 5);
            };

            const newStart = normalizeTime(startTime);
            const newFinish = normalizeTime(finishTime);
            
            // Get all reservations to check for conflicts
            const response = await Api.get('/reservations');
            const reservations = response.data;

            // Filter reservations for the same field and date
            const sameFieldAndDate = reservations.filter(r => {
                // Normalize both dates to YYYY-MM-DD format for comparison
                let reservationDate;
                if (typeof r.date === 'string') {
                    // If it's a string, extract just the date part
                    reservationDate = r.date.substring(0, 10);
                } else {
                    // If it's a Date object, convert to YYYY-MM-DD
                    const d = new Date(r.date);
                    reservationDate = d.toISOString().substring(0, 10);
                }
                
                return r.id_field === fieldId && reservationDate === date;
            });

            // Check if there's any conflict with existing reservations
            const conflict = sameFieldAndDate.find(reservation => {
                const existingStart = normalizeTime(reservation.start_time);
                const existingFinish = normalizeTime(reservation.finish_time);

                // Check for time overlaps
                // New booking starts during an existing booking
                if (newStart >= existingStart && newStart < existingFinish) {
                    return true;
                }

                // New booking ends during an existing booking
                if (newFinish > existingStart && newFinish <= existingFinish) {
                    return true;
                }

                // New booking completely surrounds an existing booking
                if (newStart <= existingStart && newFinish >= existingFinish) {
                    return true;
                }

                return false;
            });

            return !!conflict;
        } catch (error) {
            console.error('Error checking for reservation conflicts:', error);
            // In case of error, return false to allow the request to proceed
            // The server will handle the validation
            return false;
        }
    },

    closePaymentModal() {
        this.showPaymentModal = false;
        this.pendingReservation = {};
        // Clear selections when modal is closed without payment
        this.selectedFieldId = null;
        this.selectedTimeSlot = null;
    },

    async handlePaymentSuccess(paymentDetails) {
        // Store reservation data locally in case modal closes
        const reservation = paymentDetails.reservationData || this.pendingReservation;
        
        try {
            // First, create the reservation
            const reservationPayload = {
                id_user: reservation.userId,
                date: reservation.apiDate,
                start_time: reservation.startTime,
                finish_time: reservation.finishTime,
                total_amount: reservation.totalAmount
            };
            
            const reservationResponse = await Api.post(`/fields/${reservation.fieldId}/reservations`, reservationPayload);
            const reservationId = reservationResponse.data.id_reservation;
            
            // Then, process the payment
            const methodMap = {
                'credit': 'credit_card',
                'debit': 'debit_card', 
                'apple': 'apple_pay'
            };
            
            const paymentPayload = {
                id_reservation: reservationId,
                amount: reservation.totalAmount,
                method: methodMap[paymentDetails.method]
            };
            
            await Api.post('/payments/pay', paymentPayload);
            
            // Close modal only after successful payment
            this.closePaymentModal();
            
            this.showSuccessToast('Payment successful! Your reservation has been confirmed.');
            
            // Clear selections and refresh
            this.selectedFieldId = null;
            this.selectedTimeSlot = null;
            this.handleSearch();

        } catch (error) {
            
            // Close modal on error too
            this.closePaymentModal();
            
            if (error.response) {
                if (error.response.status === 409) {
                    alert('Sorry, this time slot was just booked by someone else. Please select another time.');
                } else if (error.response.status === 404) {
                    alert('Reservation not found. Please try making a new reservation.');
                } else {
                    alert(`Error: ${error.response.data.message || 'An error occurred while processing your reservation.'}`);
                }
            } else {
                alert('Network error. Please check your connection and try again.');
            }
            this.handleSearch();
        }
    }
  },
  
  mounted() {
    this.generateCalendarDays();
    
    // Check if user is logged in
    const userData = localStorage.getItem('user');
    if (!userData) {
      this.$router.push('/login');
    }
  }
}
</script>

<style src="../assets/home.css"></style>