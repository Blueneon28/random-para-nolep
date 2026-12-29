import { type ChangeEvent, type KeyboardEvent, type PointerEvent, useEffect, useRef, useState } from "react";
import { ActionButton, Alert } from "./Form";
import { account, Refused, useAccount } from "./lib/account";
import { useBi } from "./lib/lang";
import { palette } from "./lib/palette";
import { createSubmitGuard } from "./ui/controls/useForm";
import css from "./PhotoPicker.module.css";

const SIZE = 512, STEP = 24;

/** The photo as it is now, and the way to change it. Without one, the RPN cat stands in. */
export function PhotoPicker() {
  const bi = useBi();
  const { user } = useAccount();
  const [picked, setPicked] = useState<ImageBitmap | null>(null);
  const [error, setError] = useState(""), [going, setGoing] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const remove = async () => {
    setGoing(true); setError("");
    // The button leaves with the photo, so the focus moves to the one beside it.
    try { await account.photo(null); input.current?.focus(); } catch { setError(bi("Belum kehapus. Coba lagi.", "Couldn't remove it. Try again.")); }
    setGoing(false);
  };
  const open = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setError("");
    if (file.size > 20_000_000) return setError(bi("Fotonya lebih dari 20 MB. Pilih yang lebih kecil.", "That photo is over 20 MB. Pick a smaller one."));
    try {
      const image = await createImageBitmap(file, { imageOrientation: "from-image" });
      if (Math.min(image.width, image.height) < 128) return setError(bi("Fotonya kekecilan. Minimal 128 piksel di tiap sisi.", "That photo is too small. At least 128 pixels on each side."));
      setPicked(image);
    } catch {
      setError(bi("File itu nggak bisa dibuka sebagai foto. Coba JPG atau PNG.", "Couldn't open that file as a photo. Try JPG or PNG."));
    }
  };
  return (
    <div className={css.picker} data-picker>
      <img src={user?.photo ?? "/kucing.png"} width="88" height="88" alt={user?.photo ? bi("Fotomu sekarang", "Your current photo") : bi("Kucing RPN, dipakai selama belum ada foto", "RPN cat, used until you pick a photo")} />
      <div>
        <div className="moves">
          <label className="quiet">{user?.photo ? bi("Ganti foto", "Change photo") : bi("Pilih foto", "Choose photo")}<input ref={input} type="file" accept="image/*" onChange={open} /></label>
          {user?.photo && <ActionButton variant="text" busy={going} onClick={remove}>{bi("Hapus", "Remove")}<span className="sr">{bi(" foto", " photo")}</span></ActionButton>}
        </div>
        <p className={error ? "bad" : "tip"} role={error ? "alert" : undefined}>{error || (user?.photo ? bi("Kalau dihapus, kamu pakai kucing RPN lagi.", "If removed, you'll go back to the RPN cat.") : bi("Nggak wajib. Tanpa foto, kamu pakai kucing ini.", "Optional. Without a photo, you'll use this cat."))}</p>
      </div>
      {picked && <Crop image={picked} onClose={() => { picked.close(); setPicked(null); }} />}
    </div>
  );
}

/**
 * Pick the square part to keep. What leaves the device is a fresh small drawing,
 * so the location and other data inside the original file never go along.
 */
function Crop({ image, onClose }: { image: ImageBitmap; onClose: () => void }) {
  const bi = useBi();
  const dialog = useRef<HTMLDialogElement>(null), canvas = useRef<HTMLCanvasElement>(null);
  const [view, setView] = useState({ x: 0, y: 0, zoom: 1 });
  const [busy, setBusy] = useState(false), [error, setError] = useState("");
  const held = useRef<{ x: number; y: number } | null>(null);
  const fit = SIZE / Math.min(image.width, image.height);
  /** Keeps the photo covering the whole square. */
  const place = (x: number, y: number, zoom: number) => {
    const roomX = (image.width * fit * zoom - SIZE) / 2, roomY = (image.height * fit * zoom - SIZE) / 2;
    setView({ x: Math.max(-roomX, Math.min(roomX, x)), y: Math.max(-roomY, Math.min(roomY, y)), zoom });
  };
  useEffect(() => { dialog.current?.showModal(); }, []);
  useEffect(() => {
    const pen = canvas.current!.getContext("2d")!, w = image.width * fit * view.zoom, h = image.height * fit * view.zoom;
    pen.fillStyle = palette()["--bg"];
    pen.fillRect(0, 0, SIZE, SIZE);
    pen.imageSmoothingQuality = "high";
    pen.drawImage(image, (SIZE - w) / 2 + view.x, (SIZE - h) / 2 + view.y, w, h);
  }, [image, fit, view]);
  const drag = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!held.current) return;
    const scale = SIZE / event.currentTarget.getBoundingClientRect().width;
    place(view.x + (event.clientX - held.current.x) * scale, view.y + (event.clientY - held.current.y) * scale, view.zoom);
    held.current = { x: event.clientX, y: event.clientY };
  };
  const nudge = (event: KeyboardEvent) => {
    const by = ({ ArrowLeft: [-STEP, 0], ArrowRight: [STEP, 0], ArrowUp: [0, -STEP], ArrowDown: [0, STEP] } as Record<string, [number, number]>)[event.key];
    if (!by) return;
    event.preventDefault();
    place(view.x + by[0], view.y + by[1], view.zoom);
  };
  const guard = useRef(createSubmitGuard());
  const save = () => guard.current.run(async () => {
    setBusy(true); setError("");
    try {
      const photo = await new Promise<Blob | null>((done) => canvas.current!.toBlob(done, "image/jpeg", 0.86));
      if (!photo) throw new Refused(0);
      await account.photo(photo);
      dialog.current?.close();
    } catch (reason) {
      setError(reason instanceof Refused && reason.code === 415 ? bi("Server menolak foto ini. Coba foto lain.", "The server rejected this photo. Try another one.") : bi("Fotonya belum terkirim. Coba lagi.", "Couldn't upload the photo. Try again."));
      setBusy(false);
    }
  });
  return (
    <dialog ref={dialog} className={css.crop} aria-labelledby="crop" onClose={onClose}>
      <h2 id="crop">{bi("Geser fotonya", "Adjust your photo")}</h2>
      <canvas ref={canvas} width={SIZE} height={SIZE} tabIndex={0} role="img" aria-label={bi("Fotomu. Pakai tombol panah untuk menggeser.", "Your photo. Use arrow keys to pan.")}
        onPointerDown={(event) => { held.current = { x: event.clientX, y: event.clientY }; event.currentTarget.setPointerCapture(event.pointerId); }}
        onPointerMove={drag} onPointerUp={() => { held.current = null; }} onPointerCancel={() => { held.current = null; }} onKeyDown={nudge} />
      <div className={css.size}>
        <label>{bi("Besar", "Zoom")}<input type="range" min="1" max="4" step="0.05" value={view.zoom} onChange={(event) => { const zoom = Number(event.target.value), k = zoom / view.zoom; place(view.x * k, view.y * k, zoom); }} /></label>
        <Alert>{error}</Alert>
      </div>
      <div className={css.moves}><ActionButton variant="quiet" onClick={() => dialog.current?.close()}>{bi("Batal", "Cancel")}</ActionButton><ActionButton busy={busy} onClick={save}>{bi("Pakai foto ini", "Use this photo")}</ActionButton></div>
    </dialog>
  );
}
