import React, { useCallback, useEffect, useRef, useState } from 'react';
import Webcam from 'react-webcam';
import { BrowserMultiFormatReader } from '@zxing/browser';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertOctagon,
  AlertTriangle,
  Keyboard,
  Loader2,
  Sparkles,
  Camera,
  RefreshCw,
} from 'lucide-react';
import {
  BARCODE_PRODUCTS,
  SAFE_ALTERNATIVES_CATALOG,
  evaluateProductForProfile,
} from '../data/mockDatabase';
import { BottomSheet } from '../components/BottomSheet';

const CAMERA_CONSTRAINTS = {
  facingMode: 'environment',
};

export function BarcodeScannerScreen({
  profile,
  onBack,
  onGoMenuScanner,
  onRecordScan,
  onReportError,
  onSetSubScreen,
  isSimplifiedMode,
  lang,
  t,
}) {
  const [selectedDemoIdx, setSelectedDemoIdx] = useState(1);
  const [isChecking, setIsChecking] = useState(false);
  const [detectedCode, setDetectedCode] = useState('');
  const [manualOpen, setManualOpen] = useState(false);
  const [barcodeInput, setBarcodeInput] = useState('');
  const [verdictPopup, setVerdictPopup] = useState(null);
  const [alternativesOpen, setAlternativesOpen] = useState(false);

  const [cameraReady, setCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState(false);
  const [cameraKey, setCameraKey] = useState(0);

  const webcamRef = useRef(null);
  const controlsRef = useRef(null);
  const scanLockRef = useRef(false);

  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;
  const activeDemoProduct = BARCODE_PRODUCTS[selectedDemoIdx];

  const stopScanner = useCallback(() => {
    if (controlsRef.current) {
      try {
        controlsRef.current.stop();
      } catch {
        // Ignore cleanup error
      }
      controlsRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      stopScanner();
    };
  }, [stopScanner]);

  const triggerEvaluation = useCallback(
    (product) => {
      const evaluation = evaluateProductForProfile(product, profile);
      const title = lang === 'ar' ? product.nameAr : product.name;
      onRecordScan({
        id: `scan-${Date.now()}`,
        kind: 'barcode',
        barcode: product.barcode,
        title: product.name,
        titleAr: product.nameAr,
        status: evaluation.status,
        flagged: evaluation.flaggedAllergens,
        summary:
          evaluation.status === 'safe'
            ? 'No allergens from your list'
            : `Contains ${evaluation.flaggedAllergens.join(', ')}`,
        summaryAr:
          evaluation.status === 'safe'
            ? 'خالٍ من مسببات الحساسية المسجلة لديك'
            : `يحتوي على ${evaluation.flaggedAllergens.join('، ')}`,
        timestamp: 'Just now',
      });

      setVerdictPopup({
        kind: evaluation.status,
        product,
        evaluation,
        displayTitle: title,
      });
    },
    [lang, onRecordScan, profile]
  );

  const processScannedBarcode = useCallback(
    (rawCode) => {
      const normalized = String(rawCode).trim();
      if (!normalized || scanLockRef.current) return;
      scanLockRef.current = true;
      stopScanner();
      setDetectedCode(normalized);
      setIsChecking(true);

      setTimeout(() => {
        setIsChecking(false);
        const found = BARCODE_PRODUCTS.find((p) => p.barcode === normalized);
        if (!found) {
          setVerdictPopup({
            kind: 'not_found',
            barcode: normalized,
          });
        } else {
          triggerEvaluation(found);
        }
      }, 800);
    },
    [stopScanner, triggerEvaluation]
  );

  const startLiveBarcodeDecoding = useCallback(async () => {
    const videoEl = webcamRef.current?.video;
    if (!videoEl || manualOpen || verdictPopup || alternativesOpen || isChecking) return;

    stopScanner();
    scanLockRef.current = false;
    const reader = new BrowserMultiFormatReader();

    try {
      const controls = await reader.decodeFromVideoElement(videoEl, (result) => {
        if (result && !scanLockRef.current) {
          const text = result.getText();
          if (text) {
            processScannedBarcode(text);
          }
        }
      });
      controlsRef.current = controls;
    } catch {
      // Decoding loop fails silently if video stream is torn down mid-mount
    }
  }, [
    alternativesOpen,
    isChecking,
    manualOpen,
    processScannedBarcode,
    stopScanner,
    verdictPopup,
  ]);

  // Re-arm automatic barcode scanning whenever user closes popups and returns to live viewfinder
  useEffect(() => {
    if (cameraReady && !cameraError && !manualOpen && !verdictPopup && !alternativesOpen && !isChecking) {
      startLiveBarcodeDecoding();
    } else {
      stopScanner();
    }
  }, [
    alternativesOpen,
    cameraError,
    cameraReady,
    isChecking,
    manualOpen,
    startLiveBarcodeDecoding,
    stopScanner,
    verdictPopup,
  ]);

  const handleCloseVerdict = () => {
    setVerdictPopup(null);
    setDetectedCode('');
    scanLockRef.current = false;
  };

  // Fallback tap on viewfinder (when testing without a physical barcode in front of lens)
  const handleDemoFrameScan = () => {
    if (isChecking) return;
    processScannedBarcode(activeDemoProduct.barcode);
  };

  const openManualSheet = () => {
    stopScanner();
    setManualOpen(true);
    onSetSubScreen?.('manual');
  };

  const closeManualSheet = () => {
    setManualOpen(false);
    scanLockRef.current = false;
    onSetSubScreen?.('barcode');
  };

  const handleRetryCamera = () => {
    setCameraError(false);
    setCameraReady(false);
    setCameraKey((k) => k + 1);
  };

  const cleanDigits = barcodeInput.replace(/\D/g, '');
  const isLengthValid = cleanDigits.length >= 8 && cleanDigits.length <= 13;

  const handleManualCheck = (e) => {
    if (e) e.preventDefault();
    if (!isLengthValid) {
      onReportError(
        'manual',
        `Invalid barcode length (${cleanDigits.length} digits). Must be 8-13 digits.`,
        'Barcode must be 8 to 13 digits. Try tapping a sample code like 6281007123456.',
        'يجب أن يتكون الباركود من 8 إلى 13 رقماً. جرّب أحد الأرقام التجريبية بالأسفل.'
      );
      return;
    }

    closeManualSheet();
    processScannedBarcode(cleanDigits);
  };

  const safeAlternatives = SAFE_ALTERNATIVES_CATALOG.filter(
    (alt) => evaluateProductForProfile(alt, profile).status === 'safe'
  );

  return (
    <div className="ag-dark-surface flex min-h-[780px] flex-col bg-[var(--ag-ink)] px-6 py-6 text-white">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            stopScanner();
            onBack();
          }}
          aria-label={t.back}
          className="ag-focus-ring flex min-h-[48px] min-w-[48px] items-center gap-1.5 rounded-full px-2 text-[16px] font-medium text-white hover:bg-white/10"
        >
          <BackIcon className="h-5 w-5" />
          <span>{t.back}</span>
        </button>
        <h1 className="text-[18px] font-semibold text-white">{t.barcodeTitle}</h1>
        <div className="w-12" />
      </div>

      {/* Demo Product Switcher (hidden under Hick's Law simplification if hesitating!) */}
      {!isSimplifiedMode && (
        <div className="mt-4 rounded-[20px] border border-white/20 bg-white/10 p-3">
          <p className="mb-2 text-[14px] text-[var(--ag-border-light)]">{t.sampleProductLabel}</p>
          <div className="flex flex-wrap gap-1.5">
            {BARCODE_PRODUCTS.slice(0, 3).map((prod, idx) => (
              <button
                key={prod.barcode}
                type="button"
                onClick={() => setSelectedDemoIdx(idx)}
                className={`ag-focus-ring min-h-[48px] rounded-full px-3 text-[14px] font-medium transition ${
                  selectedDemoIdx === idx
                    ? 'bg-[var(--ag-gold)] text-[var(--ag-ink)] font-semibold'
                    : 'bg-white/15 text-white hover:bg-white/25'
                }`}
              >
                {lang === 'ar' ? prod.nameAr : prod.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Live Camera Viewfinder Frame */}
      <div className="my-auto flex flex-col items-center py-5">
        <div
          className={`relative h-[260px] w-full overflow-hidden rounded-[28px] border-4 border-[var(--ag-gold)] bg-black shadow-xl ${
            isSimplifiedMode ? 'ag-adaptive-highlight' : ''
          }`}
        >
          {!cameraError ? (
            <Webcam
              key={cameraKey}
              ref={webcamRef}
              audio={false}
              muted
              playsInline
              screenshotFormat="image/jpeg"
              videoConstraints={CAMERA_CONSTRAINTS}
              onUserMedia={() => {
                setCameraReady(true);
                setCameraError(false);
              }}
              onUserMediaError={() => {
                setCameraReady(false);
                setCameraError(true);
              }}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-[#042123] px-5 text-center">
              <Camera className="mb-2 h-10 w-10 text-[var(--ag-gold)]" />
              <p className="text-[14px] leading-snug text-[var(--ag-border-light)]">
                {t.cameraError}
              </p>
              <button
                type="button"
                onClick={handleRetryCamera}
                className="ag-focus-ring mt-3 flex min-h-[48px] items-center gap-1.5 rounded-full bg-[var(--ag-gold)] px-4 text-[14px] font-bold text-[var(--ag-ink)]"
              >
                <RefreshCw className="h-4 w-4" />
                <span>{t.retryCamera}</span>
              </button>
            </div>
          )}

          {/* Live Status Pill */}
          {!cameraError && (
            <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1 text-[14px] font-semibold text-white">
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  cameraReady ? 'animate-pulse bg-[#22C55E]' : 'bg-[var(--ag-gold)]'
                }`}
              />
              <span>{cameraReady ? t.liveCameraBadge : t.cameraRequesting}</span>
            </div>
          )}

          {/* Alignment Corner Guides (only shown during active camera view) */}
          {!cameraError && (
            <>
              <span className="pointer-events-none absolute left-4 top-12 h-5 w-5 rounded-tl-xl border-l-4 border-t-4 border-white/90" />
              <span className="pointer-events-none absolute right-4 top-12 h-5 w-5 rounded-tr-xl border-r-4 border-t-4 border-white/90" />
              <span className="pointer-events-none absolute bottom-4 left-4 h-5 w-5 rounded-bl-xl border-b-4 border-l-4 border-white/90" />
              <span className="pointer-events-none absolute bottom-4 right-4 h-5 w-5 rounded-br-xl border-b-4 border-r-4 border-white/90" />
            </>
          )}

          {/* 0.8s Checking Product Overlay */}
          {isChecking && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/75 px-4 text-center">
              <Loader2 className="h-12 w-12 animate-spin text-[var(--ag-gold)]" />
              <span className="text-[18px] font-semibold text-white">{t.checkingProduct}</span>
              {detectedCode && (
                <span className="text-[14px] font-medium text-[var(--ag-gold)]">
                  {t.barcodeDetected} {detectedCode}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Separated Demo Scan Action below the viewfinder to prevent overlap with Retry Camera */}
        {!isChecking && (
          <button
            type="button"
            onClick={handleDemoFrameScan}
            aria-label={t.tapFrameToScan}
            className="ag-focus-ring mt-4 flex min-h-[48px] w-full items-center justify-center rounded-full border border-[var(--ag-gold)]/70 bg-white/10 px-4 py-2 text-[14px] font-semibold text-white transition hover:bg-white/20"
          >
            {t.tapFrameToScan} · {activeDemoProduct.barcode}
          </button>
        )}

        {/* Helper caption >= 16px */}
        <p className="mt-3 text-center text-[16px] font-medium text-[var(--ag-border-light)]">
          {t.autoScanActive}
        </p>
      </div>

      {/* Fallback: Type the number instead (HTA 3.2) */}
      <button
        type="button"
        onClick={openManualSheet}
        className="ag-focus-ring flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border-2 border-white/60 px-5 text-[16px] font-semibold text-white hover:bg-white/10"
      >
        <Keyboard className="h-5 w-5 text-[var(--ag-gold)]" />
        <span>{t.typeNumberInstead}</span>
      </button>

      {/* S5a Manual Entry Bottom Sheet */}
      <BottomSheet isOpen={manualOpen} onClose={closeManualSheet} title={t.manualTitle}>
        <p className="mb-4 text-[16px] text-[var(--ag-secondary-text)]">{t.manualSubtitle}</p>

        <form onSubmit={handleManualCheck} className="space-y-4">
          <div>
            <label
              htmlFor="barcode-manual-input"
              className="mb-1.5 block text-[14px] font-semibold text-[var(--ag-ink)]"
            >
              {t.barcodeFieldLabel}
            </label>
            <input
              id="barcode-manual-input"
              type="text"
              inputMode="numeric"
              value={barcodeInput}
              onChange={(e) => setBarcodeInput(e.target.value.replace(/\D/g, '').slice(0, 13))}
              placeholder="6281007123456"
              className="ag-focus-ring h-[60px] w-full rounded-[20px] border-2 border-[var(--ag-secondary-text)] bg-white px-4 text-[22px] font-bold tracking-wider text-[var(--ag-ink)]"
            />
            <div className="mt-1.5 flex items-center justify-between text-[14px]">
              <span
                className={
                  cleanDigits.length > 0 && !isLengthValid
                    ? 'font-semibold text-[var(--ag-danger)]'
                    : 'text-[var(--ag-secondary-text)]'
                }
              >
                {t.barcodeHint}
              </span>
              <span className="font-semibold text-[var(--ag-ink)]">{cleanDigits.length}/13</span>
            </div>
          </div>

          {/* Quick-fill samples for error recovery & easy testing */}
          <div className="rounded-[18px] bg-[var(--ag-mist)] p-3">
            <p className="mb-2 text-[14px] font-semibold text-[var(--ag-ink)]">
              {lang === 'ar' ? 'أكواد سريعة للتجربة:' : 'Quick test codes:'}
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setBarcodeInput('6281007123456')}
                className="ag-focus-ring min-h-[48px] rounded-full border border-[var(--ag-secondary-text)] bg-white px-3 text-[14px] font-medium"
              >
                6281007123456 (Nuts)
              </button>
              <button
                type="button"
                onClick={() => setBarcodeInput('6281007661122')}
                className="ag-focus-ring min-h-[48px] rounded-full border border-[var(--ag-secondary-text)] bg-white px-3 text-[14px] font-medium"
              >
                6281007661122 (Safe)
              </button>
              <button
                type="button"
                onClick={() => setBarcodeInput('99999999')}
                className="ag-focus-ring min-h-[48px] rounded-full border border-[var(--ag-secondary-text)] bg-white px-3 text-[14px] font-medium"
              >
                99999999 (Unknown)
              </button>
            </div>
          </div>

          <button
            type="submit"
            aria-disabled={!isLengthValid}
            className={`ag-focus-ring flex min-h-[52px] w-full items-center justify-center rounded-full px-6 text-[16px] font-semibold transition ${
              isLengthValid
                ? 'bg-[var(--ag-ink)] text-white hover:opacity-95'
                : 'border border-[var(--ag-secondary-text)] bg-[var(--ag-mist)] text-[var(--ag-secondary-text)]'
            }`}
          >
            {t.checkProduct}
          </button>
        </form>
      </BottomSheet>

      {/* Verdict Popups (Safe, Not Safe, Product Not Found) */}
      {verdictPopup && (
        <div
          className="fixed inset-0 z-40 flex items-end justify-center bg-black/60 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCloseVerdict();
          }}
        >
          <div className="w-full max-w-[390px] rounded-t-[28px] bg-white p-6 text-[var(--ag-ink)] shadow-2xl">
            <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-[var(--ag-border-light)]" />

            {verdictPopup.kind === 'safe' && (
              <div className="rounded-[24px] bg-[var(--ag-safe)] p-6 text-center text-white">
                <CheckCircle2 className="mx-auto mb-2 h-12 w-12" />
                <h2 className="text-[38px] font-bold leading-none">{t.safeForYou}</h2>
                <p className="mt-1 text-[18px] font-medium">{t.safeSub}</p>
                <p className="mt-3 text-[16px] font-semibold">
                  {lang === 'ar' ? verdictPopup.product.nameAr : verdictPopup.product.name}
                </p>
                <p className="mt-1 text-[14px] text-white/95">{t.safeDetail}</p>
                <button
                  type="button"
                  onClick={handleCloseVerdict}
                  className="ag-focus-ring mt-5 flex min-h-[52px] w-full items-center justify-center rounded-full bg-white text-[16px] font-bold text-[var(--ag-safe)]"
                >
                  {t.done}
                </button>
              </div>
            )}

            {verdictPopup.kind === 'not_safe' && (
              <div className="rounded-[24px] bg-[var(--ag-danger)] p-6 text-center text-white">
                <AlertOctagon className="mx-auto mb-2 h-12 w-12" />
                <h2 className="text-[38px] font-bold leading-none">{t.notSafeForYou}</h2>
                <p className="mt-2 text-[18px] font-bold">
                  {t.containsLabel} {verdictPopup.evaluation.flaggedAllergens.join(', ')}
                </p>
                <p className="mt-2 text-[16px] text-white/95">
                  {lang === 'ar' ? verdictPopup.product.nameAr : verdictPopup.product.name}
                </p>
                <p className="mt-1 text-[14px] text-white/90">
                  {lang === 'ar'
                    ? verdictPopup.product.plainSummaryAr
                    : verdictPopup.product.plainSummary}
                </p>

                <div className="mt-5 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setVerdictPopup(null);
                      setAlternativesOpen(true);
                    }}
                    className="ag-focus-ring flex min-h-[52px] w-full items-center justify-center rounded-full bg-white text-[16px] font-bold text-[var(--ag-danger)]"
                  >
                    {t.showAlternatives}
                  </button>
                  <button
                    type="button"
                    onClick={handleCloseVerdict}
                    className="ag-focus-ring flex min-h-[52px] w-full items-center justify-center rounded-full border-2 border-white/80 text-[16px] font-semibold text-white"
                  >
                    {t.noThanks}
                  </button>
                </div>
              </div>
            )}

            {verdictPopup.kind === 'not_found' && (
              <div className="rounded-[24px] bg-[var(--ag-caution)] p-6 text-center text-white">
                <AlertTriangle className="mx-auto mb-2 h-12 w-12" />
                <h2 className="text-[28px] font-bold leading-tight">{t.productNotFound}</h2>
                <p className="mt-2 text-[16px] text-white/95">{t.productNotFoundDesc}</p>
                <p className="mt-1 text-[14px] text-white/90">#{verdictPopup.barcode}</p>
                <div className="mt-5 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      handleCloseVerdict();
                      openManualSheet();
                    }}
                    className="ag-focus-ring flex min-h-[52px] w-full items-center justify-center rounded-full bg-white text-[16px] font-bold text-[var(--ag-caution)]"
                  >
                    {t.tryAgain}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handleCloseVerdict();
                      onGoMenuScanner();
                    }}
                    className="ag-focus-ring flex min-h-[52px] w-full items-center justify-center rounded-full border-2 border-white/85 px-4 text-[16px] font-semibold text-white"
                  >
                    {t.scanMenuFallback}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* S15 Safe Alternatives Sheet */}
      <BottomSheet
        isOpen={alternativesOpen}
        onClose={() => {
          setAlternativesOpen(false);
          scanLockRef.current = false;
        }}
        title={t.alternativesTitle}
      >
        <p className="mb-4 text-[16px] text-[var(--ag-secondary-text)]">
          {t.alternativesSubtitle}
        </p>
        <div className="space-y-3">
          {safeAlternatives.map((alt) => (
            <div
              key={alt.id}
              className="ag-card rounded-[20px] border border-[var(--ag-secondary-text)] bg-[var(--ag-mist)] p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-[16px] font-bold text-[var(--ag-ink)]">
                    {lang === 'ar' ? alt.nameAr : alt.name}
                  </h3>
                  <p className="text-[14px] text-[var(--ag-secondary-text)]">{alt.brand}</p>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ag-safe)] px-3 py-1 text-[14px] font-semibold text-white">
                  <Sparkles className="h-3.5 w-3.5" />
                  {t.safe}
                </span>
              </div>
              <p className="mt-2 text-[14px] text-[var(--ag-ink)]">
                {lang === 'ar' ? alt.noteAr : alt.note}
              </p>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            setAlternativesOpen(false);
            scanLockRef.current = false;
          }}
          className="ag-focus-ring ag-dark-surface mt-5 flex min-h-[52px] w-full items-center justify-center rounded-full bg-[var(--ag-ink)] text-[16px] font-semibold text-white"
        >
          {t.done}
        </button>
      </BottomSheet>
    </div>
  );
}
