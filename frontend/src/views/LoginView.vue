<template>
  <v-form @submit.prevent="handleLogin">
    <v-text-field
        v-model="username"
        :rules="usernameRules"
        label="username"
        :error-messages="error"
    ></v-text-field>
    <v-btn class="mt-2" type="submit">Login</v-btn>
  </v-form>
</template>

<script setup lang="ts">
import {ref} from 'vue';
import { useAuthStore } from '../stores/auth';

const username = ref<string>('');
const error = ref<string>('');
const authStore = useAuthStore();

const usernameRules = [
    (value: string) => {
        return value.length > 0 || 'Username is required';
    }
]

const handleLogin = async () => {
    try {
        await authStore.login(username.value);
    } catch (e) {
        error.value = 'Login failed';
    }
}
</script>

<style>

</style>