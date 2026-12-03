import React, { useRef, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  User,
  UserPlus,
} from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import UserService from "../service/UserService";
import { colors } from "../../../theme";
import CSRodapeLegal, { CSAvisoLgpd } from "../../../components/CSRodapeLegal";
import styles from "./css/UserStyle";
import {
  abrirLinkLegal,
  URL_POLITICA_PRIVACIDADE,
  URL_TERMOS_USO,
  VERSAO_TERMOS,
} from "../../../config/linksLegais";

const HospitalRegisterScreen = ({ navigation }) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const emailInputRef = useRef(null);
  const phoneInputRef = useRef(null);
  const passwordInputRef = useRef(null);

  const handleCadastro = async () => {
    if (!fullName.trim() || !email.trim() || !password) {
      Alert.alert("Campos obrigatorios", "Preencha nome completo, email e senha.");
      return;
    }

    if (!agreeTerms) {
      Alert.alert("Termos de uso", "Voce precisa aceitar os termos para continuar.");
      return;
    }

    try {
      setIsSubmitting(true);

      await UserService.registro({
        fullName,
        email,
        phone,
        password,
        consentimento: { termosUso: true, versaoTermos: VERSAO_TERMOS },
      });

      // Confirmação obrigatória de e-mail (10/09/2026): sem confirmar, o login é
      // recusado. Leva direto para a tela de confirmação em vez de só avisar e
      // deixar o usuário descobrir sozinho no próximo login.
      const emailCadastrado = email.trim();
      setFullName("");
      setEmail("");
      setPhone("");
      setPassword("");
      setAgreeTerms(false);
      Alert.alert("Cadastro realizado", "Enviamos um código de confirmação para o seu e-mail.");
      navigation?.navigate?.("ConfirmarEmail", { email: emailCadastrado });
    } catch (error) {
      Alert.alert("Falha no cadastro", error.message || "Nao foi possivel concluir o cadastro.");
    } finally {
      setIsSubmitting(false);
    }
  };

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
          <View style={styles.header}>
            <TouchableOpacity
              style={styles.backBtn}
              onPress={() => navigation?.goBack?.()}
              accessibilityRole="button"
              accessibilityLabel="Voltar"
            >
              <ArrowLeft size={24} color={colors.primary} />
            </TouchableOpacity>
            <Text style={styles.headerBrand}>Pulseira Verde</Text>
            <View style={styles.headerSpacer} />
          </View>

          <View style={styles.content}>
            <View style={styles.iconCircle}>
              <UserPlus size={28} color={colors.primary} />
            </View>

            <Text style={styles.title}>Crie sua conta</Text>
            <Text style={styles.subtitle}>
              Guarde seu histórico de visitas e suas avaliações. O cadastro é opcional — você já
              pode usar o app sem ele.
            </Text>

            <View style={styles.form}>
              <Text style={styles.label}>NOME COMPLETO</Text>
              <View style={styles.inputContainer}>
                <User size={20} color={colors.outline} style={styles.inputIcon} />
                <TextInput
                  style={styles.input}
                  placeholder="Seu nome completo"
                  placeholderTextColor={colors.outline}
                  value={fullName}
                  onChangeText={setFullName}
                  autoCapitalize="words"
                  returnKeyType="next"
                  onSubmitEditing={() => emailInputRef.current?.focus()}
                />
              </View>

              <Text style={styles.label}>E-MAIL</Text>
              <View style={styles.inputContainer}>
                <Mail size={20} color={colors.outline} style={styles.inputIcon} />
                <TextInput
                  ref={emailInputRef}
                  style={styles.input}
                  placeholder="seu@email.com"
                  placeholderTextColor={colors.outline}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  returnKeyType="next"
                  onSubmitEditing={() => phoneInputRef.current?.focus()}
                />
              </View>

              <Text style={styles.label}>TELEFONE (OPCIONAL)</Text>
              <View style={styles.inputContainer}>
                <Phone size={20} color={colors.outline} style={styles.inputIcon} />
                <TextInput
                  ref={phoneInputRef}
                  style={styles.input}
                  placeholder="(11) 99999-9999"
                  placeholderTextColor={colors.outline}
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                  returnKeyType="next"
                  onSubmitEditing={() => passwordInputRef.current?.focus()}
                />
              </View>

              <Text style={styles.label}>SENHA</Text>
              <View style={styles.inputContainer}>
                <Lock size={20} color={colors.outline} style={styles.inputIcon} />
                <TextInput
                  ref={passwordInputRef}
                  style={styles.input}
                  placeholder="••••••••"
                  placeholderTextColor={colors.outline}
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                  returnKeyType="done"
                />
                <TouchableOpacity
                  style={styles.eyeButton}
                  onPress={() => setShowPassword(!showPassword)}
                  accessibilityRole="button"
                  accessibilityLabel={showPassword ? "Ocultar senha" : "Mostrar senha"}
                  hitSlop={8}
                >
                  {showPassword ? (
                    <EyeOff size={20} color={colors.outline} />
                  ) : (
                    <Eye size={20} color={colors.outline} />
                  )}
                </TouchableOpacity>
              </View>

              <View style={styles.termsContainer}>
                <TouchableOpacity
                  style={[styles.checkbox, agreeTerms && styles.checkboxActive]}
                  onPress={() => setAgreeTerms(!agreeTerms)}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: agreeTerms }}
                  accessibilityLabel="Aceito os Termos de Uso e a Política de Privacidade"
                  hitSlop={12}
                >
                  {agreeTerms ? <Check size={14} color={colors.onPrimary} strokeWidth={3} /> : null}
                </TouchableOpacity>
                <Text style={styles.termsText}>
                  Concordo com os{" "}
                  <Text
                    style={styles.linkText}
                    onPress={() => abrirLinkLegal(URL_TERMOS_USO)}
                    accessibilityRole="link"
                  >
                    Termos de Uso
                  </Text>{" "}
                  e a{" "}
                  <Text
                    style={styles.linkText}
                    onPress={() => abrirLinkLegal(URL_POLITICA_PRIVACIDADE)}
                    accessibilityRole="link"
                  >
                    Política de Privacidade
                  </Text>{" "}
                  da Pulseira Verde.
                </Text>
              </View>

              <TouchableOpacity
                style={[styles.registerButton, isSubmitting && styles.registerButtonDisabled]}
                onPress={handleCadastro}
                disabled={isSubmitting}
                accessibilityRole="button"
                accessibilityLabel={isSubmitting ? "Enviando cadastro" : "Criar conta"}
                accessibilityState={{ disabled: isSubmitting, busy: isSubmitting }}
              >
                <Text style={styles.registerButtonText}>
                  {isSubmitting ? "Enviando..." : "Criar conta"}
                </Text>
                <ArrowRight size={20} color={colors.onPrimary} style={styles.registerButtonIcon} />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.complianceWrapper}>
            <CSAvisoLgpd />
          </View>

          <CSRodapeLegal onPrivacidade={() => navigation?.navigate?.("Privacidade")} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default HospitalRegisterScreen;
