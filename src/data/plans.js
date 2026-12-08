// Sri Lankan mobile & broadband plans — prices as of 8 Dec 2026.
// Every plan carries a source. status: "verified" = checked against the
// operator's own site or a TRC approved tariff. "reported" = reported by a
// secondary source, verify on the operator site before buying.
// "indicative" = a price range only, never an exact price.
// Tax: mobile prices below are INCLUSIVE of tax unless noted. Fibre prices
// are shown ex-tax as advertised, with incl-tax computed at 23.5% (x1.235).
// Do not add a plan here without a source link and a status.

export const LAST_CHECKED = "8 Dec 2026";
export const TAX_RATE = 0.235;
export const inclTax = (ex) => Math.round((ex * 1235) / 1000); // 23.5%, integer math — avoids float rounding (e.g. 5900 -> 7287, not 7286)

export const SOURCES = {
  trcDialog: "https://www.trc.gov.lk/economic/pages_e.php?id=76",
  trcDialogBB: "https://www.trc.gov.lk/economic/pages_e.php?id=79",
  trcAnytime: "https://www.trc.gov.lk/content/files/tariff/tariff2026/TRC-D-PER-25-03-Data%20Plans%20for%20Dialog%20Mobile%20Customers.pdf",
  trcUltra: "https://www.trc.gov.lk/content/files/tariff/tariff2026/TRC-D-PRO-25-07-New%20Bundled%20Plans%20for%20Dialog%20Mobile%20Prepaid%20Customers.pdf",
  trcDialogFibre: "https://trc.gov.lk/content/files/New%20Fixed%20%20Broadband%20%20Speed%20Based%20packages%20for%20FTTX%20Customers.pdf",
  dialogFunBlaster: "https://dialog.lk/mobile-broadband/postpaid/plan/postpaid-fun-blaster?id=230",
  dialogUltra: "https://dialog.lk/mobile-broadband/prepaid/dialog-ultra",
  dialogFibre: "https://dialog.lk/wi-fi/fibre",
  dialogAirFibre: "https://dialog.lk/airfibre",
  dialogHome: "https://dialog.lk/home-broadband",
  sltFibre: "https://www.slt.lk/en/personal/broadband/fibre",
  sltMobitel: "https://www.sltmobitel.lk/en",
  mobitelNxt: "https://www.facebook.com/SLTMobitel/posts/pfbid0eW29PrtSCmFbgMMkmAjU4ZgqEt5q1DAd13tEGsM66kr4ZtLkpcnUxsGFKtGtnLF8l",
  hutchOneLoad: "https://www.trc.gov.lk/content/files/TRC-H-ST-26-03-One%20load%20Plans%20%281-Year%20Validity%20Plans%29.pdf",
  hutchHourly: "https://hutch.lk/non-stop-hourly/",
  hutch: "https://www.hutch.lk/",
  airtelYouth: "https://www.airtel.lk/new-youth-packs/",
  airtel: "https://www.airtel.lk/",
};

// status: verified | reported | indicative
// category: mobile | bundles | fibre | wifi
// dataGB: number, or null for unlimited / social-only plans
// dataLabel: human text for the allowance
// price: Rs incl tax (the number shown). priceExTax: Rs ex-tax where advertised that way.

export const PLANS = [
  // ---- Mobile data: Dialog Anytime (TRC/D/PER/25/03) ----
  { id: "dlg-any-1.5", operator: "Dialog", name: "Anytime Data 1.5GB", category: "mobile", type: "Prepaid", price: 159, dataGB: 1.5, dataLabel: "1.5 GB anytime", validityDays: 14, validityLabel: "14 days", extras: "Anytime data, no day/night split", ussd: "#678#", trc: "TRC/D/PER/25/03", status: "verified", source: "TRC approved tariff", sourceUrl: SOURCES.trcAnytime },
  { id: "dlg-any-10", operator: "Dialog", name: "Anytime Data 10GB", category: "mobile", type: "Prepaid", price: 715, dataGB: 10, dataLabel: "10 GB anytime", validityDays: 30, validityLabel: "30 days", extras: "Unlimited WhatsApp", ussd: "#678#", trc: "TRC/D/PER/25/03", status: "verified", source: "TRC approved tariff", sourceUrl: SOURCES.trcAnytime },
  { id: "dlg-any-15", operator: "Dialog", name: "Anytime Data 15GB", category: "mobile", type: "Prepaid", price: 1020, dataGB: 15, dataLabel: "15 GB anytime", validityDays: 30, validityLabel: "30 days", extras: "Unlimited WhatsApp", ussd: "#678#", trc: "TRC/D/PER/25/03", status: "verified", source: "TRC approved tariff", sourceUrl: SOURCES.trcAnytime },
  { id: "dlg-any-20", operator: "Dialog", name: "Anytime Data 20GB", category: "mobile", type: "Prepaid", price: 1225, dataGB: 20, dataLabel: "20 GB anytime", validityDays: 30, validityLabel: "30 days", extras: "Unlimited WhatsApp", ussd: "#678#", trc: "TRC/D/PER/25/03", status: "verified", source: "TRC approved tariff", sourceUrl: SOURCES.trcAnytime },
  { id: "dlg-any-50", operator: "Dialog", name: "Anytime Data 50GB (Tourist)", category: "mobile", type: "Prepaid", price: 2450, dataGB: 50, dataLabel: "50 GB anytime", validityDays: 30, validityLabel: "30 days", extras: "Rs 250 local voice & SMS credit. Tourist plan.", ussd: "#678#", trc: "TRC/D/PER/25/03", status: "verified", source: "TRC approved tariff", sourceUrl: SOURCES.trcAnytime },

  // ---- Mobile data: Mobitel NXT (SLT-Mobitel, TRC/M/ST/26/07) ----
  { id: "mob-nxt-30", operator: "Mobitel", name: "NXT 30GB", category: "mobile", type: "Prepaid", price: 1488, dataGB: 30, dataLabel: "30 GB (25 GB anytime + 5 GB AI data)", validityDays: 30, validityLabel: "30 days", extras: "Unlimited calls, 1000 SMS, 5G supported", ussd: "#170#", trc: "TRC/M/ST/26/07", status: "verified", source: "SLT-Mobitel (official)", sourceUrl: SOURCES.mobitelNxt },
  { id: "mob-nxt-50", operator: "Mobitel", name: "NXT 50GB", category: "mobile", type: "Prepaid", price: 1888, dataGB: 50, dataLabel: "50 GB (40 GB anytime + 10 GB AI data)", validityDays: 30, validityLabel: "30 days", extras: "Unlimited calls, 1000 SMS, 5G supported", ussd: "#170#", trc: "TRC/M/ST/26/07", status: "verified", source: "SLT-Mobitel (official)", sourceUrl: SOURCES.mobitelNxt },
  { id: "mob-nxt-90", operator: "Mobitel", name: "NXT 90GB", category: "mobile", type: "Prepaid", price: 2588, dataGB: 90, dataLabel: "90 GB (75 GB anytime + 15 GB AI data)", validityDays: 30, validityLabel: "30 days", extras: "Unlimited calls, 1000 SMS, 5G supported", ussd: "#170#", trc: "TRC/M/ST/26/07", status: "verified", source: "SLT-Mobitel (official)", sourceUrl: SOURCES.mobitelNxt },
  { id: "mob-nxt-120", operator: "Mobitel", name: "NXT 120GB", category: "mobile", type: "Prepaid", price: 2988, dataGB: 120, dataLabel: "120 GB (100 GB anytime + 20 GB AI data)", validityDays: 30, validityLabel: "30 days", extras: "Unlimited calls, 1000 SMS, 5G supported", ussd: "#170#", trc: "TRC/M/ST/26/07", status: "verified", source: "SLT-Mobitel (official)", sourceUrl: SOURCES.mobitelNxt },
  { id: "mob-nxt-230", operator: "Mobitel", name: "NXT 230GB", category: "mobile", type: "Prepaid", price: 3988, dataGB: 230, dataLabel: "230 GB (200 GB anytime + 30 GB AI data)", validityDays: 30, validityLabel: "30 days", extras: "Unlimited calls, 1000 SMS, 5G supported", ussd: "#170#", trc: "TRC/M/ST/26/07", status: "verified", source: "SLT-Mobitel (official)", sourceUrl: SOURCES.mobitelNxt },

  // ---- Mobile data: Hutch hourly (hutch.lk, TRC/H/PRO/25/04) ----
  { id: "hut-hr-1", operator: "Hutch", name: "Non-Stop Hourly 1 hour", category: "mobile", type: "Prepaid", price: 55, dataGB: null, dataLabel: "Unlimited for 1 hour", validityDays: 0, validityLabel: "1 hour", extras: "Unlimited data for one hour", ussd: "", trc: "TRC/H/PRO/25/04", status: "verified", source: "Hutch", sourceUrl: SOURCES.hutchHourly, tags: ["night"] },
  { id: "hut-hr-2", operator: "Hutch", name: "Non-Stop Hourly 2 hours", category: "mobile", type: "Prepaid", price: 95, dataGB: null, dataLabel: "Unlimited for 2 hours", validityDays: 0, validityLabel: "2 hours", extras: "Unlimited data for two hours", ussd: "", trc: "TRC/H/PRO/25/04", status: "verified", source: "Hutch", sourceUrl: SOURCES.hutchHourly, tags: ["night"] },
  { id: "hut-hr-5", operator: "Hutch", name: "Non-Stop Hourly 5 hours", category: "mobile", type: "Prepaid", price: 185, dataGB: null, dataLabel: "Unlimited for 5 hours", validityDays: 0, validityLabel: "5 hours", extras: "Unlimited data for five hours — good for big downloads overnight", ussd: "", trc: "TRC/H/PRO/25/04", status: "verified", source: "Hutch", sourceUrl: SOURCES.hutchHourly, tags: ["night"] },

  // ---- Mobile data: Hutch One Load, 1-year plans (TRC/H/ST/26/03) ----
  // Price is a one-time load for 360 days; monthlyPrice = price / 12.
  // dataGB below is the MONTHLY allowance.
  { id: "hut-ol-2", operator: "Hutch", name: "One Load 10GB / month", category: "mobile", type: "Prepaid", price: 2999, monthlyPrice: 250, dataGB: 10, dataLabel: "10 GB anytime / month, for 12 months", validityDays: 360, validityLabel: "360 days (one load)", extras: "500 any-net voice min / month, 200 SMS / month. Rollover: 30 GB data, 1000 voice min.", ussd: "", trc: "TRC/H/ST/26/03", status: "verified", source: "TRC approved tariff", sourceUrl: SOURCES.hutchOneLoad },
  { id: "hut-ol-3", operator: "Hutch", name: "One Load 50GB / month", category: "mobile", type: "Prepaid", price: 10999, monthlyPrice: 917, dataGB: 50, dataLabel: "50 GB anytime / month, for 12 months", validityDays: 360, validityLabel: "360 days (one load)", extras: "Rollover: 100 GB data.", ussd: "", trc: "TRC/H/ST/26/03", status: "verified", source: "TRC approved tariff", sourceUrl: SOURCES.hutchOneLoad },
  { id: "hut-ol-4", operator: "Hutch", name: "One Load 35GB + Non-Stop apps", category: "mobile", type: "Prepaid", price: 11999, monthlyPrice: 1000, dataGB: 35, dataLabel: "35 GB anytime / month + 15 non-stop apps (75 GB FUP, then 1 Mbps, 360p video)", validityDays: 360, validityLabel: "360 days (one load)", extras: "Unlimited voice, 500 SMS / month. Rollover: 60 GB data.", ussd: "", trc: "TRC/H/ST/26/03", status: "verified", source: "TRC approved tariff", sourceUrl: SOURCES.hutchOneLoad, tags: ["social"] },
  { id: "hut-ol-5", operator: "Hutch", name: "One Load Non-Stop (100GB FUP)", category: "mobile", type: "Prepaid", price: 19999, monthlyPrice: 1667, dataGB: null, dataLabel: "Non-stop anytime data, 100 GB FUP / month then 1 Mbps", validityDays: 360, validityLabel: "360 days (one load)", extras: "Unlimited voice, 500 SMS / month.", ussd: "", trc: "TRC/H/ST/26/03", status: "verified", source: "TRC approved tariff", sourceUrl: SOURCES.hutchOneLoad },
  { id: "hut-ol-6", operator: "Hutch", name: "One Load Non-Stop (250GB FUP)", category: "mobile", type: "Prepaid", price: 49999, monthlyPrice: 4167, dataGB: null, dataLabel: "Non-stop anytime data, 250 GB FUP / month then 5 Mbps", validityDays: 360, validityLabel: "360 days (one load)", extras: "Top tier one-load plan.", ussd: "", trc: "TRC/H/ST/26/03", status: "verified", source: "TRC approved tariff", sourceUrl: SOURCES.hutchOneLoad },

  // ---- Bundles: Dialog Ultra (TRC/D/PRO/25/07) ----
  { id: "dlg-ultra-25", operator: "Dialog", name: "Dialog Ultra 25GB", category: "bundles", type: "Prepaid", price: 1495, dataGB: 25, dataLabel: "25 GB anytime", validityDays: 30, validityLabel: "30 days", extras: "Unlimited any-net voice, 1000 any-net SMS", ussd: "#678#", trc: "TRC/D/PRO/25/07", status: "verified", source: "Dialog / TRC", sourceUrl: SOURCES.dialogUltra },
  { id: "dlg-ultra-40", operator: "Dialog", name: "Dialog Ultra 40GB", category: "bundles", type: "Prepaid", price: 1895, dataGB: 40, dataLabel: "40 GB anytime", validityDays: 30, validityLabel: "30 days", extras: "Unlimited any-net voice, 1000 any-net SMS", ussd: "#678#", trc: "TRC/D/PRO/25/07", status: "verified", source: "Dialog / TRC", sourceUrl: SOURCES.dialogUltra },
  { id: "dlg-ultra-75", operator: "Dialog", name: "Dialog Ultra 75GB", category: "bundles", type: "Prepaid", price: 2595, dataGB: 75, dataLabel: "75 GB anytime", validityDays: 30, validityLabel: "30 days", extras: "Unlimited any-net voice, 1000 any-net SMS", ussd: "#678#", trc: "TRC/D/PRO/25/07", status: "verified", source: "Dialog / TRC", sourceUrl: SOURCES.dialogUltra },
  { id: "dlg-ultra-100", operator: "Dialog", name: "Dialog Ultra 100GB", category: "bundles", type: "Prepaid", price: 2995, dataGB: 100, dataLabel: "100 GB anytime", validityDays: 30, validityLabel: "30 days", extras: "Unlimited any-net voice, 1000 any-net SMS", ussd: "#678#", trc: "TRC/D/PRO/25/07", status: "verified", source: "Dialog / TRC", sourceUrl: SOURCES.dialogUltra },
  { id: "dlg-ultra-200", operator: "Dialog", name: "Dialog Ultra 200GB", category: "bundles", type: "Prepaid", price: 3999, dataGB: 200, dataLabel: "200 GB anytime", validityDays: 30, validityLabel: "30 days", extras: "Unlimited any-net voice, 1000 any-net SMS", ussd: "#678#", trc: "TRC/D/PRO/25/07", status: "verified", source: "Dialog / TRC", sourceUrl: SOURCES.dialogUltra },

  // ---- Bundles: Airtel Youth / Ultra (airtel.lk, same TRC/D/PRO/25/07) ----
  // Airtel Lanka was bought by Dialog in June 2024 and merged 30 Aug 2024.
  // The Airtel brand is still sold, and its packs mirror Dialog Ultra.
  { id: "air-youth-5", operator: "Airtel", name: "Airtel Youth 5GB", category: "bundles", type: "Prepaid", price: 555, dataGB: 5, dataLabel: "5 GB anytime", validityDays: 28, validityLabel: "28 days", extras: "500 min any-net calls, 500 SMS", ussd: "", trc: "TRC/D/ST/26/03", status: "verified", source: "Airtel", sourceUrl: SOURCES.airtelYouth },
  { id: "air-ultra-25", operator: "Airtel", name: "Airtel Ultra 25GB", category: "bundles", type: "Prepaid", price: 1495, dataGB: 25, dataLabel: "25 GB anytime", validityDays: 30, validityLabel: "30 days", extras: "Unlimited any-net voice, 1000 any-net SMS", ussd: "", trc: "TRC/D/PRO/25/07", status: "verified", source: "Airtel", sourceUrl: SOURCES.airtelYouth },
  { id: "air-ultra-40", operator: "Airtel", name: "Airtel Ultra 40GB", category: "bundles", type: "Prepaid", price: 1895, dataGB: 40, dataLabel: "40 GB anytime", validityDays: 30, validityLabel: "30 days", extras: "Unlimited any-net voice, 1000 any-net SMS", ussd: "", trc: "TRC/D/PRO/25/07", status: "verified", source: "Airtel", sourceUrl: SOURCES.airtelYouth },
  { id: "air-ultra-75", operator: "Airtel", name: "Airtel Ultra 75GB", category: "bundles", type: "Prepaid", price: 2595, dataGB: 75, dataLabel: "75 GB anytime", validityDays: 30, validityLabel: "30 days", extras: "Unlimited any-net voice, 1000 any-net SMS", ussd: "", trc: "TRC/D/PRO/25/07", status: "verified", source: "Airtel", sourceUrl: SOURCES.airtelYouth },
  { id: "air-ultra-100", operator: "Airtel", name: "Airtel Ultra 100GB", category: "bundles", type: "Prepaid", price: 2995, dataGB: 100, dataLabel: "100 GB anytime", validityDays: 30, validityLabel: "30 days", extras: "Unlimited any-net voice, 1000 any-net SMS", ussd: "", trc: "TRC/D/PRO/25/07", status: "verified", source: "Airtel", sourceUrl: SOURCES.airtelYouth },
  { id: "air-ultra-200", operator: "Airtel", name: "Airtel Ultra 200GB", category: "bundles", type: "Prepaid", price: 3999, dataGB: 200, dataLabel: "200 GB anytime", validityDays: 30, validityLabel: "30 days", extras: "Unlimited any-net voice, 1000 any-net SMS", ussd: "", trc: "TRC/D/PRO/25/07", status: "verified", source: "Airtel", sourceUrl: SOURCES.airtelYouth },

  // ---- Bundles: Dialog Unlimited Blaster ----
  { id: "dlg-blaster-1599", operator: "Dialog", name: "Unlimited Blaster Rs 1,599", category: "bundles", type: "Prepaid", price: 1599, dataGB: 15, dataLabel: "15 GB anytime + unlimited social (FB, WhatsApp, YouTube, Instagram, IMO, Viber)", validityDays: 30, validityLabel: "30 days", extras: "Unlimited any-net calls, 1000 SMS", ussd: "MyDialog app", trc: "", status: "verified", source: "Dialog (official)", sourceUrl: "https://www.instagram.com/p/DWD5rsdDQb4/", tags: ["social", "youtube"] },
  { id: "dlg-blaster-399", operator: "Dialog", name: "Unlimited Blaster Rs 399", category: "bundles", type: "Prepaid", price: 399, dataGB: null, dataLabel: "Unlimited YouTube, FB, WhatsApp, Instagram, IMO & Viber + anytime data", validityDays: 7, validityLabel: "7 days", extras: "Unlimited any-net calls + SMS", ussd: "#678#", trc: "", status: "reported", source: "Reported — verify on dialog.lk", sourceUrl: SOURCES.dialogHome, tags: ["social", "youtube"] },
  { id: "dlg-blaster-999", operator: "Dialog", name: "Unlimited Blaster Rs 999", category: "bundles", type: "Prepaid", price: 999, dataGB: null, dataLabel: "Unlimited Facebook, WhatsApp & YouTube + anytime data", validityDays: 30, validityLabel: "30 days", extras: "Unlimited any-net calls, 1000 SMS", ussd: "#678#", trc: "", status: "reported", source: "Reported — verify on dialog.lk", sourceUrl: SOURCES.dialogHome, tags: ["social", "youtube"] },
  { id: "dlg-blaster-1249", operator: "Dialog", name: "Unlimited Blaster Rs 1,249", category: "bundles", type: "Prepaid", price: 1249, dataGB: 5, dataLabel: "5 GB anytime + unlimited Facebook, WhatsApp & YouTube", validityDays: 30, validityLabel: "30 days", extras: "Unlimited any-net calls, 1000 SMS", ussd: "#678#", trc: "", status: "reported", source: "Reported — verify on dialog.lk", sourceUrl: SOURCES.dialogHome, tags: ["social", "youtube"] },

  // ---- Bundles: Dialog Fun Blaster / Video Blaster / TikTok (dialog.lk) ----
  { id: "dlg-fun-247", operator: "Dialog", name: "Fun Blaster 247", category: "bundles", type: "Prepaid", price: 247, dataGB: 1, dataLabel: "1 GB anytime + unlimited YouTube, FB, WhatsApp, Instagram", validityDays: 7, validityLabel: "7 days", extras: "Videos at 1 Mbps, SD quality (360p)", ussd: "#678#", trc: "TRC/D/PER/24/02", status: "reported", source: "Reported — verify on dialog.lk", sourceUrl: SOURCES.dialogFunBlaster, tags: ["social", "youtube"] },
  { id: "dlg-fun-277", operator: "Dialog", name: "Fun Blaster TikTok 277", category: "bundles", type: "Prepaid", price: 277, dataGB: 10, dataLabel: "10 GB TikTok (SD quality, 1 Mbps)", validityDays: 30, validityLabel: "30 days", extras: "TikTok only, SD quality", ussd: "#678#", trc: "TRC/D/PRO/25/02", status: "verified", source: "Dialog", sourceUrl: SOURCES.dialogFunBlaster, tags: ["social"] },
  { id: "dlg-fun-305", operator: "Dialog", name: "Fun Blaster 305", category: "bundles", type: "Prepaid", price: 305, dataGB: 15, dataLabel: "15 GB TikTok & Instagram (SD, 1 Mbps)", validityDays: 30, validityLabel: "1 month", extras: "Excess data Rs 0.30 + tax per MB", ussd: "#678#", trc: "TRC/D/PRO/22/07", status: "verified", source: "Dialog", sourceUrl: SOURCES.dialogFunBlaster, tags: ["social"] },
  { id: "dlg-fun-336", operator: "Dialog", name: "Video Blaster 336", category: "bundles", type: "Prepaid", price: 336, dataGB: 2.1, dataLabel: "Unlimited YouTube + 1.4 GB night bonus + 0.7 GB anytime bonus", validityDays: 30, validityLabel: "1 month", extras: "YouTube at 1 Mbps, SD quality (360p). Night bonus 12 midnight–8 am.", ussd: "#678#", trc: "Tariff Revision 2022", status: "verified", source: "Dialog", sourceUrl: SOURCES.dialogFunBlaster, tags: ["youtube", "night"] },
  { id: "dlg-fun-348", operator: "Dialog", name: "Fun Blaster 348", category: "bundles", type: "Prepaid", price: 348, dataGB: 20, dataLabel: "20 GB Facebook, WhatsApp, IMO, Viber & Instagram (SD, 1 Mbps)", validityDays: 30, validityLabel: "30 days", extras: "Excess data Rs 0.30 + tax per MB", ussd: "#678#", trc: "TRC/D/PRO/24/05", status: "verified", source: "Dialog", sourceUrl: SOURCES.dialogFunBlaster, tags: ["social"] },
  { id: "dlg-fun-488", operator: "Dialog", name: "Fun Blaster 488", category: "bundles", type: "Prepaid", price: 488, dataGB: null, dataLabel: "Fun Blaster social pack — exact allowance not confirmed", validityDays: 30, validityLabel: "30 days", extras: "Listed in Dialog's Fun Blaster range; confirm the allowance on dialog.lk before buying.", ussd: "#678#", trc: "", status: "reported", source: "Reported — verify on dialog.lk", sourceUrl: SOURCES.dialogFunBlaster, tags: ["social"] },
  { id: "dlg-fun-547", operator: "Dialog", name: "Fun Blaster 547", category: "bundles", type: "Prepaid", price: 547, dataGB: 3, dataLabel: "3 GB anytime + unlimited Facebook, WhatsApp & YouTube", validityDays: 30, validityLabel: "1 month", extras: "Auto-renewed monthly. Videos SD quality (360p).", ussd: "#678#", trc: "TRC/D/PER/24/02", status: "verified", source: "Dialog", sourceUrl: SOURCES.dialogFunBlaster, tags: ["social", "youtube"] },
  { id: "dlg-fun-797", operator: "Dialog", name: "Fun Blaster 797", category: "bundles", type: "Prepaid", price: 797, dataGB: 4, dataLabel: "4 GB anytime + unlimited FB, WhatsApp, YouTube, Instagram", validityDays: 30, validityLabel: "30 days", extras: "100 any-net minutes", ussd: "#678#", trc: "", status: "reported", source: "Reported — verify on dialog.lk", sourceUrl: SOURCES.dialogFunBlaster, tags: ["social", "youtube"] },
  { id: "dlg-fun-997", operator: "Dialog", name: "Fun Blaster TikTok 997", category: "bundles", type: "Prepaid", price: 997, dataGB: null, dataLabel: "Unlimited TikTok", validityDays: 30, validityLabel: "30 days", extras: "TikTok only. Excess data Rs 0.30 + tax per MB.", ussd: "#678#", trc: "TRC/D/PRO/25/02", status: "verified", source: "Dialog", sourceUrl: SOURCES.dialogFunBlaster, tags: ["social"] },

  // ---- Fibre: SLT Fibre (ex-tax as advertised; incl-tax = ex-tax x 1.235) ----
  { id: "slt-fibre-starter", operator: "SLT", name: "Fibre Starter", category: "fibre", type: "Postpaid", price: inclTax(2690), priceExTax: 2690, dataGB: 80, dataLabel: "80 GB anytime", validityDays: 30, validityLabel: "Monthly", extras: "100/50 Mbps. Voice on request, pay-as-you-use.", speedDown: 100, speedUp: 50, trc: "TRC 1 Jan 2026", status: "verified", source: "SLT-Mobitel / TRC", sourceUrl: SOURCES.sltFibre, bestFor: "Light use, one person" },
  { id: "slt-fibre-home", operator: "SLT", name: "Unlimited Home", category: "fibre", type: "Postpaid", price: inclTax(5900), priceExTax: 5900, dataGB: null, dataLabel: "Unlimited", validityDays: 30, validityLabel: "Monthly", extras: "Unlimited data and voice. No line rental.", speedDown: 100, speedUp: 50, trc: "TRC 1 Jan 2026", status: "verified", source: "SLT-Mobitel / TRC", sourceUrl: SOURCES.sltFibre, bestFor: "Small family" },
  { id: "slt-fibre-plus", operator: "SLT", name: "Unlimited Home Plus", category: "fibre", type: "Postpaid", price: inclTax(9900), priceExTax: 9900, dataGB: null, dataLabel: "Unlimited", validityDays: 30, validityLabel: "Monthly", extras: "Unlimited data and voice.", speedDown: 200, speedUp: 100, trc: "TRC 1 Jan 2026", status: "verified", source: "SLT-Mobitel / TRC", sourceUrl: SOURCES.sltFibre, bestFor: "Streaming, 3–4 devices" },
  { id: "slt-fibre-twin", operator: "SLT", name: "Unlimited Twin", category: "fibre", type: "Postpaid", price: inclTax(14900), priceExTax: 14900, dataGB: null, dataLabel: "Unlimited", validityDays: 30, validityLabel: "Monthly", extras: "Symmetrical speeds — good for uploads, video calls, creators.", speedDown: 200, speedUp: 200, trc: "TRC 1 Jan 2026", status: "verified", source: "SLT-Mobitel / TRC", sourceUrl: SOURCES.sltFibre, bestFor: "Streamers, start-ups" },
  { id: "slt-fibre-pro", operator: "SLT", name: "Unlimited Pro", category: "fibre", type: "Postpaid", price: inclTax(19900), priceExTax: 19900, dataGB: null, dataLabel: "Unlimited", validityDays: 30, validityLabel: "Monthly", extras: "Unlimited data and voice.", speedDown: 500, speedUp: 200, trc: "TRC 1 Jan 2026", status: "verified", source: "SLT-Mobitel / TRC", sourceUrl: SOURCES.sltFibre, bestFor: "Gamers, large household" },
  { id: "slt-fibre-edge", operator: "SLT", name: "Unlimited Edge", category: "fibre", type: "Postpaid", price: inclTax(29900), priceExTax: 29900, dataGB: null, dataLabel: "Unlimited", validityDays: 30, validityLabel: "Monthly", extras: "Unlimited data and voice.", speedDown: 750, speedUp: 250, trc: "TRC 1 Jan 2026", status: "verified", source: "SLT-Mobitel / TRC", sourceUrl: SOURCES.sltFibre, bestFor: "Tech families, small business" },
  { id: "slt-fibre-turbo", operator: "SLT", name: "Unlimited Turbo", category: "fibre", type: "Postpaid", price: inclTax(39900), priceExTax: 39900, dataGB: null, dataLabel: "Unlimited", validityDays: 30, validityLabel: "Monthly", extras: "Unlimited data and voice.", speedDown: 1000, speedUp: 300, trc: "TRC 1 Jan 2026", status: "verified", source: "SLT-Mobitel / TRC", sourceUrl: SOURCES.sltFibre, bestFor: "Power users, enterprises" },

  // ---- Fibre: Dialog Fibre, speed-based unlimited (TRC/DBN/ST/26/02) ----
  { id: "dlg-fibre-60", operator: "Dialog", name: "Dialog Fibre 60 Mbps", category: "fibre", type: "Postpaid", price: inclTax(3490), priceExTax: 3490, dataGB: null, dataLabel: "Unlimited", validityDays: 30, validityLabel: "Monthly", extras: "Connection fee Rs 12,500 incl tax. 1-year commitment for new connections.", speedDown: 60, speedUp: 30, trc: "TRC/DBN/ST/26/02", status: "verified", source: "Dialog / TRC", sourceUrl: SOURCES.dialogFibre, bestFor: "Budget fibre, small household" },
  { id: "dlg-fibre-100", operator: "Dialog", name: "Dialog Fibre 100 Mbps", category: "fibre", type: "Postpaid", price: inclTax(5490), priceExTax: 5490, dataGB: null, dataLabel: "Unlimited", validityDays: 30, validityLabel: "Monthly", extras: "Connection fee Rs 12,500 incl tax. 1-year commitment.", speedDown: 100, speedUp: 50, trc: "TRC/DBN/ST/26/02", status: "verified", source: "Dialog / TRC", sourceUrl: SOURCES.dialogFibre, bestFor: "Small family" },
  { id: "dlg-fibre-200", operator: "Dialog", name: "Dialog Fibre 200 Mbps", category: "fibre", type: "Postpaid", price: inclTax(9490), priceExTax: 9490, dataGB: null, dataLabel: "Unlimited", validityDays: 30, validityLabel: "Monthly", extras: "Connection fee Rs 12,500 incl tax. 1-year commitment.", speedDown: 200, speedUp: 100, trc: "TRC/DBN/ST/26/02", status: "verified", source: "Dialog / TRC", sourceUrl: SOURCES.dialogFibre, bestFor: "Streaming, work from home" },
  { id: "dlg-fibre-300", operator: "Dialog", name: "Dialog Fibre 300 Mbps", category: "fibre", type: "Postpaid", price: 17277, priceExTax: 13990, dataGB: null, dataLabel: "Unlimited", validityDays: 30, validityLabel: "Monthly", extras: "Connection fee Rs 12,500 incl tax. 1-year commitment. Incl-tax price as listed on dialog.lk.", speedDown: 300, speedUp: 150, trc: "TRC/DBN/ST/26/02", status: "verified", source: "Dialog / TRC", sourceUrl: SOURCES.dialogFibre, bestFor: "Heavy streaming, gaming" },
  { id: "dlg-fibre-600", operator: "Dialog", name: "Dialog Fibre 600 Mbps", category: "fibre", type: "Postpaid", price: 33950, priceExTax: 27490, dataGB: null, dataLabel: "Unlimited", validityDays: 30, validityLabel: "Monthly", extras: "Connection fee Rs 12,500 incl tax. 1-year commitment. Incl-tax price as listed on dialog.lk.", speedDown: 600, speedUp: 300, trc: "TRC/DBN/ST/26/02", status: "verified", source: "Dialog / TRC", sourceUrl: SOURCES.dialogFibre, bestFor: "Power users" },
  // ---- Fibre: Dialog Fibre quota-based (dialog.lk) ----
  { id: "dlg-fibre-q100", operator: "Dialog", name: "Dialog Fibre Quota 100GB", category: "fibre", type: "Postpaid", price: 2700, dataGB: 100, dataLabel: "100 GB anytime, 300 Mbps max", validityDays: 30, validityLabel: "Monthly", extras: "Speed drops to 5 Mbps after quota.", speedDown: 300, speedUp: null, trc: "TRC/DBN/PER/25/01", status: "verified", source: "Dialog", sourceUrl: SOURCES.dialogFibre, bestFor: "Light fibre use" },
  { id: "dlg-fibre-q200", operator: "Dialog", name: "Dialog Fibre Quota 200GB", category: "fibre", type: "Postpaid", price: 4060, dataGB: 200, dataLabel: "200 GB anytime, 300 Mbps max", validityDays: 30, validityLabel: "Monthly", extras: "Speed drops to 5 Mbps after quota.", speedDown: 300, speedUp: null, trc: "TRC/DBN/PER/25/01", status: "verified", source: "Dialog", sourceUrl: SOURCES.dialogFibre, bestFor: "Moderate fibre use" },
  { id: "dlg-fibre-q300", operator: "Dialog", name: "Dialog Fibre Quota 300GB", category: "fibre", type: "Postpaid", price: 5420, dataGB: 300, dataLabel: "300 GB anytime, 300 Mbps max", validityDays: 30, validityLabel: "Monthly", extras: "Speed drops to 5 Mbps after quota.", speedDown: 300, speedUp: null, trc: "TRC/DBN/PER/25/01", status: "verified", source: "Dialog", sourceUrl: SOURCES.dialogFibre, bestFor: "Heavy fibre use, capped" },

  // ---- Home WiFi / prepaid broadband: Dialog AirFibre 5G (TRC/D/ST/26/02) ----
  { id: "dlg-air-100", operator: "Dialog", name: "AirFibre 100GB", category: "wifi", type: "Postpaid", price: 2795, priceExTax: 2263, dataGB: 100, dataLabel: "100 GB anytime", validityDays: 30, validityLabel: "Monthly", extras: "5G home WiFi. 12-month commitment. 2 free subscriptions (Dialog Play). Router sold separately.", ussd: "", trc: "TRC/D/ST/26/02", status: "verified", source: "Dialog", sourceUrl: SOURCES.dialogAirFibre, bestFor: "Home WiFi, light use" },
  { id: "dlg-air-200", operator: "Dialog", name: "AirFibre 200GB", category: "wifi", type: "Postpaid", price: 3795, priceExTax: 3073, dataGB: 200, dataLabel: "200 GB anytime", validityDays: 30, validityLabel: "Monthly", extras: "5G home WiFi. 9-month commitment. 3 free subscriptions.", ussd: "", trc: "TRC/D/ST/26/02", status: "verified", source: "Dialog", sourceUrl: SOURCES.dialogAirFibre, bestFor: "Home WiFi, family" },
  { id: "dlg-air-300", operator: "Dialog", name: "AirFibre 300GB", category: "wifi", type: "Postpaid", price: 5495, priceExTax: 4450, dataGB: 300, dataLabel: "300 GB anytime", validityDays: 30, validityLabel: "Monthly", extras: "5G home WiFi. 6-month commitment. 4 free subscriptions.", ussd: "", trc: "TRC/D/ST/26/02", status: "verified", source: "Dialog", sourceUrl: SOURCES.dialogAirFibre, bestFor: "Home WiFi, heavy use" },
  { id: "dlg-air-500", operator: "Dialog", name: "AirFibre 500GB", category: "wifi", type: "Postpaid", price: 7995, priceExTax: 6474, dataGB: 500, dataLabel: "500 GB anytime", validityDays: 30, validityLabel: "Monthly", extras: "5G home WiFi. 4-month commitment. 4 free subscriptions.", ussd: "", trc: "TRC/D/ST/26/05", status: "verified", source: "Dialog", sourceUrl: SOURCES.dialogAirFibre, bestFor: "Home WiFi, very heavy use" },

  // ---- Home WiFi: Dialog Home Broadband quota, postpaid (TRC/DBN/PRO/25/03) ----
  { id: "dlg-hbb-q65", operator: "Dialog", name: "Home Broadband 65GB", category: "wifi", type: "Postpaid", price: inclTax(1290), priceExTax: 1290, dataGB: 65, dataLabel: "65 GB anytime", validityDays: 30, validityLabel: "Monthly", extras: "Unused data rolls over to next month. Avg speed ~4 Mbps down / 1 Mbps up.", ussd: "", trc: "TRC/DBN/PRO/25/03", status: "verified", source: "TRC approved tariff", sourceUrl: SOURCES.trcDialogBB, bestFor: "Light home use" },
  { id: "dlg-hbb-q100", operator: "Dialog", name: "Home Broadband 100GB", category: "wifi", type: "Postpaid", price: inclTax(1890), priceExTax: 1890, dataGB: 100, dataLabel: "100 GB anytime", validityDays: 30, validityLabel: "Monthly", extras: "Unused data rolls over to next month.", ussd: "", trc: "TRC/DBN/PRO/25/03", status: "verified", source: "TRC approved tariff", sourceUrl: SOURCES.trcDialogBB, bestFor: "Home use" },
  { id: "dlg-hbb-q140", operator: "Dialog", name: "Home Broadband 140GB", category: "wifi", type: "Postpaid", price: inclTax(2490), priceExTax: 2490, dataGB: 140, dataLabel: "140 GB anytime", validityDays: 30, validityLabel: "Monthly", extras: "Unused data rolls over to next month.", ussd: "", trc: "TRC/DBN/PRO/25/03", status: "verified", source: "TRC approved tariff", sourceUrl: SOURCES.trcDialogBB, bestFor: "Family home use" },
  { id: "dlg-hbb-q175", operator: "Dialog", name: "Home Broadband 175GB", category: "wifi", type: "Postpaid", price: inclTax(2990), priceExTax: 2990, dataGB: 175, dataLabel: "175 GB anytime", validityDays: 30, validityLabel: "Monthly", extras: "Unused data rolls over to next month.", ussd: "", trc: "TRC/DBN/PRO/25/03", status: "verified", source: "TRC approved tariff", sourceUrl: SOURCES.trcDialogBB, bestFor: "Heavy home use" },
  { id: "dlg-hbb-10mb", operator: "Dialog", name: "Home Broadband Unlimited 10 Mbps", category: "wifi", type: "Postpaid", price: inclTax(3490), priceExTax: 3490, dataGB: null, dataLabel: "Unlimited", validityDays: 30, validityLabel: "Monthly", extras: "Up to 10 Mbps down / 1 Mbps up. Over 1 TB/month usage may be reviewed. Telegram / torrent capped at 1 Mbps.", ussd: "", trc: "TRC/DBN/PRO/25/03", status: "verified", source: "TRC approved tariff", sourceUrl: SOURCES.trcDialogBB, bestFor: "Unlimited, slow speed" },

  // ---- Home WiFi: Dialog HBB multi-month prepaid (TRC/DBN/PRO/26/01) ----
  { id: "dlg-hbb-mm100", operator: "Dialog", name: "Home Broadband 100GB — 90 days", category: "wifi", type: "Prepaid", price: 2599, dataGB: 100, dataLabel: "100 GB anytime, 90 days", validityDays: 90, validityLabel: "90 days", extras: "One-time activation, no auto-renewal. ~33 GB / month.", ussd: "", trc: "TRC/DBN/PRO/26/01", status: "verified", source: "TRC approved tariff", sourceUrl: SOURCES.trcDialogBB, bestFor: "Occasional home use" },
  { id: "dlg-hbb-mm200", operator: "Dialog", name: "Home Broadband 200GB — 180 days", category: "wifi", type: "Prepaid", price: 4999, dataGB: 200, dataLabel: "200 GB anytime, 180 days", validityDays: 180, validityLabel: "180 days", extras: "One-time activation, no auto-renewal. ~33 GB / month.", ussd: "", trc: "TRC/DBN/PRO/26/01", status: "verified", source: "TRC approved tariff", sourceUrl: SOURCES.trcDialogBB, bestFor: "Occasional home use" },

  // ---- Home WiFi: Dialog HBB prepaid add-ons (reported — verify on dialog.lk) ----
  { id: "dlg-hbb-add30", operator: "Dialog", name: "Home Broadband Anytime 30GB add-on", category: "wifi", type: "Prepaid", price: 699, dataGB: 30, dataLabel: "30 GB anytime", validityDays: 30, validityLabel: "30 days", extras: "Prepaid add-on for Home Broadband customers.", ussd: "", trc: "", status: "reported", source: "Reported — verify on dialog.lk", sourceUrl: SOURCES.dialogHome },
  { id: "dlg-hbb-social20", operator: "Dialog", name: "Home WiFi Social 20GB", category: "wifi", type: "Prepaid", price: 760, dataGB: 20, dataLabel: "20 GB social", validityDays: 30, validityLabel: "30 days", extras: "Social media data for Home WiFi customers.", ussd: "", trc: "", status: "reported", source: "Reported — verify on dialog.lk", sourceUrl: SOURCES.dialogHome, tags: ["social"] },
  { id: "dlg-hbb-yt", operator: "Dialog", name: "Home WiFi YouTube 20GB + 30GB", category: "wifi", type: "Prepaid", price: 860, dataGB: 20, dataLabel: "20 GB anytime + 30 GB YouTube", validityDays: 30, validityLabel: "30 days", extras: "YouTube data for Home WiFi customers.", ussd: "", trc: "", status: "reported", source: "Reported — verify on dialog.lk", sourceUrl: SOURCES.dialogHome, tags: ["youtube"] },
];

// Indicative only — ranges, never exact prices. Shown as a note, not as plans.
export const INDICATIVE = [
  {
    operator: "Mobitel",
    title: "Mobitel Anytime Data — small packs",
    text: "Reported small packs run about Rs 58–1,199 for 0.5–18.5 GB (e.g. Rs 159 for 1.5 GB, Rs 399 for 5 GB, Rs 697 for 10 GB, Rs 999 for 15 GB). Exact prices were not verified against mobitel.lk or a TRC tariff, so they are not listed as plans here — check #170# or the MyMobitel app.",
    sourceUrl: SOURCES.sltMobitel,
  },
  {
    operator: "Hutch",
    title: "Hutch daily / weekly packs",
    text: "Hutch daily packs are generally reported at Rs 25–150 and weekly packs at Rs 150–500, but no exact current pack was verified against hutch.lk or a TRC tariff, so they are not listed as plans here — check the Hutch app.",
    sourceUrl: SOURCES.hutch,
  },
  {
    operator: "Airtel",
    title: "Airtel Lanka — merged into Dialog",
    text: "Dialog bought Airtel Lanka in June 2024 and merged it on 30 Aug 2024. The Airtel brand is still sold, and its packs mirror Dialog Ultra (TRC/D/PRO/25/07). There is no separate Airtel network to compare — coverage is now Dialog's.",
    sourceUrl: SOURCES.airtel,
  },
];

export const OPERATORS = ["Dialog", "Mobitel", "Hutch", "Airtel", "SLT"];

export const CATEGORIES = [
  { id: "mobile", label: "Mobile Data", note: "Prepaid data packs for your phone." },
  { id: "bundles", label: "Bundles", note: "Data + unlimited calls, and social / YouTube packs." },
  { id: "fibre", label: "Home Fibre", note: "Fixed fibre to the home. Prices shown incl. tax; ex-tax in brackets." },
  { id: "wifi", label: "Home WiFi / Prepaid Broadband", note: "5G AirFibre and Dialog Home Broadband." },
];

// Monthly cost normaliser: what a plan costs per 30 days.
export function monthlyCost(p) {
  if (p.monthlyPrice) return p.monthlyPrice;
  if (!p.validityDays || p.validityDays === 0) return p.price;
  return Math.round((p.price * 30) / p.validityDays);
}

// Rs per GB, using the plan's own validity (monthly for One Load).
export function perGB(p) {
  if (!p.dataGB) return null;
  const cost = p.monthlyPrice ? p.monthlyPrice : p.price;
  const gb = p.monthlyPrice ? p.dataGB : p.dataGB;
  return cost / gb;
}

export function fmtRs(n) {
  return "Rs " + Math.round(n).toLocaleString("en-LK");
}
