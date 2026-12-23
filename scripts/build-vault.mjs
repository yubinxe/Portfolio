/* 금고(`vault-data.enc.json`)를 AES-256-GCM 으로 암호화한다.
 * 원문은 저장소에 두지 않는다 — 로컬 파일 vault-source.local.json(.gitignore)에서만 읽는다.
 * 열쇠(ID/PW · PIN)도 로컬 환경 변수로만 넣는다.
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = path.join(ROOT, "vault-source.local.json");
if (!fs.existsSync(SOURCE)) throw new Error("vault-source.local.json 이 없습니다 — 금고 원문은 로컬에만 둡니다.");
const vaultPayload = JSON.parse(fs.readFileSync(SOURCE, "utf8"));

/* 열쇠는 저장소에 두지 않는다 — 로컬에서 YK_VAULT_ID · YK_VAULT_PW · YK_VAULT_PIN 환경 변수로 넣고 빌드 */
const VAULT_ID = process.env.YK_VAULT_ID, VAULT_PW = process.env.YK_VAULT_PW, VAULT_PIN = process.env.YK_VAULT_PIN;
if (!VAULT_ID || !VAULT_PW || !VAULT_PIN) throw new Error("YK_VAULT_ID · YK_VAULT_PW · YK_VAULT_PIN 환경 변수가 필요합니다.");
const jsonBuf = Buffer.from(JSON.stringify(vaultPayload), "utf8");
const dek = crypto.randomBytes(32);

function wrapKey(passphrase) {
  const salt = crypto.randomBytes(16);
  const kek = crypto.pbkdf2Sync(passphrase, salt, 150000, 32, "sha256");
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", kek, iv);
  const enc = Buffer.concat([cipher.update(dek), cipher.final()]);
  const tag = cipher.getAuthTag();
  return {
    salt: salt.toString("base64"),
    iv: iv.toString("base64"),
    wrapped: Buffer.concat([enc, tag]).toString("base64"),
    iterations: 150000
  };
}

const dataIv = crypto.randomBytes(12);
const dataCipher = crypto.createCipheriv("aes-256-gcm", dek, dataIv);
const encData = Buffer.concat([dataCipher.update(jsonBuf), dataCipher.final()]);
const dataTag = dataCipher.getAuthTag();

const vaultFile = {
  v: 2,
  alg: "AES-256-GCM",
  kdf: "PBKDF2-SHA256",
  pwWrap: wrapKey(VAULT_ID + "::" + VAULT_PW),
  pinWrap: wrapKey("PIN::" + VAULT_PIN),
  iv: dataIv.toString("base64"),
  ciphertext: Buffer.concat([encData, dataTag]).toString("base64")
};

const outPath = path.join(ROOT, "vault-data.enc.json");
fs.writeFileSync(outPath, JSON.stringify(vaultFile), "utf8");
console.log(`금고 생성: ${outPath}`);
