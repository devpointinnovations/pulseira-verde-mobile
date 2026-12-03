import { Bell, Clock, Hospital, MapPin, MessageCircleHeart, Star } from "lucide-react-native";
import {
  requestLocationPermission,
  requestNotificationPermission,
} from "../service/OnboardingService";

export const ONBOARDING_STEPS = [
  {
    Icon: Hospital,
    highlights: [
      { Icon: Star, text: "4,7", position: "top" },
      { Icon: Clock, text: "40 min de espera", position: "bottom" },
    ],
    title: "Saiba qual hospital atende melhor perto de você",
    description:
      "Veja a nota e o tempo de espera de cada hospital, contados por quem passou por lá.",
    primaryLabel: "Continuar",
  },
  {
    Icon: MapPin,
    highlights: [{ Icon: Clock, text: "Chegou às 14:02", position: "bottom" }],
    title: "O app percebe quando você chega ao hospital",
    description:
      "Com a localização ligada, ele conta o tempo da sua visita sozinho. Você não precisa abrir nem apertar nada.",
    reason: "Só usamos sua localização perto de hospitais. Ela nunca é publicada.",
    primaryLabel: "Permitir localização",
    action: requestLocationPermission,
    secondaryLabel: "Agora não",
  },
  {
    Icon: MessageCircleHeart,
    highlights: [{ Icon: Bell, text: "Como foi a visita?", position: "bottom" }],
    title: "Na saída, conte como foi em 1 minuto",
    description:
      "Avisamos quando a visita terminar. Sua avaliação é anônima e ajuda outras pessoas a escolher.",
    primaryLabel: "Ativar avisos",
    action: requestNotificationPermission,
    secondaryLabel: "Começar sem avisos",
  },
];
