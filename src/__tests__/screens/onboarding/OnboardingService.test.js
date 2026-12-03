import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  concluirOnboarding,
  onboardingConcluido,
  requestLocationPermission,
  requestNotificationPermission,
} from "../../../screens/onboarding/service/OnboardingService";
import { iniciarGeofencing } from "../../../screens/visitas/service/GeofencingTaskService";
import { solicitarPermissaoNotificacao } from "../../../services/NotificacaoPermissao";
import PerfilService from "../../../screens/perfil/service/PerfilService";

jest.mock("../../../screens/visitas/service/GeofencingTaskService", () => ({
  iniciarGeofencing: jest.fn(),
}));
jest.mock("../../../services/NotificacaoPermissao", () => ({
  solicitarPermissaoNotificacao: jest.fn(),
}));
jest.mock("../../../screens/perfil/service/PerfilService", () => ({
  __esModule: true,
  default: {
    permissaoLocalizacao: jest.fn(),
    atualizarConsentimento: jest.fn(),
  },
}));

describe("OnboardingService", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    AsyncStorage.__reset();
  });

  it("começa pendente e fica concluída depois de gravar", async () => {
    expect(await onboardingConcluido()).toBe(false);
    await concluirOnboarding();
    expect(await onboardingConcluido()).toBe(true);
  });

  it("falha ao ler ou gravar não prende o app na apresentação", async () => {
    const getItem = jest.spyOn(AsyncStorage, "getItem").mockRejectedValueOnce(new Error("disco"));
    expect(await onboardingConcluido()).toBe(true);
    getItem.mockRestore();

    const setItem = jest.spyOn(AsyncStorage, "setItem").mockRejectedValueOnce(new Error("disco"));
    await expect(concluirOnboarding()).resolves.toBeUndefined();
    setItem.mockRestore();
  });

  it("requestLocationPermission inicia geofencing e registra consentimento conforme o status", async () => {
    iniciarGeofencing.mockResolvedValue(undefined);
    PerfilService.permissaoLocalizacao.mockResolvedValueOnce("granted");
    PerfilService.atualizarConsentimento.mockResolvedValue(null);

    await requestLocationPermission();

    expect(iniciarGeofencing).toHaveBeenCalledTimes(1);
    expect(PerfilService.atualizarConsentimento).toHaveBeenCalledWith({ localizacao: true });

    PerfilService.permissaoLocalizacao.mockResolvedValueOnce("denied");
    await requestLocationPermission();

    expect(PerfilService.atualizarConsentimento).toHaveBeenLastCalledWith({ localizacao: false });
  });

  it("requestNotificationPermission solicita permissão e registra consentimento", async () => {
    solicitarPermissaoNotificacao.mockResolvedValueOnce(true);
    PerfilService.atualizarConsentimento.mockResolvedValue(null);

    await requestNotificationPermission();
    expect(PerfilService.atualizarConsentimento).toHaveBeenCalledWith({ notificacoes: true });

    solicitarPermissaoNotificacao.mockResolvedValueOnce(false);
    await requestNotificationPermission();
    expect(PerfilService.atualizarConsentimento).toHaveBeenLastCalledWith({ notificacoes: false });
  });
});
