import { GOOGLE_SHEET_URL } from "@/config/funnel";

export const useGoogleSheet = () => {
  const sendToGoogleSheet = async (payload: Record<string, unknown>) => {
    try {
      await fetch(GOOGLE_SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify(payload),
      });
    } catch (error) {
      console.error("Google Sheet Error:", error);
    }
  };

  return { sendToGoogleSheet };
};
