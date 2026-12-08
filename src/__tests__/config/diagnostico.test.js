/**
 * Diagnóstico do check-in automático pelo celular (teste de campo de 07/12/2026): cada passo
 * vai ao logcat, ao rastro do Sentry e a um registro local que a pessoa envia pelo Perfil.
 */
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Sentry from "@sentry/react-native";
import {
  CHAVE_DIAGNOSTICO,
  MAX_REGISTROS,
  apagarDiagnostico,
  aguardarDiagnostico,
  lerDiagnostico,
  registrarDiagnostico,
  segundosDesde,
  textoDiagnostico,
} from "../../config/diagnostico";
import { _reiniciarParaTeste, iniciarMonitoramento } from "../../config/monitoramento";

/** Registra e espera a gravação no AsyncStorage, para ler o resultado em seguida. */
const registrarEsperando = async (etapa, dados) => {
  registrarDiagnostico(etapa, dados);
  await aguardarDiagnostico();
};

describe("diagnóstico do check-in automático", () => {
  beforeEach(() => {
    AsyncStorage.__reset();
    _reiniciarParaTeste();
    jest.spyOn(console, "log").mockImplementation(() => {});
    jest.useFakeTimers();
    jest.setSystemTime(Date.parse("2026-12-07T13:00:00.000Z"));
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  test("guarda o passo com horário, etapa e estado do app", async () => {
    await registrarEsperando("entrada.confirmada", { gatilho: "tarefa", atrasoSegundos: 121 });

    expect(await lerDiagnostico()).toEqual([
      {
        em: "2026-12-07T13:00:00.000Z",
        etapa: "entrada.confirmada",
        estadoApp: expect.any(String),
        gatilho: "tarefa",
        atrasoSegundos: 121,
      },
    ]);
  });

  test("escreve no logcat com a etiqueta fixa para filtrar no adb", async () => {
    await registrarEsperando("acompanhamento.recusado", {
      codigo: "ERR_FOREGROUND_SERVICE_START_NOT_ALLOWED",
    });

    expect(console.log).toHaveBeenCalledWith(
      "[PulseiraVerde]",
      "acompanhamento.recusado",
      expect.stringContaining('"codigo":"ERR_FOREGROUND_SERVICE_START_NOT_ALLOWED"')
    );
  });

  test("nunca guarda coordenada nem e-mail", async () => {
    await registrarEsperando("x", {
      latitude: -15.9023,
      email: "a@b.com",
      mensagem: "em -15.902312",
    });

    const [registro] = await lerDiagnostico();
    expect(registro).toMatchObject({
      latitude: "[removido]",
      email: "[removido]",
      mensagem: "em [coord]",
    });
  });

  test("com o Sentry ligado, o passo vira rastro", async () => {
    iniciarMonitoramento({ dsn: "https://chave@o1.ingest.us.sentry.io/2" });

    await registrarEsperando("evento.entrada", { pendente: true });

    expect(Sentry.addBreadcrumb).toHaveBeenCalledWith(
      expect.objectContaining({ category: "geofencing", message: "evento.entrada" })
    );
  });

  test(`fica só com os últimos ${MAX_REGISTROS} passos`, async () => {
    const antigos = Array.from({ length: MAX_REGISTROS }, (_, i) => ({
      em: "x",
      etapa: `antigo.${i}`,
    }));
    await AsyncStorage.setItem(CHAVE_DIAGNOSTICO, JSON.stringify(antigos));

    await registrarEsperando("novo");

    const registros = await lerDiagnostico();
    expect(registros).toHaveLength(MAX_REGISTROS);
    expect(registros[0].etapa).toBe("antigo.1");
    expect(registros.at(-1).etapa).toBe("novo");
  });

  test("passos simultâneos não se apagam", async () => {
    registrarDiagnostico("a");
    registrarDiagnostico("b");
    registrarDiagnostico("c");
    await aguardarDiagnostico();

    expect((await lerDiagnostico()).map((r) => r.etapa)).toEqual(["a", "b", "c"]);
  });

  test("registro corrompido é tratado como vazio", async () => {
    await AsyncStorage.setItem(CHAVE_DIAGNOSTICO, "{corrompido");

    expect(await lerDiagnostico()).toEqual([]);
  });

  test("o texto para envio tem um passo por linha", async () => {
    await registrarEsperando("evento.entrada", { pendente: true });
    await registrarEsperando("entrada.confirmada", { gatilho: "tarefa" });

    const texto = await textoDiagnostico();

    expect(texto.split("\n")).toHaveLength(2);
    expect(texto).toMatch(/^2026-12-07T13:00:00.000Z evento.entrada /);
    expect(texto).toContain('"gatilho":"tarefa"');
  });

  test("sem passos, o texto diz isso", async () => {
    expect(await textoDiagnostico()).toBe("Nenhum registro do check-in automático neste aparelho.");
  });

  test("apagar limpa o registro", async () => {
    await registrarEsperando("x");
    await apagarDiagnostico();

    expect(await lerDiagnostico()).toEqual([]);
  });

  test("segundosDesde arredonda e nunca é negativo", () => {
    expect(segundosDesde(Date.now() - 1500)).toBe(2);
    expect(segundosDesde(Date.now() + 5000)).toBe(0);
  });
});
