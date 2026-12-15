export const campaign = {
  deadline: "2027-01-31T23:59:00+01:00",
  soldOut: false,
  lines: {
    "line-1": { number: "2347068901407", display: "+234 706 890 1407" },
    "line-2": { number: "2347033405330", display: "+234 703 340 5330" },
  },
  prices: {
    double: { early: 3000000, normal: 3200000, label: "Double occupancy" },
    single: { early: 3400000, normal: 3600000, label: "Single occupancy" },
  },
};

export const earlyBirdEndsAt = new Date(campaign.deadline);

export const formatNaira = (value) => new Intl.NumberFormat("en-NG", {
  style: "currency",
  currency: "NGN",
  maximumFractionDigits: 0,
}).format(value);

export const isEarlyBird = (now) => now.getTime() <= earlyBirdEndsAt.getTime();

export const priceFor = (room, now) => campaign.prices[room][isEarlyBird(now) ? "early" : "normal"];

export const resolveLine = (storedLine, randomValue = Math.random()) => (
  storedLine === "line-1" || storedLine === "line-2"
    ? storedLine
    : randomValue < 0.5 ? "line-1" : "line-2"
);

export const shouldShowMobileBar = (hasPassedHero, isFinalVisible) => hasPassedHero && !isFinalVisible;

export const messageFor = ({ code, room, now, soldOut = campaign.soldOut }) => {
  if (soldOut) {
    return `Please add me to the waiting list for the Singapore Easter package. Ref: ${code}`;
  }

  if (code === "SG-VISA") {
    return `Hello TBIL, I have a question about the visa for the Singapore Easter package. Ref: ${code}`;
  }

  if (room) {
    const price = formatNaira(priceFor(room, now));
    return `Hello TBIL, I want to book the Singapore Easter package (26-31 March 2027), ${campaign.prices[room].label.replace("occupancy", "Occupancy")} at ${price}. What are the next steps? Ref: ${code}`;
  }

  return `Hello TBIL, I'm interested in the Singapore Easter package (26-31 March 2027). Please send me the details. Ref: ${code}`;
};

export const whatsappUrl = ({ line, code, room, now, soldOut }) => (
  `https://wa.me/${campaign.lines[line].number}?text=${encodeURIComponent(messageFor({ code, room, now, soldOut }))}`
);
