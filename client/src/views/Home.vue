<template>
  <div>
    <div class="stadium-banner">
      <img src="/stadium5.png" alt="Stadium" class="stadium-image" />
      <div class="banner-text">Your next match starts here</div>
      <div class ="banner-subtext">search and book your field in just a few clicks!</div>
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
      message: 'none'
    }
  },
  methods: {
    
  }
}
</script>

<style>
.stadium-banner {
  position: relative;
  width: 100%;
  height: 55vh;
  overflow: hidden;
  margin-bottom: 2em;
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
