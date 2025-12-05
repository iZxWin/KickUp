<template>
  <div>
    <div class="stadium-banner">
      <img src="/stadium5.png" alt="Stadium" class="stadium-image" />
      <div class="banner-text">Your next match starts here</div>
      <div class ="banner-subtext">search and book your field in just a few clicks!</div>
    </div>
  
    <div class= "calendar-container">
      <!-- Leo is implementing this -->
      <p>Calender Placeholder</p>
    </div>
  
    <div class="fields-container">
      <h2 class="search-results-title">Search results for Friday, 5 December</h2>
      <div class="field-card">
        <!-- Left Section -->
        <div class="field-left">
          <img src="/field1.webp" alt="Field-1" class="field-image" />
          <div class="field-details">
            <p class="field-title">Heden, Göteborg</p>
            <p class="field-detail">Type: Grass</p>
            <p class="field-detail">Size: 7-7</p>
            <p class="field-location">
              <i class="fa-solid fa-location-dot"></i>
              Heden 1
            </p>
          </div>
        </div>
        
        <!-- Right Section -->
        <div class="field-right">
          <h4 class="timeslots-title">Available Time Slots</h4>
          <div class="timeslots-grid">
            <button class="timeslot-btn" :class="{ selected: selectedSlot === '12:00-13:00' }" @click="selectSlot('12:00-13:00')">12:00 - 13:00</button>
            <button class="timeslot-btn" :class="{ selected: selectedSlot === '14:00-15:00' }" @click="selectSlot('14:00-15:00')">14:00 - 15:00</button>
            <button class="timeslot-btn" :class="{ selected: selectedSlot === '15:00-16:00' }" @click="selectSlot('15:00-16:00')">15:00 - 16:00</button>
            <button class="timeslot-btn" :class="{ selected: selectedSlot === '16:00-17:00' }" @click="selectSlot('16:00-17:00')">16:00 - 17:00</button>
            <button class="timeslot-btn" :class="{ selected: selectedSlot === '17:00-18:00' }" @click="selectSlot('17:00-18:00')">17:00 - 18:00</button>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
// @ is an alias to /src
import { Api } from '@/Api'

export default {
  name: 'home',
  data() {
    return {
      message: 'none',
      selectedSlot: null
    }
  },
  methods: {
    selectSlot(slot) {
      this.selectedSlot = slot;
    }
  }
}
</script>

<style>
.stadium-banner {
  position: relative;
  width: 100%;
  height: 55vh;
  overflow: visible;
  margin-bottom: 0;
}

.stadium-image {
  width: 100%;
  height: 80%;
  object-fit: cover;  
  object-position: center;
}

.banner-text {
  position: absolute;
  top: 30%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  font-size: 4rem;
  font-weight: bold;
  text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.8);
  text-align: center;
  width: 100%;
  padding: 0 20px;
}

.banner-subtext {
  position: absolute;
  top: 45%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  font-size: 1.5rem;
  font-weight: bold;
  text-shadow: 2px 2px 8px rgba(0, 0, 0, 0.8);
  text-align: center;
  width: 100%;
  padding: 0 20px;
}
</style>

<style src="../assets/home.css">

.calendar-container {
  width: 85%;
  max-width: 1200px;
  height: 350px;
  margin: -120px auto 3rem auto;
  background-color: white;
  border: 2px solid #e0e0e0;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  padding: 20px;
  position: relative;
  z-index: 10;
}

.fields-container {
  width: 95%;
  max-width: 100%;
  margin: 0 auto;
  padding: 2rem;
}

.search-results-title {
  font-size: 1.2rem;
  font-weight: 600;
  color: #4f4e4e;
  margin-bottom: 1rem;
  text-align: left;
  padding-left: 1rem;
}

.field-card {
  display: flex;
  background: white;
  border: 2px solid #e0e0e0;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  margin-bottom: 1.5rem;
  overflow: hidden;
}

.field-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}

/* Left Section */
.field-left {
  flex: 1;
  padding: 1rem;
  display: flex;
  flex-direction: column;
}

.field-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 1rem;
}

.field-details {
  padding: 0;
  text-align: left;
}

.field-title {
  font-size: 1.1rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 0.5rem;
}

.field-detail {
  font-size: 0.85rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 0.3rem;
}

.field-location {
  font-size: 0.85rem;
  color: #22c55e;
  margin-top: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-weight: 600;
}

.field-location i {
  font-size: 1rem;
}

/* Right Section */
.field-right {
  flex: 1;
  padding: 1rem;
  background-color: #fafafa;
  border-left: 2px solid #e0e0e0;
}

.timeslots-title {
  font-size: 1rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 0.7rem;
}

.timeslots-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.6rem;
}

.timeslot-btn {
  padding: 0.5rem 0.8rem;
  border: 2px solid #22c55e;
  background-color: white;
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.8rem;
  font-weight: 500;
  color: #22c55e;
  transition: all 0.3s ease;
}

.timeslot-btn:hover {
  border-color: #22c55e;
  background-color: #f0fdf4;
  color: #22c55e;
  transform: translateY(-2px);
}

.timeslot-btn.selected {
  background-color: #22c55e;
  border-color: #22c55e;
  color: white;
}

.timeslot-btn:active {
  transform: translateY(0);
}

</style>
