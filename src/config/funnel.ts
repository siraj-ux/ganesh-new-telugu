export const DATE_SERVICE_URL =
  "https://script.google.com/macros/s/AKfycbxD87RGrBYVD5PyBaUW6-smlpwo6zm_iC99yeAENQpKUQuksrfjH028y7Hb5QKFPk-n4A/exec";

export const dateServiceUrl = (programCode: string) =>
  `${DATE_SERVICE_URL}?programCode=${encodeURIComponent(programCode)}`;

export const PAGE_CODE_GA = "A1_Eng_ADX_OTO_GA";
export const PAGE_CODE_FB = "A1_Eng_ADX_OTO_FB";

export const INTAKE_GA_URL =
  "https://connect.pabbly.com/webhook-listener/webhook/IjU3NjIwNTZhMDYzNjA0Mzc1MjZhIg_3D_3D_pc/IjU3NjcwNTZiMDYzNjA0MzU1MjY1NTUzMTUxMzAi_pc";
export const INTAKE_FB_URL =
  "https://connect.pabbly.com/webhook-listener/webhook/IjU3NjIwNTZhMDYzNjA0Mzc1MjZhIg_3D_3D_pc/IjU3NjcwNTZiMDYzNjA0MzU1MjY1NTUzMTUxMzYi_pc";

export const GOOGLE_SHEET_URL =
  "https://script.google.com/macros/s/AKfycbzzZC_LXxQ9AOVnr6x1jKpOlwsN-iRKS5FSN6K1yB0DppkZYT6GXxmKuDlY2BqH-W4J/exec";

export const THANKYOU_TELUGU_GA_URL = "/ty-tel-ga";
export const THANKYOU_TELUGU_FB_URL = "/ty-tel-fb";
export const THANKYOU_ENGLISH_GA_URL = "/ty-en-ga";
export const THANKYOU_ENGLISH_FB_URL = "/ty-en-fb";

export const THANKYOU_URL = THANKYOU_TELUGU_GA_URL;
export const THANKYOU_TELUGU_URL = THANKYOU_TELUGU_GA_URL;
export const THANKYOU_ENGLISH_URL = THANKYOU_ENGLISH_GA_URL;
