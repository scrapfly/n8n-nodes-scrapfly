const BASE64_CHUNK_BYTES = 0x8000;

export function urlsafe_b64encode(data: string): string {
    const encoder = new TextEncoder();
    const encoded = encoder.encode(data);
    let binary = '';

    // Encoded in chunks of BASE64_CHUNK_BYTES bytes.
    for (let offset = 0; offset < encoded.length; offset += BASE64_CHUNK_BYTES) {
      binary += String.fromCharCode(...encoded.subarray(offset, offset + BASE64_CHUNK_BYTES));
    }

    const base64 = btoa(binary)
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');
    return base64;
};

 export interface ScrapflyError extends Record<string, any> {
    scrapflyError: string;
    httpCode: string;
    message: string;
};
  