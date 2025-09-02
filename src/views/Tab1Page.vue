<template>
<ion-page>
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
            <ion-menu-button color="dark"></ion-menu-button>
          </ion-buttons>
        <ion-title>Tab 1</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Tab 1</ion-title>
        </ion-toolbar>
      </ion-header>

      <ExploreContainer name="Tab 1 page" />
      <div>
        <ion-button @click="setOpen(true)">ionic action sheet</ion-button>
        <ion-button id="present-alert">ionic alert</ion-button>
      </div>
      
      <div>
        <ion-button @click="showActions">Native action sheet</ion-button>
        <ion-button @click="showHelloToast">Native toast</ion-button>
        <ion-button @click="showAlert">Native alert</ion-button>
        <ion-button @click="showConfirm">Native confirm</ion-button>
        <ion-button @click="showPrompt">Native prompt</ion-button>
      </div>
  <ion-alert
    trigger="present-alert"
    header="A Short Title Is Best"
    sub-header="A Sub Header Is Optional"
    message="A message should be a short, complete sentence."
    :buttons="alertButtons"
  ></ion-alert>
      <ion-action-sheet
        :is-open="isOpen"
        header="Actions"
        :buttons="actionSheetButtons"
        @didDismiss="setOpen(false)"
      ></ion-action-sheet>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonPage, IonHeader, IonToolbar, IonTitle, IonContent, IonActionSheet, IonButton, IonAlert, IonMenuButton, IonButtons } from '@ionic/vue';
import ExploreContainer from '@/components/ExploreContainer.vue';
import { ref } from 'vue';
import { ActionSheet, ActionSheetButtonStyle } from '@capacitor/action-sheet';

import { Toast } from '@capacitor/toast';

import { Dialog } from '@capacitor/dialog';

const showAlert = async () => {
  await Dialog.alert({
    title: 'Stop',
    message: 'this is an error',
  });
};

const showConfirm = async () => {
  const { value } = await Dialog.confirm({
    title: 'Confirm',
    message: `Are you sure you'd like to press the red button?`,
  });

  console.log('Confirmed:', value);
};

const showPrompt = async () => {
  const { value, cancelled } = await Dialog.prompt({
    title: 'Hello',
    message: `What's your name?`,
  });

  console.log('Name:', value);
  console.log('Cancelled:', cancelled);
};

const showHelloToast = async () => {
  await Toast.show({
    text: 'Hello!',
    position: 'top'
  });
};

const showActions = async () => {
  const result = await ActionSheet.showActions({
    title: 'Photo Options',
    message: 'Select an option to perform',
    options: [
      {
        title: 'Upload',
      },
      {
        title: 'Share',
      },
      {
        title: 'Remove',
        style: ActionSheetButtonStyle.Destructive,
      },
      {
        title: 'Cancel',
        style: ActionSheetButtonStyle.Cancel,
      }
    ],
  });

  console.log('Action Sheet result:', result);
};

const isOpen = ref(false);
const actionSheetButtons = ref([
  {
    text: 'Upload',
    data: { action: 'upload' },
  },
  {
    text: 'Share',
    data: { action: 'share' },
  },
  {
    text: 'Delete',
    role: 'destructive',
    data: { action: 'delete' },
  },
  {
    text: 'Cancel',
    role: 'cancel',
    data: { action: 'cancel' },
  },
]);

const alertButtons = ['Action'];

const setOpen = (value: boolean) => {
  isOpen.value = value;
};
</script>

