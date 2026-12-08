/**
 * Tela Perfil → Dados e Privacidade (E5-01, E5-04, E5-05).
 *
 * Foco na revogação nativa do consentimento (E5-05): a decisão é auditada no
 * backend, o usuário é levado às configurações do sistema operacional e o app
 * reconhece a mudança quando volta do SO (`AppState`).
 */
import React from "react";
import { Alert, AppState, Linking, Share } from "react-native";
import { render, fireEvent, screen, waitFor, act } from "@testing-library/react-native";
import PerfilScreen from "../../../screens/perfil/view/PerfilScreen";
import PerfilService from "../../../screens/perfil/service/PerfilService";
import LoginService from "../../../screens/auth/service/LoginService";
import { definirUsuarioDaSessao, sessaoStore } from "../../../core/stores/sessaoStore";

jest.mock("../../../screens/perfil/service/PerfilService");
jest.mock("../../../screens/auth/service/LoginService");
jest.mock("../../../config/diagnostico", () => ({
  __esModule: true,
  textoDiagnostico: jest.fn(async () => "2026-12-07T13:00:00.000Z entrada.confirmada {}"),
}));

jest.mock("@react-navigation/native", () => ({
  useFocusEffect: (callback) => {
    const React = require("react");
    React.useEffect(() => {
      callback();
    }, [callback]);
  },
}));

const NAVEGACAO = { navigate: jest.fn() };

/** Dispara o botão destrutivo do `Alert.alert` de confirmação. */
function confirmarNoAlerta(rotulo) {
  const botoes = Alert.alert.mock.calls.at(-1)[2];
  return botoes.find((b) => b.text === rotulo).onPress();
}

describe("PerfilScreen (E5-05 — revogação nativa)", () => {
  let ouvintesAppState;

  beforeEach(() => {
    jest.clearAllMocks();
    ouvintesAppState = [];

    jest.spyOn(Alert, "alert").mockImplementation(() => {});
    jest.spyOn(Linking, "openSettings").mockResolvedValue(undefined);
    jest.spyOn(AppState, "addEventListener").mockImplementation((_evento, ouvinte) => {
      ouvintesAppState.push(ouvinte);
      return { remove: jest.fn() };
    });

    definirUsuarioDaSessao({ id: "u1", nome: "Marina", email: "marina@email.com" });
    PerfilService.permissaoLocalizacao.mockResolvedValue("granted");
    PerfilService.atualizarConsentimento.mockResolvedValue({});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  async function renderizar() {
    render(<PerfilScreen navigation={NAVEGACAO} />);
    // Espera pela seção "Suas preferências", que só aparece depois do carregamento (o
    // título "Perfil" fica fora do ScrollView e é pintado durante o carregamento).
    await screen.findByText("Suas preferências");
  }

  test("antes de ler o usuário gravado, fica em carregamento em vez de mostrar o convite ao login", async () => {
    sessaoStore.setState({ usuario: null, hidratada: false });
    render(<PerfilScreen navigation={NAVEGACAO} />);
    await waitFor(() => expect(PerfilService.permissaoLocalizacao).toHaveBeenCalled());

    expect(screen.queryByText("Conta opcional")).toBeNull();

    act(() => definirUsuarioDaSessao({ id: "u1", nome: "Marina" }));
    expect(await screen.findByText("Marina")).toBeTruthy();
  });

  test("mostra a conta a partir da sessão global", async () => {
    await renderizar();

    expect(screen.getByText("Marina")).toBeTruthy();
    expect(screen.getByText("marina@email.com")).toBeTruthy();
  });

  test("sessão encerrada fora da tela (interceptor 401) troca a conta pelo convite ao login na hora", async () => {
    await renderizar();
    expect(screen.getByText("Marina")).toBeTruthy();

    act(() => definirUsuarioDaSessao(null));

    expect(screen.queryByText("Marina")).toBeNull();
    expect(screen.getByText("Conta opcional")).toBeTruthy();
  });

  test("Sair da conta delega o logout ao serviço, que atualiza a sessão", async () => {
    PerfilService.deslogar.mockImplementation(async () => definirUsuarioDaSessao(null));
    await renderizar();

    await act(async () => {
      fireEvent.press(screen.getByLabelText("Sair da conta"));
    });

    expect(PerfilService.deslogar).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Conta opcional")).toBeTruthy();
  });

  test("excluir a conta chama o serviço e confirma ao usuário", async () => {
    LoginService.excluirConta.mockImplementation(async () => definirUsuarioDaSessao(null));
    await renderizar();

    fireEvent.press(screen.getByLabelText("Excluir conta e dados pessoais"));
    await act(async () => {
      await confirmarNoAlerta("Excluir");
    });

    expect(LoginService.excluirConta).toHaveBeenCalledTimes(1);
    expect(Alert.alert).toHaveBeenLastCalledWith("Conta excluída", expect.any(String));
  });

  test("revoga: audita no backend e abre as configurações do sistema", async () => {
    await renderizar();

    fireEvent.press(screen.getByLabelText("Revogar permissão de localização"));
    await act(async () => {
      await confirmarNoAlerta("Revogar");
    });

    expect(PerfilService.atualizarConsentimento).toHaveBeenCalledWith({ localizacao: false });
    expect(Linking.openSettings).toHaveBeenCalledTimes(1);
  });

  test("orienta manualmente quando não é possível abrir as configurações", async () => {
    Linking.openSettings.mockRejectedValue(new Error("indisponível"));
    await renderizar();

    fireEvent.press(screen.getByLabelText("Revogar permissão de localização"));
    await act(async () => {
      await confirmarNoAlerta("Revogar");
    });

    expect(Alert.alert).toHaveBeenLastCalledWith(
      "Revogar no sistema",
      expect.stringContaining("configurações de privacidade do dispositivo")
    );
  });

  test("ao voltar do sistema, reflete a permissão desativada e registra a decisão", async () => {
    await renderizar();
    expect(screen.getByText(/^Ativa/)).toBeTruthy();

    PerfilService.permissaoLocalizacao.mockResolvedValue("denied");
    await act(async () => {
      await Promise.all(ouvintesAppState.map((ouvinte) => ouvinte("active")));
    });

    await waitFor(() => expect(screen.getByText(/^Desativada/)).toBeTruthy());
    expect(PerfilService.atualizarConsentimento).toHaveBeenCalledWith({ localizacao: false });
  });

  test("não registra nada quando a permissão não mudou", async () => {
    await renderizar();

    await act(async () => {
      await Promise.all(ouvintesAppState.map((ouvinte) => ouvinte("active")));
    });

    expect(PerfilService.atualizarConsentimento).not.toHaveBeenCalled();
  });

  test("conceder a permissão também é auditado", async () => {
    PerfilService.permissaoLocalizacao.mockResolvedValue("denied");
    PerfilService.solicitarPermissaoLocalizacao.mockResolvedValue("granted");
    await renderizar();

    await act(async () => {
      fireEvent.press(screen.getByLabelText("Permitir localização"));
    });

    expect(PerfilService.atualizarConsentimento).toHaveBeenCalledWith({ localizacao: true });
  });

  test("as linhas do menu levam à sugestão de hospital, aos avisos e à privacidade", async () => {
    await renderizar();
    fireEvent.press(screen.getByLabelText("Sugerir um hospital"));
    fireEvent.press(screen.getByLabelText("Como funciona"));
    fireEvent.press(screen.getByLabelText("Gerenciar notificações"));
    fireEvent.press(screen.getByLabelText("Ler Política de Privacidade e Termos de Uso"));

    expect(NAVEGACAO.navigate).toHaveBeenCalledWith("Inicio", { screen: "SugerirHospital" });
    expect(NAVEGACAO.navigate).toHaveBeenCalledWith("Onboarding");
    expect(NAVEGACAO.navigate).toHaveBeenCalledWith("Notificacoes");
    expect(NAVEGACAO.navigate).toHaveBeenCalledWith("Privacidade");
  });
});

describe("PerfilScreen (diagnóstico do check-in automático, 07/12/2026)", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(Alert, "alert").mockImplementation(() => {});
    jest.spyOn(AppState, "addEventListener").mockImplementation(() => ({ remove: jest.fn() }));
    definirUsuarioDaSessao({ id: "u1", nome: "Marina" });
    PerfilService.permissaoLocalizacao.mockResolvedValue("granted");
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("nos APKs de teste, envia o registro de entradas e saídas pelo compartilhamento do sistema", async () => {
    const compartilhar = jest.spyOn(Share, "share").mockResolvedValue({ action: "sharedAction" });
    render(<PerfilScreen navigation={NAVEGACAO} />);

    fireEvent.press(await screen.findByText("Diagnóstico do check-in automático"));

    await waitFor(() =>
      expect(compartilhar).toHaveBeenCalledWith({
        title: "Diagnóstico do check-in automático",
        message: "2026-12-07T13:00:00.000Z entrada.confirmada {}",
      })
    );
  });

  test("se o compartilhamento falhar, avisa em vez de quebrar a tela", async () => {
    jest.spyOn(Share, "share").mockRejectedValue(new Error("indisponível"));
    render(<PerfilScreen navigation={NAVEGACAO} />);

    fireEvent.press(await screen.findByText("Diagnóstico do check-in automático"));

    await waitFor(() =>
      expect(Alert.alert).toHaveBeenCalledWith("Diagnóstico", "Não foi possível abrir o compartilhamento agora.")
    );
  });

  test("em produção a linha não aparece", async () => {
    const anterior = process.env.EXPO_PUBLIC_AMBIENTE;
    process.env.EXPO_PUBLIC_AMBIENTE = "prod";
    try {
      render(<PerfilScreen navigation={NAVEGACAO} />);
      await screen.findByText("Suas preferências");
      expect(screen.queryByText("Diagnóstico do check-in automático")).toBeNull();
    } finally {
      process.env.EXPO_PUBLIC_AMBIENTE = anterior;
    }
  });
});
