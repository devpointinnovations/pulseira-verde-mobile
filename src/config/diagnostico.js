import AsyncStorage from "@react-native-async-storage/async-storage";
import { AppState } from "react-native";
import { limparDados, registrarPasso } from "./monitoramento";

/**
 * Diagnóstico do check-in automático no próprio celular (teste de campo de 07/12/2026).
 *
 * Cada passo do geofencing vai para três lugares:
 * - o logcat do Android, com a etiqueta fixa `[PulseiraVerde]` (`adb logcat -s ReactNativeJS`);
 * - o rastro (breadcrumb) do Sentry, que acompanha o próximo erro ou aviso enviado;
 * - um registro local dos últimos `MAX_REGISTROS` passos, que a pessoa envia pelo Perfil.
 *
 * LGPD: só etapa, horário e números (atraso, status, código de erro). Nada de coordenada,
 * hospital, e-mail ou token; o que vier passa pela mesma limpeza do Sentry.
 */
export const CHAVE_DIAGNOSTICO = "@saude_monitor:diagnostico";
export const MAX_REGISTROS = 300;
export const PREFIXO_LOG = "[PulseiraVerde]";

let gravacao = Promise.resolve();

export async function lerDiagnostico() {
  try {
    const lido = JSON.parse(await AsyncStorage.getItem(CHAVE_DIAGNOSTICO));
    return Array.isArray(lido) ? lido : [];
  } catch {
    return [];
  }
}

async function guardar(registro) {
  const registros = await lerDiagnostico();
  registros.push(registro);
  await AsyncStorage.setItem(CHAVE_DIAGNOSTICO, JSON.stringify(registros.slice(-MAX_REGISTROS)));
}

/**
 * Registra um passo. Nunca lança e não devolve promessa: diagnosticar não pode atrasar nem
 * quebrar o check-in. A gravação segue em fila interna; os testes esperam por `aguardarDiagnostico`.
 */
export function registrarDiagnostico(etapa, dados = {}) {
  try {
    const registro = {
      em: new Date().toISOString(),
      etapa,
      // "active", "background"; no processo que o SO acorda só para a tarefa, costuma vir vazio.
      estadoApp:
        typeof AppState?.currentState === "string" ? AppState.currentState : "desconhecido",
      ...limparDados(dados),
    };
    // eslint-disable-next-line no-console -- é o canal do logcat para a depuração pelo celular.
    console.log(PREFIXO_LOG, etapa, JSON.stringify(registro));
    registrarPasso(etapa, registro);
    gravacao = gravacao.then(() => guardar(registro)).catch(() => {});
  } catch {
    // Sem diagnóstico, o fluxo segue.
  }
}

/** Só para os testes: espera as gravações já pedidas. */
export function aguardarDiagnostico() {
  return gravacao;
}

/** Texto para a pessoa enviar pelo Perfil: um passo por linha, do mais antigo ao mais novo. */
export async function textoDiagnostico() {
  const registros = await lerDiagnostico();
  if (registros.length === 0) {
    return "Nenhum registro do check-in automático neste aparelho.";
  }
  return registros
    .map(({ em, etapa, ...dados }) => `${em} ${etapa} ${JSON.stringify(dados)}`)
    .join("\n");
}

export async function apagarDiagnostico() {
  await gravacao;
  await AsyncStorage.removeItem(CHAVE_DIAGNOSTICO);
}

/** Segundos inteiros entre dois instantes em ms (nunca negativo). */
export function segundosDesde(inicioMs, agoraMs = Date.now()) {
  return Math.max(0, Math.round((agoraMs - inicioMs) / 1000));
}
