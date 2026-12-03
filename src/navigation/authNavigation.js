import { ROUTES } from "./routes";

/**
 * Retorna para a tela Login sem empilhá-la novamente no PerfilStack:
 * - Se `Login` já está na pilha (ex.: Perfil → Login → EsqueciSenha), desempilha com `popTo("Login")`.
 * - Se `Login` não está na pilha (ex.: Perfil → Cadastro → ConfirmarEmail), reseta para `Perfil → Login`.
 */
export function goBackToLogin(navigation) {
  const routes = navigation?.getState?.()?.routes;
  if (Array.isArray(routes)) {
    const hasLoginInStack = routes.some((route) => route.name === ROUTES.LOGIN);
    if (hasLoginInStack && navigation.popTo) {
      navigation.popTo(ROUTES.LOGIN);
      return;
    }
    if (navigation.reset) {
      navigation.reset({
        index: 1,
        routes: [{ name: ROUTES.PERFIL }, { name: ROUTES.LOGIN }],
      });
      return;
    }
  }

  if (navigation?.replace) {
    navigation.replace(ROUTES.LOGIN);
    return;
  }
  navigation?.navigate?.(ROUTES.LOGIN);
}
