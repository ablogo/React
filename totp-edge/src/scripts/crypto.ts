export async function hashString(string: string) {
  const encoder = new TextEncoder();
  const data = encoder.encode(string);
  const hashBuffer = await crypto.subtle.digest('SHA-512', data);

  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(byte => byte.toString(16).padStart(2, '0')).join('');

  return hashHex;
}

async function decryptText(ciphertext: any, key: any, iv: any) {
  let decrypted = await crypto.subtle.decrypt(
    {
      name: "AES-GCM",
      iv
    },
    key,
    ciphertext
  );

  let result = new TextDecoder().decode(decrypted);
  return result;
}

async function encryptText(key: any, message: any) {
  const encoder = new TextEncoder();
  const binaryText = encoder.encode(message);
  // The iv must never be reused with a given key.
  let iv = crypto.getRandomValues(new Uint8Array(12));
  salt = (salt) ? salt : iv;
  console.log('s1: ' + iv);
  console.log('s2: ' + salt);
  let ciphertext = await crypto.subtle.encrypt(
    {
      name: "AES-GCM",
      iv: salt
    },
    key,
    binaryText
  );

  let buffer = new Uint8Array(ciphertext, 0, 5);
  console.log(`${buffer}...[${ciphertext.byteLength} bytes total]`);
  
  return ciphertext;
}

const curreDate = Math.floor(Date.now() / 1000);
const movingFactor = Math.floor(curreDate / 30);
let okey: any;
let salt: any;

crypto.subtle.generateKey(
  {
    name: "AES-GCM",
    length: 256,
  },
  true,
  ["encrypt", "decrypt"]
).then(async (key) => {
  okey = key;
  console.log('aes key: ' + key);

  // Example usage:
  await encryptText(key, movingFactor).then(async (hash) => {
    console.log(JSON.stringify(hash));
    console.log('crypted: ' + movingFactor); // The HMAC-SHA1 hash in hex format
    //});

    await decryptText(hash, key, salt).then(r => {
      console.log('decripted: ' + r);
    });

  });

});