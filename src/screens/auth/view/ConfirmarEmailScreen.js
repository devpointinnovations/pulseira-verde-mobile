import React, { useRef, useState } from "react";
import { Alert, Text, TextInput, TouchableOpacity, View } from "react-native";
import { KeyRound, Mail } from "lucide-react-native";
import LoginService from "../service/LoginService";
import { colors } from "../../../theme";
import styles from "./css/LoginStyle";
import { goBackToLogin } from "../../../navigation/authNavigation";
import TelaAuth, { AvisoCodigoDeUsoUnico, BotaoVoltarAoLogin } from "./TelaAuth";

/**
 * Confirmação obrigatória de e-mail no cadastro (10/09/2026): sem confirmar, o login é
 * recusado (403 EMAIL_NAO_CONFIRMADO). Alcançada de dois lugares — sucesso do cadastro
 * (`UserScreen`) e o próprio `LoginScreen`, quando o login tropeça nesse bloqueio — os
 * dois já chegam com o e-mail via `route.params.email`.
 */
export default function ConfirmarEmailScreen({ navigation, route }) {
  const [email, setEmail] = useState(route?.params?.email?.trim() || "");
  const [codigo, setCodigo] = useState("");
  const [loading, setLoading] = useState(false);
  const [reenviando, setReenviando] = useState(false);

  const codigoInputRef = useRef(null);

  const handleConfirmar = async () => {
    if (!email.trim() || !codigo.trim()) {
      Alert.alert("Atenção", "Informe seu e-mail e o código recebido.");
      return;
    }

    setLoading(true);
    try {
      await LoginService.confirmarEmail({ email: email.trim(), codigo: codigo.trim() });
      Alert.alert("Pronto", "E-mail confirmado com sucesso. Faça login para continuar.");
      goBackToLogin(navigation);
    } catch (error) {
      Alert.alert("Erro", error.message || "Não foi possível confirmar o e-mail.");
    } finally {
      setLoading(false);
    }
  };

  const handleReenviar = async () => {
    if (!email.trim()) {
      Alert.alert("Atenção", "Informe seu e-mail.");
      return;
    }

    setReenviando(true);
    try {
      await LoginService.reenviarConfirmacaoEmail(email.trim());
      Alert.alert(
        "Verifique seu e-mail",
        "Se o e-mail existir e ainda não estiver confirmado, você receberá um novo código."
      );
    } catch (error) {
      Alert.alert("Erro", error.message || "Não foi possível reenviar o código agora.");
    } finally {
      setReenviando(false);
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

        <Text style={styles.titleV2}>Confirme seu e-mail</Text>
        <Text style={styles.subtitleV2}>
          Enviamos um código de 6 dígitos para o e-mail do seu cadastro. Digite-o abaixo para
          liberar o login.
        </Text>

        <View style={styles.formV2}>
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
              returnKeyType="next"
              onSubmitEditing={() => codigoInputRef.current?.focus()}
            />
          </View>

          <Text style={styles.labelV2}>CÓDIGO (6 DÍGITOS)</Text>
          <View style={styles.inputContainerV2}>
            <KeyRound size={20} color={colors.outline} style={styles.inputIconV2} />
            <TextInput
              ref={codigoInputRef}
              style={styles.inputV2}
              placeholder="000000"
              placeholderTextColor={colors.outline}
              value={codigo}
              onChangeText={setCodigo}
              keyboardType="number-pad"
              maxLength={6}
              returnKeyType="done"
            />
          </View>

          <TouchableOpacity
            style={[styles.loginButtonV2, loading && styles.loginButtonDisabledV2]}
            onPress={handleConfirmar}
            disabled={loading}
            accessibilityRole="button"
            accessibilityLabel={loading ? "Confirmando" : "Confirmar"}
            accessibilityState={{ disabled: loading, busy: loading }}
          >
            <Text style={styles.loginButtonTextV2}>{loading ? "Confirmando…" : "Confirmar"}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.semContaButtonV2}
            onPress={handleReenviar}
            disabled={reenviando}
            accessibilityRole="button"
            accessibilityLabel={reenviando ? "Reenviando código" : "Reenviar código"}
          >
            <Text style={styles.semContaTextV2}>
              {reenviando ? "Reenviando…" : "Reenviar código"}
            </Text>
          </TouchableOpacity>

          <BotaoVoltarAoLogin navigation={navigation} />
        </View>
      </View>

      <View style={styles.complianceWrapperV2}>
        <AvisoCodigoDeUsoUnico />
      </View>
    </TelaAuth>
  );
}
