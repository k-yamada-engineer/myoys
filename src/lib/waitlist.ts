const ENDPOINT =
  "https://script.google.com/macros/s/AKfycbwSAbWTNYdF6XvFG4g01unl5Sia_xbu-Lkv0A98FTxmfv-f_xAbG-WHhqS_TuDWB6YyEg/exec";

export async function registerEmail(email: string, source: string) {
  await fetch(ENDPOINT, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ email, source }).toString(),
  });
}
