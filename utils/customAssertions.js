export async function verifyTextContains(actualText, expectedSubstring) {
  if (!actualText.includes(expectedSubstring)) {
    throw new Error(`Expected "${actualText}" to include "${expectedSubstring}"`);
  }
}