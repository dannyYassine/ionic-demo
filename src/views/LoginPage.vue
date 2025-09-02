<template>
  <ion-page>
    <ion-content :fullscreen="true">
      <div class="login-container">
        <h1>Let's sign you in</h1>
        <p class="welcome-text">Welcome Back, <br> You have been missed</p>

        <form @submit.prevent="login">
          <ion-item class="input-item">
            <ion-input v-model="email" label="Email, phone & username" label-placement="floating" placeholder="Enter text"></ion-input>
          </ion-item>

          <ion-item class="input-item">
            <ion-input v-model="password" label="Password" type="password" label-placement="floating" placeholder="Enter text"></ion-input>
          </ion-item>

          <div class="forgot-password">
            <a href="#">Forgot Password?</a>
          </div>

          <ion-button :disabled="!email && !password" expand="block" type="submit" class="sign-in-button">Sign in</ion-button>
        </form>

        <div class="separator">
          <hr>
          <span>or</span>
          <hr>
        </div>

        <div class="social-login">
          <ion-button fill="clear" class="social-icon-button">
            <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google">
          </ion-button>
          <ion-button fill="clear" class="social-icon-button">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b9/2023_Facebook_icon.svg" alt="Facebook">
          </ion-button>
          <ion-button fill="clear" class="social-icon-button">
            <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" alt="Apple">
          </ion-button>
        </div>

        <div class="register-link">
          <p>Don't have an account? <a href="#">Register Now</a></p>
        </div>
      </div>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { IonPage, IonContent, IonInput, IonItem, IonButton, loadingController } from '@ionic/vue';
import EventBus from '@/core/event-bus';
import { wait } from '@/core/wait';

export default defineComponent({
  name: 'LoginPage',
  components: {
    IonPage,
    IonContent,
    IonInput,
    IonItem,
    IonButton,
  },
  data() {
    return {
      email: '',
      password: ''
    }
  },  
  methods: {
    async login() {
      const loading = await loadingController.create({
        message: 'Logging in',
        duration: 1500,
      });

      loading.present();
      await wait();
      localStorage.setItem('token', this.email);
      EventBus.emit('user-logged-in')

      loading.dismiss();
    }
  }
});
</script>

<style scoped>
.login-container {
  padding: 24px;
  display: flex;
  flex-direction: column;
  height: 100%;
  justify-content: center;
}

h1 {
  font-size: 2.5rem;
  font-weight: bold;
  margin-bottom: 8px;
  color: #000;
}

.welcome-text {
  font-size: 1.25rem;
  color: #333;
  margin-bottom: 40px;
}

.input-item {
  --background: #f0f0f0;
  --border-radius: 10px;
  margin-bottom: 20px;
}

.forgot-password {
  text-align: right;
  margin-top: -10px;
  margin-bottom: 20px;
}

.forgot-password a {
  color: #6a0dad; /* A purple color */
  text-decoration: none;
  font-weight: bold;
}

.sign-in-button {
  --background: #6a0dad; /* A purple color */
  --border-radius: 10px;
  height: 50px;
  font-weight: bold;
}

.separator {
  display: flex;
  align-items: center;
  text-align: center;
  margin: 30px 0;
  color: #888;
}

.separator hr {
  flex-grow: 1;
  border: none;
  border-top: 1px solid #ddd;
}

.separator span {
  padding: 0 10px;
}

.social-login {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-bottom: 30px;
}

.social-icon-button {
  --padding-start: 0;
  --padding-end: 0;
}

.social-icon-button img {
  width: 40px;
  height: 40px;
}

.register-link {
  text-align: center;
}

.register-link a {
  color: #6a0dad; /* A purple color */
  text-decoration: none;
  font-weight: bold;
}
</style>