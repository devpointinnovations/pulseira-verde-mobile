import AsyncStorage from "@react-native-async-storage/async-storage";
import { iniciarGeofencing } from "../../visitas/service/GeofencingTaskService";
import { solicitarPermissaoNotificacao } from "../../../services/NotificacaoPermissao";
import PerfilService from "../../perfil/service/PerfilService";

const CHAVE = "@saude_monitor:onboardingConcluido";

/**
 * Apresentação de 3 telas do novo layout: aparece uma vez, até a pessoa terminar ou pular.
 * Leitura que falha conta como concluída: o app não pode ficar preso na apresentação.
 */
export async function onboardingConcluido() {
  try {
    return (await AsyncStorage.getItem(CHAVE)) !== null;
  } catch {
    return true;
  }
}

export async function concluirOnboarding() {
  try {
    await AsyncStorage.setItem(CHAVE, new Date().toISOString());
  } catch {
    // Sem gravar, a apresentação volta na próxima abertura; nada se perde.
  }
}

/**
 * Pedido de localização: o mesmo do geofencing (primeiro plano, explicação e "o tempo todo").
 * A decisão vai para o registro de consentimento (E5-05), como no Perfil.
 */
export async function requestLocationPermission() {
  await iniciarGeofencing();
  const status = await PerfilService.permissaoLocalizacao();
  await PerfilService.atualizarConsentimento({ localizacao: status === "granted" });
}

export async function requestNotificationPermission() {
  const granted = await solicitarPermissaoNotificacao();
  await PerfilService.atualizarConsentimento({ notificacoes: granted });
}
