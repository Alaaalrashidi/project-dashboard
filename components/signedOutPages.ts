/** Every page except these two needs a sign-in, so they are the only ones without the menus. */
const signedOutPages = ["/sign-in", "/sign-up"];

export function isSignedOutPage(path: string) {
  return signedOutPages.includes(path);
}
