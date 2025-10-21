import { validateEmail } from "~/utils/validator";

export function useAuthHandlers(login, register) {
  const handleLogin = () => {
    if (!validateEmail(login.value.email)) {
      alert("Email invalide");
      return;
    }
    alert(`Connexion réussie : ${login.value.email}`);
  };

  const handleRegister = () => {
    if (!validateEmail(register.value.email)) {
      alert("Email invalide");
      return;
    }
    alert(`Inscription réussie : ${register.value.name}`);
  };

  return { handleLogin, handleRegister };
}
