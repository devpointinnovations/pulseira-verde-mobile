import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { ShieldCheck } from "lucide-react-native";
import { colors } from "../../../theme";
import { goBackToLogin } from "../../../navigation/authNavigation";
import styles from "./css/LoginStyle";

/** Moldura comum das telas de login, recuperação de senha e confirmação de e-mail. */
export default function TelaAuth({ children }) {
  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardAvoidingView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode={Platform.OS === "ios" ? "interactive" : "on-drag"}
          automaticallyAdjustKeyboardInsets={Platform.OS === "ios"}
        >
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

/** Link "Voltar para o login" das telas que trabalham com código por e-mail. */
export function BotaoVoltarAoLogin({ navigation }) {
  return (
    <TouchableOpacity
      style={styles.semContaButtonV2}
      onPress={() => goBackToLogin(navigation)}
      accessibilityRole="button"
      accessibilityLabel="Voltar para o login"
    >
      <Text style={styles.semContaTextV2}>Voltar para o login</Text>
    </TouchableOpacity>
  );
}

/** Aviso de validade do código enviado por e-mail. */
export function AvisoCodigoDeUsoUnico() {
  return (
    <View style={styles.complianceBox}>
      <View style={styles.complianceIcon}>
        <ShieldCheck size={18} color={colors.primary} />
      </View>
      <Text style={styles.complianceText}>
        Por segurança, o código expira em 15 minutos e só pode ser usado uma vez.
      </Text>
    </View>
  );
}
