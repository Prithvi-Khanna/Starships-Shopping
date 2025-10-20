export const SPACE_CREDITS_PER_AED = 10000;

export function creditsToAED(creditsStr: string): number {
  const num = Number(creditsStr.replace(/,/g, ''));
  if (isNaN(num)) return 0;
  return num / SPACE_CREDITS_PER_AED;
}
