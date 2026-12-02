export interface CertificateData {
  name: string;
  date: string;
  certificateId: string;
}

const WIDTH = 2000;
const HEIGHT = 1414;

function fitFont(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  size: number,
  font: (size: number) => string,
): string {
  let current = size;
  ctx.font = font(current);
  while (ctx.measureText(text).width > maxWidth && current > 28) {
    current -= 2;
    ctx.font = font(current);
  }
  return font(current);
}

export function drawCertificate(
  canvas: HTMLCanvasElement,
  data: CertificateData,
): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  canvas.width = WIDTH;
  canvas.height = HEIGHT;

  ctx.clearRect(0, 0, WIDTH, HEIGHT);

  const background = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
  background.addColorStop(0, "#fffdf8");
  background.addColorStop(1, "#faf3e8");
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  ctx.fillStyle = "rgba(200, 16, 46, 0.05)";
  ctx.beginPath();
  ctx.arc(180, 180, 260, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(31, 157, 107, 0.06)";
  ctx.beginPath();
  ctx.arc(1830, 1250, 300, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#c8102e";
  ctx.lineWidth = 18;
  ctx.strokeRect(46, 46, WIDTH - 92, HEIGHT - 92);
  ctx.strokeStyle = "#d9b45a";
  ctx.lineWidth = 4;
  ctx.strokeRect(80, 80, WIDTH - 160, HEIGHT - 160);

  const corners: Array<[number, number, number, number]> = [
    [120, 120, 1, 1],
    [WIDTH - 120, 120, -1, 1],
    [120, HEIGHT - 120, 1, -1],
    [WIDTH - 120, HEIGHT - 120, -1, -1],
  ];
  ctx.strokeStyle = "#c8102e";
  ctx.lineWidth = 5;
  for (const [x, y, sx, sy] of corners) {
    ctx.beginPath();
    ctx.moveTo(x + 70 * sx, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + 70 * sy);
    ctx.stroke();
  }

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  ctx.fillStyle = "#8a6d3b";
  ctx.font = "600 26px Inter, 'Noto Sans Myanmar', sans-serif";
  ctx.fillText("14-DAY MANDARIN CHINESE MASTERY", WIDTH / 2, 200);

  ctx.fillStyle = "#c8102e";
  ctx.font = "800 82px Inter, 'Noto Sans SC', sans-serif";
  ctx.fillText("CERTIFICATE", WIDTH / 2, 300);
  ctx.font = "700 46px Inter, 'Noto Sans SC', sans-serif";
  ctx.fillStyle = "#1c1a17";
  ctx.fillText("OF COMPLETION", WIDTH / 2, 368);

  ctx.fillStyle = "#c8102e";
  ctx.font = "600 42px 'Noto Sans Myanmar', Inter, sans-serif";
  ctx.fillText("သင်တန်းပြီးဆုံးကြောင်း လက်မှတ်", WIDTH / 2, 448);

  ctx.strokeStyle = "#d9b45a";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(WIDTH / 2 - 180, 495);
  ctx.lineTo(WIDTH / 2 + 180, 495);
  ctx.stroke();

  ctx.fillStyle = "#6b635a";
  ctx.font = "400 34px Inter, 'Noto Sans Myanmar', sans-serif";
  ctx.fillText("This certifies that", WIDTH / 2, 560);

  const name = data.name.trim() || "Learner";
  ctx.fillStyle = "#1c1a17";
  ctx.font = fitFont(
    ctx,
    name,
    WIDTH - 500,
    108,
    (size) => `700 ${size}px Inter, 'Noto Sans Myanmar', 'Noto Sans SC', sans-serif`,
  );
  ctx.fillText(name, WIDTH / 2, 670);

  ctx.strokeStyle = "rgba(217, 180, 90, 0.8)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(WIDTH / 2 - 350, 735);
  ctx.lineTo(WIDTH / 2 + 350, 735);
  ctx.stroke();

  ctx.fillStyle = "#6b635a";
  ctx.font = "400 32px Inter, 'Noto Sans Myanmar', sans-serif";
  ctx.fillText("has successfully completed the", WIDTH / 2, 800);

  ctx.fillStyle = "#c8102e";
  ctx.font = "700 54px Inter, 'Noto Sans SC', sans-serif";
  ctx.fillText("14-Day Mandarin Chinese Mastery", WIDTH / 2, 870);

  ctx.fillStyle = "#6b635a";
  ctx.font = "400 28px 'Noto Sans Myanmar', Inter, sans-serif";
  ctx.fillText(
    "၁၄ ရက်အတွင်း နေ့စဉ်သုံး မန်ဒရင်းတရုတ်စကားကို အောင်မြင်စွာ သင်ယူပြီးစီးကြောင်း",
    WIDTH / 2,
    935,
  );

  const sealX = WIDTH / 2;
  const sealY = 1100;
  ctx.fillStyle = "#c8102e";
  ctx.beginPath();
  ctx.arc(sealX, sealY, 78, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#fffdf8";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(sealX, sealY, 64, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 62px 'Noto Sans SC', Inter, sans-serif";
  ctx.fillText("中", sealX, sealY + 2);
  ctx.fillStyle = "#8a6d3b";
  ctx.font = "600 18px Inter, sans-serif";
  ctx.fillText("VERIFIED", sealX, sealY + 104);

  ctx.textAlign = "left";
  ctx.fillStyle = "#6b635a";
  ctx.font = "500 26px Inter, 'Noto Sans Myanmar', sans-serif";
  ctx.fillText(`Issued on ${data.date}`, 180, 1240);
  ctx.textAlign = "right";
  ctx.fillText(`Certificate ID ${data.certificateId}`, WIDTH - 180, 1240);

  ctx.textAlign = "center";
  ctx.fillStyle = "#8a6d3b";
  ctx.font = "400 22px Inter, 'Noto Sans Myanmar', sans-serif";
  ctx.fillText(
    "14-Day Mandarin Chinese Mastery · မြန်မာစကားပြောသူများအတွက် မန်ဒရင်း",
    WIDTH / 2,
    1288,
  );

  ctx.fillStyle = "#6b635a";
  ctx.font = "500 20px Inter, 'Noto Sans Myanmar', sans-serif";
  ctx.fillText(
    "Created by Siss Paing Phyoe (Su Mo Gyi)",
    WIDTH / 2,
    1328,
  );
}

export function downloadCanvasPng(
  canvas: HTMLCanvasElement,
  filename: string,
): Promise<void> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        reject(new Error("Unable to create PNG"));
        return;
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      resolve();
    }, "image/png");
  });
}
