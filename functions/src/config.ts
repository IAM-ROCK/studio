
// Defines the subscription plans and their corresponding limits.
// The priceId should correspond to the Price ID in your Stripe account.

export const STRIPE_PLANS = {
  starter: {
    priceId: "price_starter", // Replace with your actual Stripe Price ID
    maxAmazonAccounts: 3,
  },
  pro: {
    priceId: "price_pro", // Replace with your actual Stripe Price ID
    maxAmazonAccounts: 10,
  },
  agency: {
    priceId: "price_agency", // Replace with your actual Stripe Price ID
    maxAmazonAccounts: Infinity, // Unlimited
  },
};

export type StripePlan = keyof typeof STRIPE_PLANS;
