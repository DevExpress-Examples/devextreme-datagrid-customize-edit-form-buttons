<script setup lang="ts">
import 'devextreme/dist/css/dx.fluent-next.blue.light.compact.css';

import DxTabPanel, { DxItem } from 'devextreme-vue/tab-panel';
import GridPopup from './GridPopup.vue';
import GridForm from './GridForm.vue';
</script>

<template>
  <div>
    <DxTabPanel>
      <DxItem title="Popup">
        <GridPopup/>
      </DxItem>
      <DxItem title="Form">
        <GridForm/>
      </DxItem>
    </DxTabPanel>
  </div>
</template>
