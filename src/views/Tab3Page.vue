<template>
  <ion-page ref="page">
    <ion-header>
      <ion-toolbar>
        <ion-title>Tab 3</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Tab 3</ion-title>
        </ion-toolbar>
      </ion-header>

      <ExploreContainer name="Tab 3 page" />
      <ion-button router-link="/tabs/tab3/main" router-direction="forward">Click Me</ion-button>
      <ion-button expand="block" @click="openModal">Open Modal</ion-button>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonModal, IonButtons, IonItem, IonInput } from '@ionic/vue';
import ExploreContainer from '@/components/ExploreContainer.vue';
import { modalController } from '@ionic/vue';
import { useTemplateRef, ref } from 'vue';
import Modal from '@/views/Modal.vue';
import ApplicationUIService from '@/ui-services/ApplicationUIService';

const page = useTemplateRef('page');

const message = ref('This modal example uses the modalController to present and dismiss modals.');

const openModal = async () => {
  // @ts-ignore
  console.log(page.$el);
  const modal = await modalController.create({
    component: Modal,
    canDismiss: true,
    // @ts-ignore
    presentingElement: ApplicationUIService.getTabsPageElement()
  });

  modal.present();

  const { data, role } = await modal.onWillDismiss();

  if (role === 'confirm') {
    message.value = `Hello, ${data}!`;
  }
};
</script>
