import React, { useRef, useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";
import { KeyRound, Lock, Mail } from "lucide-react-native";
import LoginService from "../service/LoginService";
import { colors } from "../../../theme";
import styles from "./css/LoginStyle";
import { goBackToLogin } from "../../../navigation/authNavigation";
import TelaAuth, { AvisoCodigoDeUsoUnico, BotaoVoltarAoLogin } from "./TelaAuth";

/**
 * "Esqueci minha senha" (E8-05/BUG-03): pede o código por e-mail, depois confirma o
 * código e a nova senha. Duas etapas numa única tela — mesmo padrão de tela única com
 * estado local que o `LoginScreen` já usa.
 */
export default function EsqueciSenhaScreen({ navigation }) {
  const [etapa, setEtapa] = useState("email");
  const [email, setEmail] = useState("");
  const [codigo, setCodigo] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [loading, setLoading] = useState(false);

  const novaSenhaRef = useRef(null);
  const confirmarSenhaRef = useRef(null);

  const handleEnviarCodigo = async () => {
    if (!email.trim()) {
      Alert.alert("Atenção", "Informe seu e-mail.");
      return;
    }

    setLoading(true);
    try {
      await LoginService.esqueciSenha(email.trim());
      setEtapa("codigo");
      Alert.alert(
        "Verifique seu e-mail",
        "Se o e-mail existir, você receberá um código de 6 dígitos para redefinir sua senha."
      );
    } catch (error) {
      Alert.alert("Erro", error.message || "Não foi possível enviar o código agora.");
    } finally {
      setLoading(false);
    }
  };

  const handleRedefinirSenha = async () => {
    if (!codigo.trim() || !novaSenha.trim() || !confirmarSenha.trim()) {
      Alert.alert("Atenção", "Preencha o código e a nova senha.");
      return;
    }
    if (novaSenha !== confirmarSenha) {
      Alert.alert("Atenção", "As senhas não coincidem.");
      return;
    }

    setLoading(true);
    try {
      await LoginService.redefinirSenha({ email: email.trim(), codigo: codigo.trim(), novaSenha });
      Alert.alert("Pronto", "Senha redefinida com sucesso. Faça login com a nova senha.");
      goBackToLogin(navigation);
    } catch (error) {
      Alert.alert("Erro", error.message || "Não foi possível redefinir a senha.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <TelaAuth>
      <View style={styles.loginContentV2}>
        <View style={styles.headerV2}>
          <Text style={styles.headerTitleV2}>Pulseira Verde</Text>
        </View>

        <View style={styles.imageContainerV2}>
          <KeyRound size={28} color={colors.primary} />
        </View>

        <Text style={styles.titleV2}>Esqueci minha senha</Text>
        <Text style={styles.subtitleV2}>
          {etapa === "email"
            ? "Informe o e-mail da sua conta para receber um código de redefinição."
            : `Digite o código enviado para ${email.trim()} e escolha sua nova senha.`}
        </Text>

        <View style={styles.formV2}>
          {etapa === "email" ? (
            <>
              <Text style={styles.labelV2}>E-MAIL</Text>
              <View style={styles.inputContainerV2}>
                <Mail size={20} color={colors.outline} style={styles.inputIconV2} />
                <TextInput
                  style={styles.inputV2}
                  placeholder="seu-email@exemplo.com"
                  placeholderTextColor={colors.outline}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  returnKeyType="done"
                />
              </View>

              <TouchableOpacity
                style={[styles.loginButtonV2, loading && styles.loginButtonDisabledV2]}
                onPress={handleEnviarCodigo}
                disabled={loading}
                accessibilityRole="button"
                accessibilityLabel={loading ? "Enviando código" : "Enviar código"}
                accessibilityState={{ disabled: loading, busy: loading }}
              >
                <Text style={styles.loginButtonTextV2}>
                  {loading ? "Enviando…" : "Enviar código"}
                </Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <Text style={styles.labelV2}>CÓDIGO (6 DÍGITOS)</Text>
              <View style={styles.inputContainerV2}>
                <KeyRound size={20} color={colors.outline} style={styles.inputIconV2} />
                <TextInput
                  style={styles.inputV2}
                  placeholder="000000"
                  placeholderTextColor={colors.outline}
                  value={codigo}
                  onChangeText={setCodigo}
                  keyboardType="number-pad"
                  maxLength={6}
                  returnKeyType="next"
                  onSubmitEditing={() => novaSenhaRef.current?.focus()}
                />
              </View>

              <Text style={styles.labelV2}>NOVA SENHA</Text>
              <View style={styles.inputContainerV2}>
                <Lock size={20} color={colors.outline} style={styles.inputIconV2} />
                <TextInput
                  ref={novaSenhaRef}
                  style={styles.inputV2}
                  placeholder="Nova senha"
                  placeholderTextColor={colors.outline}
                  value={novaSenha}
                  onChangeText={setNovaSenha}
                  secureTextEntry
                  returnKeyType="next"
                  onSubmitEditing={() => confirmarSenhaRef.current?.focus()}
                />
              </View>

              <Text style={styles.labelV2}>CONFIRMAR NOVA SENHA</Text>
              <View style={styles.inputContainerV2}>
                <Lock size={20} color={colors.outline} style={styles.inputIconV2} />
                <TextInput
                  ref={confirmarSenhaRef}
                  style={styles.inputV2}
                  placeholder="Confirmar nova senha"
                  placeholderTextColor={colors.outline}
                  value={confirmarSenha}
                  onChangeText={setConfirmarSenha}
                  secureTextEntry
                  returnKeyType="done"
                />
              </View>

              <TouchableOpacity
                style={[styles.loginButtonV2, loading && styles.loginButtonDisabledV2]}
                onPress={handleRedefinirSenha}
                disabled={loading}
                accessibilityRole="button"
                accessibilityLabel={loading ? "Redefinindo senha" : "Redefinir senha"}
                accessibilityState={{ disabled: loading, busy: loading }}
              >
                <Text style={styles.loginButtonTextV2}>
                  {loading ? "Redefinindo…" : "Redefinir senha"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.semContaButtonV2}
                onPress={() => setEtapa("email")}
                accessibilityRole="button"
                accessibilityLabel="Reenviar código"
              >
                <Text style={styles.semContaTextV2}>Reenviar código</Text>
              </TouchableOpacity>
            </>
          )}

          <BotaoVoltarAoLogin navigation={navigation} />
        </View>
      </View>

      <View style={styles.complianceWrapperV2}>
        <AvisoCodigoDeUsoUnico />
      </View>
    </TelaAuth>
  );
}
