<template>
  <ion-app id="app-root">
    <ion-router-outlet />
  </ion-app>
</template>

<script setup lang="ts">
import { IonApp, IonRouterOutlet, useIonRouter } from '@ionic/vue';
import { onMounted } from 'vue';
import EventBus from '@/core/event-bus';
import { modalController } from '@ionic/vue';
import LoginPageVue from './views/LoginPage.vue';
import ApplicationUIService from '@/ui-services/ApplicationUIService';

onMounted(async () => {
  const ionRouter = useIonRouter();

  const token = localStorage.getItem('token');
  if (token) {
    ionRouter.push('/tabs');
    return;
  }

  const modal = await presentModal();

  EventBus.on('user-logged-in', () => {
    modal.dismiss();
    ionRouter.replace('/tabs');
  })

  EventBus.on('user-logged-out', async () => {
    ionRouter.replace('/');
    await presentModal();
  })
});

const presentModal = async () => { 
  const modal = await modalController.create({
    component: LoginPageVue
  });
  modal.present();

  return modal;
}
</script>
