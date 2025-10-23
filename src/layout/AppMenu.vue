<script setup lang="ts">
import { ref } from 'vue';

import AppMenuItem from '../layout/AppMenuItem.vue';

const model = ref([
    {
        label: 'Main Menu',
        items: [{ label: 'Dashboard', icon: 'pi pi-fw pi-home', to: '/' }]
    },
    {
        label: 'Configuration',
        items: [
            { label: 'Areas', icon: 'pi pi-fw pi-home', to: '/configuration' },
            { label: 'Districts', icon: 'pi pi-fw pi-home', to: '/configuration' },
            { label: 'Property', icon: 'pi pi-fw pi-home', to: '/configuration' },
            { label: 'Residence Types', icon: 'pi pi-fw pi-home', to: '/configuration' },
        ]
    },
]);
</script>

<template>
    <ul class="layout-menu">
        <template v-for="(item, i) in model" :key="item">
            <!-- <app-menu-item v-if="!item.separator" :item="item" :index="i"></app-menu-item>
            <li v-if="item.separator" class="menu-separator"></li> -->
            <app-menu-item :item="item" :index="i"></app-menu-item>
        </template>
    </ul>
</template>

<style lang="scss" scoped></style>
