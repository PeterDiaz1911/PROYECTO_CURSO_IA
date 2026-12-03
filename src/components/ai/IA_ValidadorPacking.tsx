"use client";
import { GeminiChat } from "@//features/assistant/GeminiChat";
export function IAValidadorPacking({ lotId }: { lotId: string | null }) {
  return <GeminiChat lotId={lotId} title="Asistente de Packing" />;
}
