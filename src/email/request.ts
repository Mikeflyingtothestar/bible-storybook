/** The callback asks for a welcome only after a normal sign-in, never a password reset. */
export function shouldRequestWelcome(input: { recovery: boolean; hasSession: boolean }): boolean {
  return input.hasSession && !input.recovery
}
