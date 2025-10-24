<script setup lang="ts">
import { ref } from 'vue';

import AppMenuItem from '../layout/AppMenuItem.vue';

const model = ref([
    {
        label: 'Main Menu',
        items: [{ label: 'Dashboard', icon: 'pi pi-fw pi-home', to: '/' }]
    },
    {
        label: 'Price Management',
        icon: 'pi pi-fw pi-dollar',
        items: [
            {
                label: 'Packages',
                icon: 'pi pi-fw pi-box',
                to: '/auth/login'
            },
            {
                label: 'Specialize Pricing Rule',
                icon: 'pi pi-fw pi-percentage',
                to: '/auth/error'
            },
            {
                label: 'Services Pricing Rule',
                icon: 'pi pi-fw pi-tags',
                to: '/auth/access'
            }
        ]
    },
    {
        label: 'Application Configuration',
        items: [
            { label: 'Areas', icon: 'pi pi-fw pi-map', to: '/application-config/area' },
            { label: 'Districts', icon: 'pi pi-fw pi-compass', to: '/application-config/district' },    
            { label: 'Property', icon: 'pi pi-fw pi-home', to: '/application-config/property' },
            { label: 'Residence Types', icon: 'pi pi-fw pi-building', to: '/application-config/residence-type' },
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
