// ロゴ（scripts/logo.webp・円形エンブレム）からファビコン類を作る
// 使い方: node scripts/build-icons.cjs
//   app/favicon.ico   … 16・32・48px（背景透過）
//   app/icon.png      … 192px（背景透過）
//   app/apple-icon.png … 180px（白地。iOS のホーム画面用。透過部分は黒くなるため白地にしている）
// ロゴを差し替えたときは、円の位置（cx, cy, half）を新しい画像に合わせてください。
const path = require("path");
const fs = require("fs");
const sharp = require("sharp");

const root = path.join(__dirname, "..");
const src = path.join(__dirname, "logo.webp");

(async () => {
  // 円の外接矩形（x:98–1146, y:92–1137）を中心に、少しだけ余白を持たせた正方形で切り出す
  const cx = 622,
    cy = 615,
    half = 528;
  const square = await sharp(src)
    .extract({ left: cx - half, top: cy - half, width: half * 2, height: half * 2 })
    .png()
    .toBuffer();
  const resized = (size) => sharp(square).resize(size, size, { kernel: "lanczos3" });

  fs.writeFileSync(
    path.join(root, "app", "icon.png"),
    await resized(192).png({ compressionLevel: 9, palette: true, quality: 95 }).toBuffer()
  );

  const inner = await resized(164).png().toBuffer();
  await sharp({ create: { width: 180, height: 180, channels: 4, background: "#ffffff" } })
    .composite([{ input: inner, left: 8, top: 8 }])
    .png({ compressionLevel: 9 })
    .toFile(path.join(root, "app", "apple-icon.png"));

  // 16・32・48px の PNG を1つの ICO ファイルにまとめる
  const sizes = [16, 32, 48];
  const images = [];
  for (const s of sizes) images.push(await resized(s).png({ compressionLevel: 9 }).toBuffer());
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // 予約
  header.writeUInt16LE(1, 2); // 1 = アイコン
  header.writeUInt16LE(sizes.length, 4);
  const dir = Buffer.alloc(16 * sizes.length);
  let offset = header.length + dir.length;
  sizes.forEach((s, i) => {
    const o = i * 16;
    dir.writeUInt8(s, o); // 幅
    dir.writeUInt8(s, o + 1); // 高さ
    dir.writeUInt16LE(1, o + 4); // プレーン数
    dir.writeUInt16LE(32, o + 6); // ビット深度
    dir.writeUInt32LE(images[i].length, o + 8);
    dir.writeUInt32LE(offset, o + 12);
    offset += images[i].length;
  });
  fs.writeFileSync(path.join(root, "app", "favicon.ico"), Buffer.concat([header, dir, ...images]));

  console.log("app/favicon.ico, app/icon.png, app/apple-icon.png を作成しました");
})();
