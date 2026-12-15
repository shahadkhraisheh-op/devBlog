const PICSUM_IMAGE_PATH = /^\/(?:seed\/[^/]+|id\/\d+)\/\d+\/\d+(?:\.jpg)?$/;

export function getCoverImageUrl(
  value: string | null | undefined,
): string | null {
  if (!value) {
    return null;
  }

  try {
    const url = new URL(value);

    if (
      url.protocol !== "https:" ||
      url.hostname !== "picsum.photos" ||
      url.port !== "" ||
      url.username !== "" ||
      url.password !== "" ||
      !PICSUM_IMAGE_PATH.test(url.pathname)
    ) {
      return null;
    }

    return url.href;
  } catch {
    return null;
  }
}
