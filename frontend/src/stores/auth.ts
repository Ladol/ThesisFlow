import {defineStore} from 'pinia';
import {ref, computed} from 'vue';
import axios from '../axios';
import router from '../router';
import type {User} from '../types';

export const useAuthStore = defineStore('auth', () => {
    const user = ref<User | null>(JSON.parse(localStorage.getItem('user') || 'null'));

    const isAuthenticated = computed(() => !!user.value);
    const isTeacher = computed(() => user.value?.role === 'TEACHER');
    const isStudent = computed(() => user.value?.role === 'STUDENT');

    async function login(username: string) {
        try {
            const response = await axios.post<User>('/api/login', {username});
            user.value = response.data;
            localStorage.setItem('user', JSON.stringify(user.value));
            router.push('/');
        } catch (error) {
            throw error;
        }
    }

    function logout() {
        user.value = null;
        localStorage.removeItem('user');
        router.push('/login');
    }

    return {
        user,
        isAuthenticated,
        isTeacher,
        isStudent,
        login,
        logout
    };
});