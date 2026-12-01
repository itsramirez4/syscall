/**
 * The exam result as a 1200×630 PNG (the size social networks preview), drawn
 * on a canvas in the browser: nothing is uploaded anywhere.
 */

export type ShareCardText = {
  score: string;
  subject: string;
  detail: string;
  cta: string;
  url: string;
  brand: string;
};

const WIDTH = 1200;
const HEIGHT = 630;
const COLORS = { bg: "#080b12", surface: "#111a28", border: "#243247", text: "#f4f7fb", muted: "#9aa9bc", accent: "#00d9ff" };

export async function drawShareCard(text: ShareCardText): Promise<Blob> {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas 2D is not available");
  // Draw with the site's own fonts, once they are loaded.
  await document.fonts?.ready;
  const sans = getComputedStyle(document.body).fontFamily || "system-ui, sans-serif";

  context.fillStyle = COLORS.bg;
  context.fillRect(0, 0, WIDTH, HEIGHT);

  // A faint grid, like the site's backgrounds.
  context.strokeStyle = "rgba(0, 217, 255, 0.06)";
  context.lineWidth = 1;
  for (let x = 0; x <= WIDTH; x += 40) {
    context.beginPath();
    context.moveTo(x + 0.5, 0);
    context.lineTo(x + 0.5, HEIGHT);
    context.stroke();
  }
  for (let y = 0; y <= HEIGHT; y += 40) {
    context.beginPath();
    context.moveTo(0, y + 0.5);
    context.lineTo(WIDTH, y + 0.5);
    context.stroke();
  }

  context.fillStyle = COLORS.surface;
  context.strokeStyle = COLORS.border;
  context.lineWidth = 2;
  context.beginPath();
  context.roundRect(60, 60, WIDTH - 120, HEIGHT - 120, 24);
  context.fill();
  context.stroke();

  context.textBaseline = "alphabetic";
  context.fillStyle = COLORS.accent;
  context.font = `600 30px ${sans}`;
  context.fillText(text.brand, 110, 140);

  context.fillStyle = COLORS.text;
  context.font = `800 168px ${sans}`;
  context.fillText(text.score, 104, 320);
  const scoreWidth = context.measureText(text.score).width;

  context.font = `600 48px ${sans}`;
  context.fillText(text.subject, 104 + scoreWidth + 28, 316);

  context.fillStyle = COLORS.muted;
  context.font = `400 34px ${sans}`;
  context.fillText(text.detail, 110, 396, WIDTH - 220);

  context.fillStyle = COLORS.text;
  context.font = `400 30px ${sans}`;
  context.fillText(text.cta, 110, 486, WIDTH - 220);
  context.fillStyle = COLORS.accent;
  context.font = `600 30px ${sans}`;
  context.fillText(text.url, 110, 528, WIDTH - 220);

  return new Promise((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Could not create the image"))), "image/png"),
  );
}
