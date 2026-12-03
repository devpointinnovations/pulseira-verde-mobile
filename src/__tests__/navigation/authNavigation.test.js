import { goBackToLogin } from "../../navigation/authNavigation";
import { ROUTES } from "../../navigation/routes";

describe("authNavigation — goBackToLogin", () => {
  test("desempilha até Login com popTo quando Login já está na pilha", () => {
    const navigation = {
      getState: jest.fn(() => ({
        routes: [{ name: ROUTES.PERFIL }, { name: ROUTES.LOGIN }, { name: ROUTES.ESQUECI_SENHA }],
      })),
      popTo: jest.fn(),
      reset: jest.fn(),
      replace: jest.fn(),
      navigate: jest.fn(),
    };

    goBackToLogin(navigation);

    expect(navigation.popTo).toHaveBeenCalledWith(ROUTES.LOGIN);
    expect(navigation.reset).not.toHaveBeenCalled();
    expect(navigation.replace).not.toHaveBeenCalled();
    expect(navigation.navigate).not.toHaveBeenCalled();
  });

  test("reseta a pilha para Perfil → Login quando Login não está na pilha", () => {
    const navigation = {
      getState: jest.fn(() => ({
        routes: [
          { name: ROUTES.PERFIL },
          { name: ROUTES.CADASTRO },
          { name: ROUTES.CONFIRMAR_EMAIL },
        ],
      })),
      popTo: jest.fn(),
      reset: jest.fn(),
      replace: jest.fn(),
      navigate: jest.fn(),
    };

    goBackToLogin(navigation);

    expect(navigation.reset).toHaveBeenCalledWith({
      index: 1,
      routes: [{ name: ROUTES.PERFIL }, { name: ROUTES.LOGIN }],
    });
    expect(navigation.popTo).not.toHaveBeenCalled();
  });

  test("faz fallback para replace quando navigation não expõe getState", () => {
    const navigation = { replace: jest.fn(), navigate: jest.fn() };

    goBackToLogin(navigation);

    expect(navigation.replace).toHaveBeenCalledWith(ROUTES.LOGIN);
    expect(navigation.navigate).not.toHaveBeenCalled();
  });

  test("faz fallback para navigate quando navigation só expõe navigate", () => {
    const navigation = { navigate: jest.fn() };

    goBackToLogin(navigation);

    expect(navigation.navigate).toHaveBeenCalledWith(ROUTES.LOGIN);
  });

  test("não lança erro quando navigation é indefinido", () => {
    expect(() => goBackToLogin(undefined)).not.toThrow();
  });
});
