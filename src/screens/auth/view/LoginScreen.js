import React, { useState } from "react";
import { Alert, Pressable, Text, TextInput, TouchableOpacity, View } from "react-native";
import { HeartHandshake, Lock, Mail, Check } from "lucide-react-native";
import LoginService from "../service/LoginService";
import { colors } from "../../../theme";
import CSRodapeLegal, { CSAvisoLgpd } from "../../../components/CSRodapeLegal";
import styles from "./css/LoginStyle";
import TelaAuth from "./TelaAuth";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberDevice, setRememberDevice] = useState(false);
  const [loading, setLoading] = useState(false);

  // Após o login bem-sucedido volta para a área logada: a tela Perfil (Padrao-UI-UX
  // v2.0 §4.1 — estado de sucesso do Login/Cadastro "Navega para Perfil"). É lá que o
  // usuário vê os dados da conta e o histórico de visitas/feedbacks (E5-03/RN-22).
  // O PerfilStack está dentro da aba Perfil; "Perfil" é a rota raiz desse stack, então
  // o navigate volta à tela Perfil, que já mostra a conta: o `LoginService` grava o
  // usuário na sessão global (`core/stores/sessaoStore`).
  const redirectToAreaLogada = () => {
    navigation?.navigate?.("Perfil");
  };

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Atencao", "Preencha e-mail/usuario e senha.");
      return;
    }

    setLoading(true);

    try {
      await LoginService.login({ email, password, rememberDevice });
      redirectToAreaLogada();
    } catch (error) {
      // Confirmação obrigatória de e-mail (10/09/2026): em vez de só informar o
      // erro, leva direto para a tela de confirmação — a credencial está correta,
      // só falta esse passo.
      if (error.data?.code === "EMAIL_NAO_CONFIRMADO") {
        navigation?.navigate?.("ConfirmarEmail", { email: email.trim() });
        return;
      }
      Alert.alert("Erro no login", error.message || "Erro inesperado.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <TelaAuth>
      {/* Main Card */}
      <View style={styles.loginContentV2}>
        <View style={styles.headerV2}>
          <Text style={styles.headerTitleV2}>Pulseira Verde </Text>
        </View>

        <View style={styles.imageContainerV2}>
          <HeartHandshake size={44} color={colors.primary} />
        </View>

        <Text style={styles.titleV2}>Sua conta</Text>
        <Text style={styles.subtitleV2}>
          Entre para acompanhar seu histórico de visitas e suas avaliações.
        </Text>

        {/* Form */}
        <View style={styles.formV2}>
          {/* Email */}
          <Text style={styles.labelV2}>E-MAIL OU USUÁRIO</Text>
          <View style={styles.inputContainer}>
            <Mail size={20} color={colors.outline} style={styles.inputIconV2} />
            <TextInput
              style={styles.inputV2}
              placeholder="E-mail ou Nome de Usuario"
              placeholderTextColor={colors.outline}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          {/* Senha */}
          <Text style={styles.labelV2}>SENHA</Text>
          <View style={styles.inputContainerV2}>
            <Lock size={20} color={colors.outline} style={styles.inputIconV2} />
            <TextInput
              style={styles.inputV2}
              placeholder="••••••••"
              placeholderTextColor={colors.outline}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>

          {/* Options */}
          <View style={styles.optionsContainerV2}>
            <Pressable
              style={styles.checkboxContainerV2}
              onPress={() => setRememberDevice(!rememberDevice)}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: rememberDevice }}
              accessibilityLabel="Lembrar este dispositivo"
            >
              <View style={[styles.checkboxV2, rememberDevice && styles.checkboxActiveV2]}>
                {rememberDevice ? (
                  <Check size={14} color={colors.onPrimary} strokeWidth={3} />
                ) : null}
              </View>
              <Text style={styles.optionText}>Lembrar este dispositivo</Text>
            </Pressable>

            <TouchableOpacity
              style={styles.linkButtonV2}
              onPress={() => navigation?.navigate?.("EsqueciSenha")}
              accessibilityRole="button"
              accessibilityLabel="Esqueci minha senha"
            >
              <Text style={styles.linkV2}>Esqueci minha senha</Text>
            </TouchableOpacity>
          </View>

          {/* Login Button */}
          <TouchableOpacity
            style={[styles.loginButtonV2, loading && styles.loginButtonDisabledV2]}
            onPress={handleLogin}
            disabled={loading}
            accessibilityRole="button"
            accessibilityLabel={loading ? "Entrando" : "Entrar"}
            accessibilityState={{ disabled: loading, busy: loading }}
          >
            <Text style={styles.loginButtonTextV2}>{loading ? "Entrando…" : "Entrar"}</Text>
          </TouchableOpacity>
          <View style={styles.dividerContainerV2}>
            <View style={styles.dividerLineV2} />

            <Text style={styles.dividerTextV2}>ou</Text>

            <View style={styles.dividerLineV2} />
          </View>
          <TouchableOpacity
            style={styles.semContaButtonV2}
            onPress={() => navigation.goBack?.()}
            accessibilityRole="button"
            accessibilityLabel="Continuar sem conta"
          >
            <Text style={styles.semContaTextV2}>Continuar sem conta</Text>
          </TouchableOpacity>
          <Text style={styles.semContaHelperV2}>
            Você pode usar o app sem se cadastrar. A conta serve só para guardar seu histórico e
            suas avaliações.
          </Text>
        </View>
      </View>
      <View style={styles.complianceWrapperV2}>
        <CSAvisoLgpd />
      </View>

      <CSRodapeLegal
        onPrivacidade={() => navigation.navigate?.("Privacidade")}
        linkStyle={styles.link}
      />
    </TelaAuth>
  );
}
