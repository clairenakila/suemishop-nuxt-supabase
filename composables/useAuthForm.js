import { ref } from "vue";

export function useAuthForm() {
  const showLogin = ref(true);

  const login = ref({
    email: "",
    password: "",
  });

  const register = ref({
    name: "",
    email: "",
    password: "",
  });

  const toggleForm = () => {
    showLogin.value = !showLogin.value;
  };

  return { showLogin, toggleForm, login, register };
}
