import {
  useEffect,
  useRef,
  useState,
  useImperativeHandle,
  forwardRef,
} from 'react';
import '@undecaf/barcode-detector-polyfill'; // Import the polyfill

interface BarcodeScannerProps {
  onScan: (barcode: string) => void;
}

const BarcodeScanner = forwardRef(({ onScan }: BarcodeScannerProps, ref) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [barcode, setBarcode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const streamRef = useRef<MediaStream | null>(null); // Store the stream for cleanup

  useImperativeHandle(ref, () => ({
    stopCamera: () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    },
  }));

  useEffect(() => {
    if ('BarcodeDetector' in window) {
      const barcodeDetector = new (window as any).BarcodeDetector({
        formats: ['qr_code', 'ean_13', 'code_128'], // Define the types of barcodes to detect
      });

      const startVideoStream = async () => {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'environment' },
          });
          streamRef.current = stream; // Store the stream so we can stop it later
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        } catch (err: any) {
          setError('Error accessing camera: ' + err.message);
        }
      };

      const detectBarcodes = async () => {
        if (
          videoRef.current &&
          videoRef.current.readyState === HTMLMediaElement.HAVE_ENOUGH_DATA
        ) {
          try {
            const detectedBarcodes = await barcodeDetector.detect(
              videoRef.current
            );
            if (detectedBarcodes.length > 0) {
              setBarcode(detectedBarcodes[0].rawValue);
              onScan(detectedBarcodes[0].rawValue);
            }
          } catch (err: any) {
            setError('Barcode detection failed: ' + err.message);
          }
        }
        requestAnimationFrame(detectBarcodes);
      };

      startVideoStream().then(() => {
        requestAnimationFrame(detectBarcodes);
      });
    } else {
      setError('BarcodeDetector API not supported on this browser.');
    }

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, [onScan]);

  return (
    <div className="barcode-scanner">
      <video
        ref={videoRef}
        autoPlay
        muted
        className="video-stream"
        style={{ width: '100%', height: 'auto' }}
      />
      {barcode && (
        <div className="barcode-result">Detected Barcode: {barcode}</div>
      )}
      {error && <div className="barcode-error">Error: {error}</div>}
    </div>
  );
});

BarcodeScanner.displayName = 'BarcodeScanner'; // Required for forwardRef

export default BarcodeScanner;
