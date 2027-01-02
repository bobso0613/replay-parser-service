import type { Express } from "express";

export const configureTrustedProxies = (
  app: Express,
  configuredProxies: string | undefined,
): string[] => {
  const trustedProxies =
    configuredProxies
      ?.split(",")
      .map((address) => address.trim())
      .filter(Boolean) ?? [];

  if (trustedProxies.length > 0) {
    app.set("trust proxy", trustedProxies);
  }

  return trustedProxies;
};
