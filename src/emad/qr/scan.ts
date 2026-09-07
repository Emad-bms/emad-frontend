// Emad QR scanning helper (additive, doc 19 §3.4 LK-FE3): uses the browser's BarcodeDetector when
// it exists (Chromium, Safari 17+ on some platforms) and reports `unsupported` otherwise, so the
// connect panel hides its Scan button instead of shipping a scanner library.

export interface QrScanHandle {
  stop: () => void;
}

export const qrScanSupported = (): boolean =>
  typeof window !== "undefined" &&
  "BarcodeDetector" in window &&
  typeof navigator !== "undefined" &&
  !!navigator.mediaDevices?.getUserMedia;

/**
 * Starts the camera into `video` and resolves the first QR payload found.
 * Rejects with `unsupported`, `camera_denied` or `stopped`.
 */
export const scanQr = async (
  video: HTMLVideoElement,
  onResult: (text: string) => void,
  onError: (code: "unsupported" | "camera_denied" | "stopped") => void
): Promise<QrScanHandle> => {
  if (!qrScanSupported()) {
    onError("unsupported");
    return { stop: () => undefined };
  }
  const detectorCtor = (window as any).BarcodeDetector;
  const detector = new detectorCtor({ formats: ["qr_code"] });
  let stream: MediaStream | undefined;
  let stopped = false;
  let timer: number | undefined;

  const stop = () => {
    stopped = true;
    if (timer) {
      window.clearTimeout(timer);
    }
    stream?.getTracks().forEach((track) => track.stop());
    video.srcObject = null;
  };

  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "environment" },
      audio: false,
    });
  } catch (_err) {
    onError("camera_denied");
    return { stop };
  }
  video.srcObject = stream;
  await video.play();

  const tick = async () => {
    if (stopped) {
      onError("stopped");
      return;
    }
    try {
      const codes = await detector.detect(video);
      const hit = codes.find((code: { rawValue?: string }) => code.rawValue);
      if (hit) {
        stop();
        onResult(hit.rawValue as string);
        return;
      }
    } catch (_err) {
      // detector not ready for this frame; try again
    }
    timer = window.setTimeout(tick, 250);
  };
  timer = window.setTimeout(tick, 250);
  return { stop };
};
