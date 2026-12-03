import React, { useRef, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { ShieldCheck, Star } from "lucide-react-native";
import CSButton from "../../../components/CSButton";
import { colors, radii, spacing, typography, fontes } from "../../../theme/tokens";
import { ONBOARDING_STEPS } from "../constants/onboardingSteps";
import { concluirOnboarding } from "../service/OnboardingService";

/**
 * Apresentação do novo layout (3 telas): o que o app mostra, o pedido de localização e o
 * pedido de avisos, cada um com o motivo antes da pergunta do sistema. Aparece uma vez;
 * "Pular" e as respostas negativas levam ao app do mesmo jeito.
 */
export default function OnboardingScreen({ navigation }) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const pagerRef = useRef(null);
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const isCompactScreen = height < 780;
  const currentStep = ONBOARDING_STEPS[currentStepIndex];
  const isLastStep = currentStepIndex === ONBOARDING_STEPS.length - 1;

  const finishOnboarding = async () => {
    await concluirOnboarding();
    // Aberta pelo "Como funciona" do Perfil, volta para lá; na primeira abertura, vai às abas.
    if (navigation.canGoBack?.()) {
      navigation.goBack();
    } else {
      navigation.reset({ index: 0, routes: [{ name: "Tabs" }] });
    }
  };

  const goToStep = (targetIndex) => {
    const clampedIndex = Math.max(0, Math.min(ONBOARDING_STEPS.length - 1, targetIndex));
    setCurrentStepIndex(clampedIndex);
    pagerRef.current?.scrollTo?.({ x: clampedIndex * width, animated: true });
  };

  const goToNextStep = () => {
    if (isLastStep) {
      void finishOnboarding();
    } else {
      goToStep(currentStepIndex + 1);
    }
  };

  const handleSwipeEnd = (event) => {
    if (!width) return;
    const offsetX = event?.nativeEvent?.contentOffset?.x ?? 0;
    const nextIndex = Math.max(
      0,
      Math.min(ONBOARDING_STEPS.length - 1, Math.round(offsetX / width))
    );
    if (nextIndex !== currentStepIndex) {
      setCurrentStepIndex(nextIndex);
    }
  };

  const handlePrimaryAction = async () => {
    setIsLoading(true);
    try {
      await currentStep.action?.();
    } catch {
      // Permissão negada ou registro sem rede: a pessoa segue, e o Perfil permite mudar depois.
    } finally {
      setIsLoading(false);
    }
    goToNextStep();
  };

  return (
    <SafeAreaView style={styles.screen} edges={["top", "bottom"]}>
      <StatusBar style="dark" />
      <ScrollView
        ref={pagerRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        scrollEnabled={!isLoading}
        onMomentumScrollEnd={handleSwipeEnd}
        style={styles.pager}
        testID="onboarding-pager"
      >
        {ONBOARDING_STEPS.map((step, index) => {
          const { Icon } = step;
          return (
            <ScrollView
              key={step.title}
              style={{ width }}
              contentContainerStyle={[
                styles.slideContent,
                isCompactScreen && styles.slideContentCompact,
              ]}
              showsVerticalScrollIndicator={false}
              nestedScrollEnabled
              bounces={false}
              accessibilityElementsHidden={index !== currentStepIndex}
              importantForAccessibility={index === currentStepIndex ? "yes" : "no-hide-descendants"}
            >
              <View
                style={[styles.illustration, isCompactScreen && styles.illustrationCompact]}
                importantForAccessibility="no-hide-descendants"
                accessibilityElementsHidden
              >
                <View
                  style={[
                    styles.ring,
                    styles.ringOuter,
                    isCompactScreen && styles.ringOuterCompact,
                  ]}
                />
                <View
                  style={[
                    styles.ring,
                    styles.ringMiddle,
                    isCompactScreen && styles.ringMiddleCompact,
                  ]}
                />
                <View
                  style={[
                    styles.ring,
                    styles.ringInner,
                    isCompactScreen && styles.ringInnerCompact,
                  ]}
                />
                <View style={[styles.iconBadge, isCompactScreen && styles.iconBadgeCompact]}>
                  <Icon size={isCompactScreen ? 36 : 44} color={colors.onPrimary} />
                </View>
                {step.highlights.map(({ Icon: HighlightIcon, text, position }) => (
                  <View
                    key={text}
                    style={[
                      styles.highlight,
                      position === "top"
                        ? [styles.highlightTop, isCompactScreen && styles.highlightTopCompact]
                        : [
                            styles.highlightBottom,
                            isCompactScreen && styles.highlightBottomCompact,
                          ],
                    ]}
                  >
                    <HighlightIcon
                      size={14}
                      color={HighlightIcon === Star ? colors.ratingFilled : colors.onSurface}
                      fill={HighlightIcon === Star ? colors.ratingFilled : "transparent"}
                    />
                    <Text style={styles.highlightText}>{text}</Text>
                  </View>
                ))}
              </View>

              <Text
                style={[styles.title, isCompactScreen && styles.titleCompact]}
                accessibilityRole="header"
              >
                {step.title}
              </Text>
              <Text style={[styles.description, isCompactScreen && styles.descriptionCompact]}>
                {step.description}
              </Text>
              {step.reason ? (
                <View style={styles.reasonBox}>
                  <ShieldCheck size={18} color={colors.primary} />
                  <Text style={styles.reasonText}>{step.reason}</Text>
                </View>
              ) : null}
            </ScrollView>
          );
        })}
      </ScrollView>

      <View style={styles.footer}>
        <View
          style={styles.dots}
          accessibilityLabel={`Tela ${currentStepIndex + 1} de ${ONBOARDING_STEPS.length}`}
        >
          {ONBOARDING_STEPS.map((step, index) => (
            <View
              key={step.title}
              style={[styles.dot, index === currentStepIndex && styles.dotActive]}
            />
          ))}
        </View>
        <CSButton
          label={currentStep.primaryLabel}
          onPress={currentStep.action ? () => void handlePrimaryAction() : goToNextStep}
          loading={isLoading}
          style={styles.primaryButton}
        />
        {currentStep.secondaryLabel ? (
          <CSButton
            label={currentStep.secondaryLabel}
            variant="tertiary"
            onPress={goToNextStep}
            disabled={isLoading}
            style={styles.secondaryButton}
            hitSlop={8}
          />
        ) : null}
      </View>

      <Pressable
        style={[styles.skipButton, { top: insets.top + spacing.s2 }]}
        onPress={() => void finishOnboarding()}
        accessibilityRole="button"
        accessibilityLabel="Pular apresentação"
        hitSlop={12}
      >
        <Text style={styles.skipLabel}>Pular</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  skipButton: {
    position: "absolute",
    right: spacing.s6,
    zIndex: 10,
    minHeight: 44,
    paddingHorizontal: spacing.s2,
    justifyContent: "center",
  },
  skipLabel: { ...typography.labelLg, fontSize: 15, color: colors.onSurfaceVariant },
  pager: {
    flex: 1,
  },
  slideContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.s6,
    paddingTop: spacing.s8,
    paddingBottom: spacing.s4,
    justifyContent: "center",
  },
  slideContentCompact: {
    paddingTop: spacing.s6,
  },
  illustration: {
    height: 280,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.s3,
  },
  illustrationCompact: { height: 200, marginBottom: spacing.s2 },
  ring: {
    position: "absolute",
    borderRadius: radii.full,
    backgroundColor: colors.primaryContainer,
  },
  ringOuter: { width: 260, height: 260, opacity: 0.35 },
  ringOuterCompact: { width: 196, height: 196 },
  ringMiddle: { width: 196, height: 196, opacity: 0.6 },
  ringMiddleCompact: { width: 148, height: 148 },
  ringInner: { width: 132, height: 132 },
  ringInnerCompact: { width: 102, height: 102 },
  iconBadge: {
    width: 96,
    height: 96,
    borderRadius: radii.xxl,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.3,
    shadowRadius: 28,
    elevation: 8,
  },
  iconBadgeCompact: {
    width: 76,
    height: 76,
  },
  highlight: {
    position: "absolute",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.surfaceContainerLowest,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    shadowColor: colors.onSurface,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 4,
  },
  highlightTop: { top: 28, right: 8 },
  highlightTopCompact: { top: 12, right: 8 },
  highlightBottom: { bottom: 32, left: 4 },
  highlightBottomCompact: { bottom: 14, left: 4 },
  highlightText: { ...typography.bodyMd, color: colors.onSurface, fontWeight: "600" },
  title: {
    fontFamily: fontes.texto,
    fontSize: 30,
    lineHeight: 36,
    fontWeight: "800",
    letterSpacing: -0.6,
    color: colors.onSurface,
    marginBottom: spacing.s3,
  },
  titleCompact: { fontSize: 24, lineHeight: 30, marginBottom: spacing.s2 },
  description: {
    fontFamily: fontes.texto,
    fontSize: 17,
    lineHeight: 26,
    color: colors.onSurfaceVariant,
  },
  descriptionCompact: { fontSize: 15, lineHeight: 22 },
  reasonBox: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.outlineVariant,
    backgroundColor: colors.surfaceContainerLowest,
  },
  reasonText: { ...typography.bodyMd, color: colors.onSurfaceVariant, flex: 1 },
  footer: {
    paddingHorizontal: spacing.s6,
    paddingTop: spacing.s2,
    paddingBottom: spacing.s3,
    gap: spacing.s1,
    backgroundColor: colors.surface,
  },
  dots: { flexDirection: "row", gap: 6, marginBottom: spacing.s3 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.outlineVariant },
  dotActive: { width: 24, backgroundColor: colors.primary },
  primaryButton: {
    minHeight: 48,
  },
  secondaryButton: {
    minHeight: 38,
  },
});
