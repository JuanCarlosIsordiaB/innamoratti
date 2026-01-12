import { PairingRecommendation } from "../types";

export const getPairingRecommendation = async (
  mood: string
): Promise<PairingRecommendation> => {
  // Modo demo: siempre retorna recomendaciones predefinidas
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        focaccia: "Clásica al Romero",
        coffee: "Cappuccino Artesanal",
        reasoning:
          "Dado que estamos en modo demo, este maridaje clásico italiano brinda confort y simplicidad, perfecto para cualquier estado de ánimo.",
      });
    }, 1500);
  });
};
