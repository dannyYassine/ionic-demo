<template>
  <ion-menu type="push" content-id="main-content">
    <SideMenu />
</ion-menu>
  <ion-page id="tabs-page">
    <ion-tabs>
      <ion-router-outlet id="main-content"></ion-router-outlet>
      <ion-tab-bar slot="bottom">
        <ion-tab-button tab="dashboard" href="/tabs/dashboard">
          <ion-icon aria-hidden="true" :icon="homeOutline" />
          <ion-label>Dashboard</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="tab1" href="/tabs/tab1">
          <ion-icon aria-hidden="true" :icon="person" />
          <ion-label>People</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="tab2" href="/tabs/tab2">
          <ion-icon aria-hidden="true" :icon="analyticsOutline" />
          <ion-label>Analytics</ion-label>
        </ion-tab-button>

        <ion-tab-button tab="tab3" href="/tabs/tab3">
          <ion-icon aria-hidden="true" :icon="storefrontOutline" />
          <ion-label>Marketplace</ion-label>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
  </ion-page>
</template>

<script setup lang="ts">
import { IonTabBar, IonTabButton, IonTabs, IonLabel, IonIcon, IonPage, IonRouterOutlet, IonMenuToggle, IonMenu, IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/vue';
import { homeOutline, analyticsOutline, storefrontOutline, person } from 'ionicons/icons';
import SideMenu from '@/views/SideMenu.vue';

</script>

<style scoped>
ion-tab-bar {
  --background: clear;
  backdrop-filter: blur(15px);
}
</style>
