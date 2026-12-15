import { base32Decode } from '@ctrl/ts-base32';

function hexToBytes(hex: string): Uint8Array {
    // Ensure the string has an even number of characters
    if (hex.length % 2 !== 0) {
        throw new Error("Hex string must have an even number of characters.");
    }

    // Create a Uint8Array with the correct length (each byte is 2 hex chars)
    const bytes = new Uint8Array(hex.length / 2);

    for (let i = 0; i < hex.length; i += 2) {
        // Extract each two-character chunk
        const byteString = hex.substr(i, 2);
        // Parse the chunk as a base-16 (hexadecimal) integer
        bytes[i / 2] = parseInt(byteString, 16);
    }
    return bytes;
}

function stringToBytes(value: string, is_hex: boolean = false, is_ascii: boolean = false): Uint8Array {

  let bytes: Uint8Array;
  
  if (is_ascii) {
    const encoder = new TextEncoder();
    bytes = encoder.encode(value);
  }
  else if (is_hex) {
    bytes = hexToBytes(value);
  }
  else {
    bytes = base32Decode(value);
  }

  return bytes;
}

export default async function getTOTP(key: string, movingFactor: number, is_hex: boolean = false, is_ascii: boolean = false): Promise<string> {

  const encodedKey = stringToBytes(key, is_hex, is_ascii);
  const codeDigits = 6;

  const myUint8Array: Uint8Array = encodedKey;
  const compatibleArray: Uint8Array<ArrayBuffer> = myUint8Array as Uint8Array<ArrayBuffer>;

  let DIGITS_POWER = [1,10,100,1000,10000,100000,1000000,10000000,100000000,1000000000];
  
  const text = new Uint8Array(8);
  
  for (let i = text.length - 1; i >= 0; i--)
  {
    text[i] = (movingFactor & 0xFF);
    movingFactor = movingFactor >> 8;
  }
  
  // Import the key for HMAC
  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    compatibleArray,
    { name: 'HMAC', hash: 'SHA-1' },
    false, 
    ['sign'] 
  );

  // Generate the HMAC signature
  const signature = await crypto.subtle.sign('HMAC', cryptoKey, text);

  // Convert the signature (ArrayBuffer) to a hexadecimal string
  let hasher_hex = Array.from(new Uint8Array(signature))
    .map(b => ('00' + b.toString(16)).slice(-2))
    .join('');
    
  const hash_b = hexToBytes(hasher_hex); // Buffer.from(hasher_hex, 'hex');
    
  const offset = hash_b[hash_b.length - 1] & 0xF;
   
  const binary = (
             ((hash_b[offset] & 0x7f) << 24) |
             ((hash_b[offset + 1] & 0xff) << 16) |
             ((hash_b[offset + 2] & 0xff) << 8) |
             (hash_b[offset + 3] & 0xff)
  );
     
  let otp = binary % DIGITS_POWER[codeDigits];
  
  let result = otp.toString();
  
  while (result.length < codeDigits)
  {
    result = "0" + result;
  }

  return result;
}
