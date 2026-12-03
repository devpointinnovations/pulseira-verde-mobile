import { StyleSheet } from "react-native";
import { colors, shadows, spacing, radii, typography, fontes } from "../../../../theme";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: spacing.s5,
  },
  header: {
    alignItems: "center",
    paddingHorizontal: spacing.s5,
    paddingVertical: spacing.s3,
  },
  headerTitle: {
    ...typography.titleLg,
    fontWeight: "800",
    color: colors.primary,
    letterSpacing: -0.5,
  },
  card: {
    backgroundColor: colors.surfaceContainerLowest,
    marginHorizontal: spacing.s3,
    width: "auto",
    borderRadius: radii.xxl,
    paddingHorizontal: spacing.s4,
    paddingVertical: spacing.s5,
    ...shadows.cloud1,
    alignItems: "center",
    shadowColor: colors.onSurface,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.06,
    shadowRadius: 20,
    elevation: 3,
  },

  imageContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.primaryFixed,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: spacing.s2,
    overflow: "hidden",
  },

  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    marginVertical: spacing.s4,
    gap: spacing.s3,
  },

  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.outlineVariant,
  },

  dividerText: {
    ...typography.bodySm,
    color: colors.onSurfaceVariant,
    fontWeight: "600",
    paddingHorizontal: spacing.s2,
  },

  title: {
    ...typography.headlineSm,
    color: colors.onSurface,
    textAlign: "center",
    marginBottom: spacing.s1,
  },
  subtitle: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    textAlign: "center",
    lineHeight: 20,
    marginBottom: spacing.s4,
    paddingHorizontal: spacing.s2,
  },
  form: {
    width: "100%",
  },
  label: {
    fontFamily: fontes.texto,
    fontSize: 12,
    fontWeight: "700",
    color: colors.onSurfaceVariant,
    marginBottom: spacing.s2,
    letterSpacing: 0.5,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.s4,
    height: 54,
    marginBottom: spacing.s3,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
  },
  inputIcon: {
    marginRight: spacing.s3,
  },
  input: {
    fontFamily: fontes.texto,
    flex: 1,
    color: colors.onSurface,
    fontSize: 15,
  },
  optionsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    marginBottom: spacing.s3,
  },
  checkboxContainer: {
    flexDirection: "row",
    flex: 1,
    flexShrink: 1,
    minWidth: 0,
    alignItems: "center",
    minHeight: 48,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: colors.outlineVariant,
    marginRight: spacing.s3,
  },
  checkboxActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  optionText: {
    fontFamily: fontes.texto,
    fontSize: 13,
    color: colors.onSurfaceVariant,
    flexShrink: 1,
  },
  link: {
    fontFamily: fontes.texto,
    fontSize: 13,
    color: colors.primary,
    fontWeight: "600",
    textAlign: "right",
    flexShrink: 1,
  },
  linkButton: {
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 1,
    marginLeft: spacing.s3,
  },
  loginButton: {
    backgroundColor: colors.primary,
    height: 52,
    borderRadius: radii.lg,
    justifyContent: "center",
    alignItems: "center",
    ...shadows.primaryGlow,
  },
  loginButtonDisabled: {
    opacity: 0.6,
  },
  loginButtonText: {
    fontFamily: fontes.texto,
    color: colors.onPrimary,
    fontSize: 16,
    fontWeight: "700",
  },
  semContaButton: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 48,
  },
  semContaText: {
    fontFamily: fontes.texto,
    fontSize: 14,
    fontWeight: "600",
    color: colors.primary,
  },
  semContaHelper: {
    fontFamily: fontes.texto,
    fontSize: 12,
    color: colors.onSurfaceVariant,
    textAlign: "center",
    marginTop: spacing.s1,
    paddingHorizontal: spacing.s4,
  },
  complianceWrapper: {
    marginHorizontal: spacing.s5,
  },

  complianceBox: {
    flexDirection: "row",
    backgroundColor: colors.surfaceContainerHigh,
    borderRadius: radii.lg,
    padding: spacing.s3,
    marginTop: spacing.s3,
    gap: spacing.s3,
  },
  complianceIcon: {
    marginTop: 2,
  },
  complianceText: {
    fontFamily: fontes.texto,
    flex: 1,
    fontSize: 11,
    color: colors.onSurfaceVariant,
    lineHeight: 16,
  },
  complianceHighlight: {
    fontFamily: fontes.texto,
    fontWeight: "700",
  },
  simpleFooterLink: {
    fontFamily: fontes.texto,
    fontSize: 12,
    color: colors.onSurfaceVariant,
  },

  // ======================================================
  // LOGIN V2 — SEM CARD
  // Nova proposta visual do Pulseira Verde
  // Os estilos antigos permanecem para comparação.
  // ======================================================

  // Container principal
  loginContentV2: {
    width: "100%",
    maxWidth: 440,
    alignSelf: "center",
    paddingHorizontal: spacing.s5,
    paddingTop: spacing.s4,
    alignItems: "center",
  },

  // Identidade visual
  headerV2: {
    alignItems: "center",
    paddingVertical: spacing.s2,
    marginBottom: spacing.s3,
  },

  headerTitleV2: {
    ...typography.headlineSm,
    fontSize: 24,
    fontWeight: "800",
    color: colors.primary,
    letterSpacing: -0.7,
  },

  // Ícone
  imageContainerV2: {
    width: 60,
    height: 60,
    borderRadius: radii.full,
    backgroundColor: colors.primaryFixed,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: spacing.s2,
  },

  // Apresentação
  titleV2: {
    ...typography.headlineSm,
    fontSize: 25,
    lineHeight: 32,
    color: colors.onSurface,
    textAlign: "center",
    marginBottom: spacing.s1,
  },

  subtitleV2: {
    ...typography.bodyMd,
    fontSize: 15,
    lineHeight: 22,
    color: colors.onSurfaceVariant,
    textAlign: "center",
    marginBottom: spacing.s5,
    paddingHorizontal: spacing.s2,
  },

  // Formulário
  formV2: {
    width: "100%",
  },

  labelV2: {
    fontFamily: fontes.texto,
    fontSize: 12,
    fontWeight: "700",
    color: colors.onSurfaceVariant,
    marginBottom: spacing.s2,
    letterSpacing: 0.6,
  },

  inputContainerV2: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surfaceContainerLow,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.s4,
    height: 54,
    marginBottom: spacing.s3,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
  },

  inputIconV2: {
    marginRight: spacing.s3,
  },

  inputV2: {
    fontFamily: fontes.texto,
    flex: 1,
    color: colors.onSurface,
    fontSize: 15,
  },

  // Opções do formulário
  optionsContainerV2: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    marginBottom: spacing.s4,
  },

  checkboxContainerV2: {
    flexDirection: "row",
    flex: 1,
    flexShrink: 1,
    minWidth: 0,
    alignItems: "center",
    minHeight: 48,
  },

  checkboxV2: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.outlineVariant,
    marginRight: spacing.s2,
    alignItems: "center",
    justifyContent: "center",
  },

  checkboxActiveV2: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },

  optionTextV2: {
    fontFamily: fontes.texto,
    fontSize: 13,
    color: colors.onSurfaceVariant,
    flexShrink: 1,
  },

  linkV2: {
    fontFamily: fontes.texto,
    fontSize: 13,
    color: colors.primary,
    fontWeight: "700",
    textAlign: "right",
    flexShrink: 1,
  },

  linkButtonV2: {
    justifyContent: "center",
    alignItems: "center",
    flexShrink: 1,
    marginLeft: spacing.s2,
  },

  // Botão principal
  loginButtonV2: {
    backgroundColor: colors.primary,
    height: 60,
    width: "100%",
    borderRadius: radii.lg,
    justifyContent: "center",
    alignItems: "center",
    ...shadows.primaryGlow,
  },

  loginButtonDisabledV2: {
    opacity: 0.6,
  },

  loginButtonTextV2: {
    fontFamily: fontes.texto,
    color: colors.onPrimary,
    fontSize: 17,
    fontWeight: "700",
  },

  // Divisor
  dividerContainerV2: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    marginVertical: spacing.s3,
    gap: spacing.s3,
  },

  dividerLineV2: {
    flex: 1,
    height: 1,
    backgroundColor: colors.outlineVariant,
  },

  dividerTextV2: {
    ...typography.bodyMd,
    color: colors.onSurfaceVariant,
    fontWeight: "600",
    paddingHorizontal: spacing.s2,
  },

  // Acesso sem conta
  semContaButtonV2: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 48,
  },

  semContaTextV2: {
    fontFamily: fontes.texto,
    fontSize: 15,
    fontWeight: "700",
    color: colors.primary,
  },

  semContaHelperV2: {
    fontFamily: fontes.texto,
    fontSize: 12,
    lineHeight: 18,
    color: colors.onSurfaceVariant,
    textAlign: "center",
    marginTop: spacing.s1,
    paddingHorizontal: spacing.s2,
  },

  // LGPD
  complianceWrapperV2: {
    width: "100%",
    maxWidth: 440,
    alignSelf: "center",
    paddingHorizontal: spacing.s5,
    marginTop: spacing.s5,
  },
});

export default styles;
