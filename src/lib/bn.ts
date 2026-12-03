const digits = "০১২৩৪৫৬৭৮৯";
/** 12 -> "১২"; pad to width with Bangla zero */
export const bn = (n: number, pad = 0) => String(n).padStart(pad, "0").replace(/\d/g, (d) => digits[+d]);
