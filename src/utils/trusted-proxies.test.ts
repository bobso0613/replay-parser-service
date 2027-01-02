import express from "express";
import { configureTrustedProxies } from "./trusted-proxies.js";

describe("configureTrustedProxies", () => {
  it("trims and configures comma-separated proxy addresses", () => {
    const app = express();

    expect(
      configureTrustedProxies(app, " 127.0.0.1, ::1,loopback , "),
    ).toEqual(["127.0.0.1", "::1", "loopback"]);
    expect(app.get("trust proxy")).toEqual(["127.0.0.1", "::1", "loopback"]);
  });

  it("keeps proxy forwarding disabled when no proxies are configured", () => {
    const app = express();
    app.set("trust proxy", false);

    expect(configureTrustedProxies(app, " , ")).toEqual([]);
    expect(app.get("trust proxy")).toBe(false);
  });

  it("rejects invalid proxy addresses", () => {
    const app = express();

    expect(() =>
      configureTrustedProxies(app, "not-a-valid-proxy-address"),
    ).toThrow();
  });
});
