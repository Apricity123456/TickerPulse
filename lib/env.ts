export function getEnv(name: string) {
  return process.env[name];
}

export function getPublicAppName() {
  return process.env.NEXT_PUBLIC_APP_NAME || "TickerPulse";
}
