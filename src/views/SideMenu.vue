<template>
    <ion-header>
        <ion-toolbar class="profile-toolbar">
          <ion-item lines="none" class="profile-item">
            <ion-avatar slot="start" class="profile-avatar">
              <img src="https://ionicframework.com/docs/img/demos/avatar.svg" alt="Profile Avatar" />
            </ion-avatar>
            <ion-label>
              <h2 class="profile-name">Alexis Enache</h2>
              <p class="profile-username">Webpixels</p>
            </ion-label>
          </ion-item>
        </ion-toolbar>
      </ion-header>
    <ion-content class="ion-padding">
        <ion-list class="menu-list">
          <ion-menu-toggle>
            <ion-item router-link="/dashboard" router-direction="root" lines="none" class="menu-item">
              <ion-icon slot="start" :icon="homeOutline" class="menu-icon"></ion-icon>
              <ion-label>Dashboard</ion-label>
            </ion-item>
          </ion-menu-toggle>
          
          <ion-menu-toggle>
            <ion-item router-link="/analytics" router-direction="root" lines="none" class="menu-item">
              <ion-icon slot="start" :icon="statsChartOutline" class="menu-icon"></ion-icon>
              <ion-label>Analytics</ion-label>
            </ion-item>
          </ion-menu-toggle>
  
          <ion-menu-toggle>
            <ion-item router-link="/messages" router-direction="root" lines="none" class="menu-item">
              <ion-icon slot="start" :icon="chatboxOutline" class="menu-icon"></ion-icon>
              <ion-label>Messages</ion-label>
              <ion-badge slot="end" color="medium" class="message-badge">6</ion-badge>
            </ion-item>
          </ion-menu-toggle>
  
          <ion-menu-toggle>
            <ion-item router-link="/collections" router-direction="root" lines="none" class="menu-item">
              <ion-icon slot="start" :icon="bookmarkOutline" class="menu-icon"></ion-icon>
              <ion-label>Collections</ion-label>
            </ion-item>
          </ion-menu-toggle>
  
          <ion-menu-toggle>
            <ion-item router-link="/users" router-direction="root" lines="none" class="menu-item">
              <ion-icon slot="start" :icon="peopleOutline" class="menu-icon"></ion-icon>
              <ion-label>Users</ion-label>
            </ion-item>
          </ion-menu-toggle>
        </ion-list>
  
        <hr class="divider" />
  
        <ion-list class="menu-list">
          <ion-menu-toggle>
            <ion-item router-link="/settings" router-direction="root" lines="none" class="menu-item">
              <ion-icon slot="start" :icon="settingsOutline" class="menu-icon"></ion-icon>
              <ion-label>Settings</ion-label>
            </ion-item>
          </ion-menu-toggle>
  
          <ion-menu-toggle>
            <ion-item router-link="/notifications" router-direction="root" lines="none" class="menu-item">
              <ion-icon slot="start" :icon="notificationsOutline" class="menu-icon"></ion-icon>
              <ion-label>Notifications</ion-label>
            </ion-item>
          </ion-menu-toggle>
        </ion-list>

        <hr class="divider" />
  
        <ion-list class="menu-list">
          <ion-menu-toggle>
            <ion-item router-direction="root" lines="none" class="menu-item" @click="logOut">
              <ion-label>Logout</ion-label>
            </ion-item>
          </ion-menu-toggle>
        </ion-list>
    </ion-content>
  </template>
  
  <script lang="ts">
  import { defineComponent } from 'vue';
  import {
    IonMenu,
    IonHeader,
    IonToolbar,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonIcon,
    IonMenuToggle,
    IonAvatar,
    IonBadge,
    loadingController,
  } from '@ionic/vue';
  import {
    homeOutline,
    statsChartOutline,
    chatboxOutline,
    bookmarkOutline,
    peopleOutline,
    settingsOutline,
    notificationsOutline,
  } from 'ionicons/icons';
  import { Dialog } from '@capacitor/dialog';
  import EventBus from '@/core/event-bus';
  import { wait } from '@/core/wait';

  export default defineComponent({
    name: 'SidebarMenu',
    components: {
      IonMenu,
      IonHeader,
      IonToolbar,
      IonContent,
      IonList,
      IonItem,
      IonLabel,
      IonIcon,
      IonMenuToggle,
      IonAvatar,
      IonBadge,
    },
    setup() {
      return {
        homeOutline,
        statsChartOutline,
        chatboxOutline,
        bookmarkOutline,
        peopleOutline,
        settingsOutline,
        notificationsOutline,
      };
    },
    methods: {
        async logOut() {
        const { value } = await Dialog.confirm({
            title: 'Logging out?',
            message: `This will bring you back to the login screen.`,
        });

        if (value) {
            const loading = await loadingController.create({
                message: 'Logging out',
                duration: 1500,
            });

            loading.present();
            await wait();
            localStorage.removeItem('token');
            EventBus.emit('user-logged-out')
        }
        }
    }
  });
  </script>
  
  <style scoped>
ion-content {
    --background: #252836;
}  
ion-header {
    --background: #252836;
}  
  .sidebar-menu {
    --background: #252836;
  }
  
  .profile-toolbar {
    --background: #252836;
    padding: 100px 20px 0;
  }
  
  .profile-item {
    --background: transparent;
    --color: #fff;
  }
  
  .profile-avatar {
    width: 60px;
    height: 60px;
  }
  
  .profile-name {
    font-size: 1.2em;
    font-weight: bold;
    margin-bottom: 3px;
  }
  
  .profile-username {
    font-size: 0.9em;
    color: #999;
  }
  
  .menu-list {
    --ion-background-color: #252836;
    background: #252836;
    padding: 0;
  }
  
  .menu-item {
    --background-hover: #3a3d50;
    --color: #ccc;
    --border-radius: 8px;
    margin: 5px 15px;
    --inner-padding-end: 15px;
    --inner-padding-start: 15px;
  }
  
  .menu-item.ion-activated {
    --background: #3a3d50;
    color: #fff;
  }
  
  .menu-icon {
    font-size: 1.4em;
    margin-right: 15px;
    color: #fff;
  }
  
  .message-badge {
    --background: #555;
    --color: #fff;
    font-size: 0.8em;
    padding: 4px 8px;
    border-radius: 12px;
  }
  
  .divider {
    border: none;
    border-top: 1px solid #3a3d50;
    margin: 20px 15px;
  }
  </style>