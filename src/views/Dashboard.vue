<template>
    <ion-page id="main-content">
      <ion-header class="ion-no-border">
        <ion-toolbar>
          <ion-buttons slot="start">
            <ion-menu-button color="dark"></ion-menu-button>
          </ion-buttons>
          <ion-title>
            Welcome Back
          </ion-title>
          <ion-buttons slot="end">
            <ion-button>
              <ion-icon :icon="notificationsOutline" class="notification-icon"></ion-icon>
              <ion-badge color="danger" class="notification-badge">1</ion-badge>
            </ion-button>
          </ion-buttons>
        </ion-toolbar>
      </ion-header>
  
      <ion-content :fullscreen="true" class="ion-padding">
        <ion-card class="profit-card">
          <ion-card-content>
            <p class="card-title">Profit amount</p>
            <h2 class="profit-amount">$ 15.237.000</h2>
            <p class="profit-percentage">
              <ion-icon :icon="arrowUpOutline" class="percentage-icon"></ion-icon>
              +15% From the previous week
            </p>
            <div class="profit-graph">
              <img src="https://via.placeholder.com/300x80/FFA500/FFFFFF?text=Graph" alt="Profit Graph" />
            </div>
          </ion-card-content>
        </ion-card>
  
        <ion-grid class="stats-grid">
          <ion-row>
            <ion-col size="6">
              <ion-card class="stat-card">
                <ion-card-content>
                  <div class="stat-header">
                    <ion-icon :icon="cubeOutline" class="stat-icon-red"></ion-icon>
                    <p class="stat-label">Total Products</p>
                  </div>
                  <h3 class="stat-value">25</h3>
                  <p class="stat-update">
                    <ion-icon :icon="arrowUpOutline" class="percentage-icon"></ion-icon>
                    +15%
                  </p>
                  <p class="update-date">Update: 20 July 2024</p>
                </ion-card-content>
              </ion-card>
            </ion-col>
            <ion-col size="6">
              <ion-card class="stat-card">
                <ion-card-content>
                  <div class="stat-header">
                    <ion-icon :icon="gridOutline" class="stat-icon-red"></ion-icon>
                    <p class="stat-label">Product Category</p>
                  </div>
                  <h3 class="stat-value">4</h3>
                  <p class="stat-update">
                    <ion-icon :icon="arrowUpOutline" class="percentage-icon"></ion-icon>
                    +15%
                  </p>
                  <p class="update-date">Update: 20 July 2024</p>
                </ion-card-content>
              </ion-card>
            </ion-col>
          </ion-row>
          <ion-row>
            <ion-col size="6">
              <ion-card class="stat-card">
                <ion-card-content>
                  <div class="stat-header">
                    <ion-icon :icon="walletOutline" class="stat-icon-red"></ion-icon>
                    <p class="stat-label">Total Sold</p>
                  </div>
                  <h3 class="stat-value">11.967</h3>
                  <p class="stat-update">
                    <ion-icon :icon="arrowUpOutline" class="percentage-icon"></ion-icon>
                    +15%
                  </p>
                  <p class="update-date">Update: 20 July 2024</p>
                </ion-card-content>
              </ion-card>
            </ion-col>
            <ion-col size="6">
              <ion-card class="stat-card">
                <ion-card-content>
                  <div class="stat-header">
                    <ion-icon :icon="cashOutline" class="stat-icon-red"></ion-icon>
                    <p class="stat-label">Monthly income</p>
                  </div>
                  <h3 class="stat-value">2.5jt</h3>
                  <p class="stat-update">
                    <ion-icon :icon="arrowUpOutline" class="percentage-icon"></ion-icon>
                    +15%
                  </p>
                  <p class="update-date">Update: 20 July 2024</p>
                </ion-card-content>
              </ion-card>
            </ion-col>
          </ion-row>

          <ion-row>
            <ion-col size="6">
              <ion-card class="stat-card">
                <ion-card-content>
                  <div class="stat-header">
                    <ion-icon :icon="walletOutline" class="stat-icon-red"></ion-icon>
                    <p class="stat-label">Total Sold</p>
                  </div>
                  <h3 class="stat-value">11.967</h3>
                  <p class="stat-update">
                    <ion-icon :icon="arrowUpOutline" class="percentage-icon"></ion-icon>
                    +15%
                  </p>
                  <p class="update-date">Update: 20 July 2024</p>
                </ion-card-content>
              </ion-card>
            </ion-col>
            <ion-col size="6">
              <ion-card class="stat-card">
                <ion-card-content>
                  <div class="stat-header">
                    <ion-icon :icon="cashOutline" class="stat-icon-red"></ion-icon>
                    <p class="stat-label">Monthly income</p>
                  </div>
                  <h3 class="stat-value">2.5jt</h3>
                  <p class="stat-update">
                    <ion-icon :icon="arrowUpOutline" class="percentage-icon"></ion-icon>
                    +15%
                  </p>
                  <p class="update-date">Update: 20 July 2024</p>
                </ion-card-content>
              </ion-card>
            </ion-col>
          </ion-row>

          <ion-card class="profit-card">
            <ion-card-content>
                <p class="card-title">Projected amount</p>
                <h2 class="profit-amount">$ 15.234</h2>
                <p class="profit-percentage">
                <ion-icon :icon="arrowUpOutline" class="percentage-icon"></ion-icon>
                +15% From the previous week
                </p>
                <div class="profit-graph">
                <img src="https://via.placeholder.com/300x80/FFA500/FFFFFF?text=Graph" alt="Profit Graph" />
                </div>
            </ion-card-content>
        </ion-card>
        </ion-grid>
      </ion-content>
    </ion-page>
  </template>
  
  <script lang="ts">
  import { defineComponent } from 'vue';
  import {
    IonPage,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonButton,
    IonIcon,
    IonAvatar,
    IonBadge,
    IonCard,
    IonCardContent,
    IonGrid,
    IonRow,
    IonCol,
    IonMenuButton,
    IonFooter,
    IonTabBar,
    IonTabButton,
    IonLabel,
  } from '@ionic/vue';
  import {
    notificationsOutline,
    arrowUpOutline,
    cubeOutline,
    gridOutline,
    walletOutline,
    cashOutline,
    homeOutline,
    analyticsOutline,
    storefrontOutline,
  } from 'ionicons/icons';
  
  export default defineComponent({
    name: 'DashboardPage',
    components: {
      IonPage,
      IonMenuButton,
      IonHeader,
      IonToolbar,
      IonTitle,
      IonContent,
      IonButtons,
      IonButton,
      IonIcon,
      IonAvatar,
      IonBadge,
      IonCard,
      IonCardContent,
      IonGrid,
      IonRow,
      IonCol,
      IonFooter,
      IonTabBar,
      IonTabButton,
      IonLabel,
    },
    setup() {
      return {
        notificationsOutline,
        arrowUpOutline,
        cubeOutline,
        gridOutline,
        walletOutline,
        cashOutline,
        homeOutline,
        analyticsOutline,
        storefrontOutline,
      };
    },
  });
  </script>
  
  <style scoped>
  ion-toolbar {
    --background: clear;
    --color: #000;
    padding-top: 10px;
    padding-bottom: 10px;
    backdrop-filter: blur(15px);
  }
  
  ion-avatar {
    width: 45px;
    height: 45px;
    margin-left: 10px;
  }
  
  .welcome-message {
    font-size: 0.8em;
    text-align: center;
    color: #888;
    margin: 0;
  }
  
  .restaurant-name {
    font-size: 1.1em;
    font-weight: bold;
    color: #000;
  }
  
  .notification-icon {
    font-size: 1.5em;
    color: #000;
    margin-right: 5px;
  }
  
  .notification-badge {
    position: absolute;
    top: 5px;
    right: 5px;
    font-size: 0.6em;
    padding: 3px 6px;
    border-radius: 50%;
    --background: #eb445a; /* Ionic danger color */
    --color: #fff;
  }
  
  /* Profit Card */
  .profit-card {
    margin: 20px 0;
    background: linear-gradient(to right, #ff8c00, #ffa500); /* Orange gradient */
    color: #fff;
    border-radius: 15px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  }

  .profit-card-2 {
    margin: 20px 0;
    background: linear-gradient(to right, #ff8c00, #ff5e00); /* Orange gradient */
    color: #fff;
    border-radius: 15px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  }
  
  .profit-card ion-card-content {
    padding: 20px;
  }
  
  .profit-card .card-title {
    font-size: 1em;
    margin-bottom: 5px;
    color: rgba(255, 255, 255, 0.8);
  }
  
  .profit-card .profit-amount {
    font-size: 2.2em;
    font-weight: bold;
    margin-bottom: 5px;
  }
  
  .profit-card .profit-percentage {
    display: flex;
    align-items: center;
    font-size: 0.9em;
    color: rgba(255, 255, 255, 0.9);
  }
  
  .profit-card .percentage-icon {
    font-size: 1.2em;
    margin-right: 5px;
  }
  
  .profit-graph {
    margin-top: 20px;
    text-align: center; /* Center the placeholder image */
  }
  
  .profit-graph img {
    width: 100%;
    height: 80px;
    object-fit: cover;
    border-radius: 8px;
    opacity: 0.7;
  }
  
  /* Statistics Grid */
  .stats-grid {
    margin-top: 20px;
  }
  
  .stat-card {
    margin: 10px 0;
    border-radius: 15px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    height: 100%; /* Ensure cards fill the column height */
  }
  
  .stat-card ion-card-content {
    padding: 15px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  
  .stat-header {
    display: flex;
    align-items: center;
    margin-bottom: 10px;
  }
  
  .stat-icon-red {
    color: #eb445a; /* Ionic danger color */
    font-size: 1.5em;
    margin-right: 10px;
  }
  
  .stat-label {
    font-size: 0.9em;
    color: #555;
    margin: 0;
  }
  
  .stat-value {
    font-size: 1.8em;
    font-weight: bold;
    color: #000;
    margin-bottom: 5px;
  }
  
  .stat-update {
    display: flex;
    align-items: center;
    font-size: 0.8em;
    color: #2dd36f; /* Ionic success color */
    font-weight: bold;
    margin-bottom: 5px;
  }
  
  .stat-update .percentage-icon {
    font-size: 1em;
    margin-right: 3px;
  }
  
  .update-date {
    font-size: 0.75em;
    color: #888;
    margin: 0;
  }
  
  /* Footer Tab Bar */
  ion-tab-bar {
    --background: #fff;
    border-top: 1px solid #eee;
    padding-bottom: env(safe-area-inset-bottom); /* For iPhone notch */
  }
  
  ion-tab-button {
    --color: #888;
    --color-selected: #6a0dad; /* A purple color for selected tab */
    --padding-top: 8px;
    --padding-bottom: 8px;
  }
  
  ion-tab-button ion-icon {
    font-size: 1.5em;
  }
  
  ion-tab-button ion-label {
    font-size: 0.7em;
    margin-top: 3px;
  }
  </style>