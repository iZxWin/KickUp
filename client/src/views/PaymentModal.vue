<template>
  <div v-if="isVisible" class="payment-modal-overlay" @click="closeModal">
    <div class="payment-modal" @click.stop>
      <div class="payment-header">
        <h2>Complete Your Payment</h2>
        <button class="close-btn" @click="closeModal">&times;</button>
      </div>
      
      <div class="payment-content">
        <!-- Reservation Summary -->
        <div class="reservation-summary">
          <h3>Reservation Details</h3>
          <div class="summary-item">
            <span>Field:</span>
            <span>{{ reservationData.fieldName }}</span>
          </div>
          <div class="summary-item">
            <span>Location:</span>
            <span>{{ reservationData.location }}</span>
          </div>
          <div class="summary-item">
            <span>Date:</span>
            <span>{{ reservationData.date }}</span>
          </div>
          <div class="summary-item">
            <span>Time:</span>
            <span>{{ reservationData.timeSlot }}</span>
          </div>
          <div class="summary-item total">
            <span>Total Amount:</span>
            <span>{{ reservationData.totalAmount }} Kr</span>
          </div>
        </div>

        <!-- Payment Method Selection -->
        <div class="payment-method">
          <h3>Payment Method</h3>
          <div class="payment-options">
            <label class="payment-option">
              <input type="radio" v-model="selectedPaymentMethod" value="credit" />
              <span class="option-content">
                <i class="fas fa-credit-card"></i>
                Credit Card
              </span>
            </label>
            <label class="payment-option">
              <input type="radio" v-model="selectedPaymentMethod" value="debit" />
              <span class="option-content">
                <i class="fas fa-credit-card"></i>
                Debit Card
              </span>
            </label>
            <label class="payment-option">
              <input type="radio" v-model="selectedPaymentMethod" value="apple" />
              <span class="option-content">
                <i class="fab fa-apple"></i>
                Apple Pay
              </span>
            </label>
          </div>
        </div>

        <!-- Card Details (shown for all payment methods) -->
        <div class="card-details">
          <h3>Card Information</h3>
          <div class="form-group">
            <label>Card Number</label>
            <input type="text" 
              v-model="cardDetails.number" 
              placeholder="1234 5678 9012 3456"
              @input="formatCardNumber"
              maxlength="19"
            />
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Expiry Date</label>
              <input type="text" 
                v-model="cardDetails.expiry" 
                placeholder="MM/YY"
                @input="formatExpiry"
                maxlength="5"
              />
            </div>
            <div class="form-group">
              <label>CVV</label>
              <input type="text" 
                v-model="cardDetails.cvv" 
                placeholder="123"
                maxlength="4"
              />
            </div>
          </div>
          <div class="form-group">
            <label>Cardholder Name</label>
            <input 
              type="text" 
              v-model="cardDetails.name" 
              placeholder="John Doe"
            />
          </div>
        </div>
      </div>

      <div class="payment-actions">
        <button class="cancel-btn-payment" @click="closeModal">Cancel</button>
        <button 
          class="pay-btn" 
          @click="processPayment"
          :disabled="!isPaymentValid || isProcessing"
        >
          <span v-if="isProcessing">Processing...</span>
          <span v-else>Pay {{ reservationData.totalAmount }} Kr</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { Api } from '@/Api'

export default {
  name: 'PaymentModal',
  props: {
    isVisible: {
      type: Boolean,
      default: false
    },
    reservationData: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      selectedPaymentMethod: 'credit',
      isProcessing: false,
      cardDetails: {
        number: '',
        expiry: '',
        cvv: '',
        name: ''
      }
    }
  },
  computed: {
    isPaymentValid() {
      // Remove spaces from card number for validation
      const cardNumberDigits = this.cardDetails.number.replace(/\s/g, '');
      return cardNumberDigits.length >= 16 && 
             this.cardDetails.expiry.length === 5 && 
             this.cardDetails.cvv.length >= 3 && 
             this.cardDetails.name.trim().length > 0;
    }
  },
  methods: {
    closeModal() {
      this.$emit('close');
      this.resetForm();
    },
    
    resetForm() {
      this.selectedPaymentMethod = 'credit';
      this.cardDetails = {
        number: '',
        expiry: '',
        cvv: '',
        name: ''
      };
      this.isProcessing = false;
    },

    formatCardNumber() {
      let value = this.cardDetails.number.replace(/\s/g, '');
      let formattedValue = value.replace(/(.{4})/g, '$1 ').trim();
      this.cardDetails.number = formattedValue;
    },

    formatExpiry() {
      let value = this.cardDetails.expiry.replace(/\D/g, '');
      if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
      }
      this.cardDetails.expiry = value;
    },

    processPayment() {
      this.isProcessing = true;
      
      // Emit success event with payment method and reservation data
      // The actual API call is handled by the parent component
      // Don't close modal here - let parent close it after successful payment
      this.$emit('payment-success', {
        method: this.selectedPaymentMethod,
        amount: this.reservationData.totalAmount,
        reservationData: { ...this.reservationData }
      });
    }
  }
    
}
</script>

<style src="../assets/paymentModal.css"></style>