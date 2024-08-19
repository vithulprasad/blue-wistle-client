<template>
  <div class="container login-form">
    <h1 class="heading">Welcome to Let’s Legislative!</h1>
    <p class="tag-line">
      Let's make democracy accessible, intuitive, and engaging together. Your
      seat at the legislative table awaits.
    </p>
    <form @submit.prevent="login">
      <div class="mb-3">
        <label for="email" class="form-label">Email address</label>
        <input
          v-model="user_email"
          type="email"
          class="form-control"
          id="email"
          placeholder="Enter email"
          required
        />
      </div>
      <div class="mb-3">
        <label for="password" class="form-label">Password</label>
        <input
          v-model="password"
          type="password"
          class="form-control"
          id="password"
          placeholder="Enter password"
          required
        />
      </div>
      <div class="mb-3 form-check">
        <div style="flex: 1">
          <input type="checkbox" class="form-check-input" id="rememberMe" />
          <label class="form-check-label" for="rememberMe">Remember me</label>
        </div>
        <a class="forgot-password" href="/auth/forget-password">Forgot Password?</a>
      </div>
      <button :disabled="loading" type="submit" class="btn btn-primary login-button">
        {{ loading ? 'Logging in...' : 'Login' }}
      </button>
    </form>
    <div v-if="errorMessage" class="alert alert-danger mt-3">
      {{ errorMessage }}
    </div>
  </div>
</template>

<script>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { loginUser } from '../../apiConfig/apiConfig';

export default {
  setup() {
    const user_email = ref('');
    const password = ref('');
    const errorMessage = ref('');
    const loading = ref(false);
    const router = useRouter();

    const login = async () => {
      if (!user_email.value || !password.value) {
        errorMessage.value = 'All fields are required';
        return;
      }

      loading.value = true;

      try {
        const response = await loginUser({ email: user_email.value, password: password.value });

        if (response.data.status === 'success') {
          localStorage.setItem('token', response.data.token);
          localStorage.setItem('role_type', response.data.role_type);
          router.push('/');
        } else {
          errorMessage.value = response.data.message;
        }
      } catch (error) {
        errorMessage.value = 'Unable to login. Please try again later.';
        console.error('Error logging in:', error);
      } finally {
        loading.value = false;
      }
    };

    return {
      user_email,
      password,
      errorMessage,
      loading,
      login,
    };
  },
};
</script>

<style scoped>
.login-form {
  width: 33rem;
  height: 27rem;
}
.tag-line {
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5rem;
  color: #4b5b8a;
}
.heading {
  font-size: 2rem;
  font-weight: 700;
  line-height: 3rem;
  color: #041a5e;
}
.form-label {
  font-size: 0.8rem;
  font-weight: 500;
  line-height: 1rem;
}
.form-check-label {
  font-size: 0.8rem;
  font-weight: 500;
  line-height: 1rem;
}
.form-check {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.forgot-password {
  font-size: 0.8rem;
  font-weight: 500;
  line-height: 1rem;
  text-decoration: none;
}
.login-button {
  width: 100%;
}
.alert {
  margin-top: 1rem;
}
</style>
