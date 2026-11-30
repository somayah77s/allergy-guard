import React, { useRef, useState } from 'react';
import Webcam from 'react-webcam';
import { ArrowLeft, ArrowRight, Camera, Loader2, RefreshCw, UtensilsCrossed } from 'lucide-react';
import { RESTAURANT_MENUS, evaluateDishForProfile } from '../data/mockDatabase';

const CAMERA_CONSTRAINTS = {
  facingMode: 'environment',
};

export function MenuScannerScreen({
  profile,
  initialReportMenuId,
  onBack,
  onRecordScan,
  onSetSubScreen,
  isSimplifiedMode,
  lang,
  t,
}) {
  const initialMenu =
    RESTAURANT_MENUS.find((m) => m.id === initialReportMenuId) || RESTAURANT_MENUS[0];

  const [selectedMenuId, setSelectedMenuId] = useState(initialMenu.id);
  const [stage, setStage] = useState(initialReportMenuId ? 'report' : 'camera'); // 'camera' | 'analyzing' | 'report'
  const [capturedImage, setCapturedImage] = useState(null);
  const [cameraReady, setCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState(false);
  const [cameraKey, setCameraKey] = useState(0);

  const webcamRef = useRef(null);

  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;
  const activeMenu = RESTAURANT_MENUS.find((m) => m.id === selectedMenuId) || RESTAURANT_MENUS[0];

  const evaluatedDishes = activeMenu.dishes.map((dish) => ({
    ...dish,
    risk: evaluateDishForProfile(dish, profile),
  }));

  const avoidCount = evaluatedDishes.filter((d) => d.risk === 'avoid').length;
  const carefulCount = evaluatedDishes.filter((d) => d.risk === 'careful').length;
  const safeCount = evaluatedDishes.filter((d) => d.risk === 'safe').length;

  const handleCapture = () => {
    const shot = webcamRef.current?.getScreenshot?.() || null;
    setCapturedImage(shot);
    setStage('analyzing');
    onSetSubScreen?.('analyzing');

    setTimeout(() => {
      onRecordScan({
        id: `menu-${Date.now()}`,
        kind: 'menu',
        menuId: activeMenu.id,
        title: `${activeMenu.restaurantName} Menu`,
        titleAr: `منيو ${activeMenu.restaurantNameAr}`,
        status: 'menu_check',
        flagged: profile?.allergens || [],
        summary: `${avoidCount} avoid, ${carefulCount} careful, ${safeCount} safe`,
        summaryAr: `${avoidCount} تجنّب، ${carefulCount} حذر، ${safeCount} آمن`,
        timestamp: 'Just now',
      });
      setStage('report');
      onSetSubScreen?.('menu');
    }, 1500); // 1.5s matches Phase 2 NFR1 (< 2 seconds)
  };

  const handleRetryCamera = () => {
    setCameraError(false);
    setCameraReady(false);
    setCameraKey((k) => k + 1);
  };

  if (stage === 'analyzing') {
    return (
      <div className="ag-dark-surface flex min-h-[780px] flex-col items-center justify-center bg-[var(--ag-ink)] px-6 text-center text-white">
        {capturedImage && (
          <div className="mb-5 w-full max-w-[260px] overflow-hidden rounded-[20px] border-2 border-[var(--ag-gold)] shadow-lg">
            <img
              src={capturedImage}
              alt={t.capturedPhotoLabel}
              className="h-36 w-full object-cover opacity-85"
            />
          </div>
        )}
        <Loader2 className="mb-4 h-14 w-14 animate-spin text-[var(--ag-gold)]" />
        <h1 className="text-[26px] font-bold">{t.analyzingTitle}</h1>
        <p className="mt-2 max-w-[280px] text-[16px] text-[var(--ag-border-light)]">
          {t.analyzingSub}
        </p>
      </div>
    );
  }

  if (stage === 'report') {
    return (
      <div className="ag-mist-surface flex min-h-[780px] flex-col bg-[var(--ag-mist)] px-6 pb-8 pt-6 text-[var(--ag-ink)]">
        <div className="mb-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => {
              setCapturedImage(null);
              setStage('camera');
            }}
            aria-label={t.back}
            className="ag-focus-ring flex min-h-[48px] min-w-[48px] items-center gap-1.5 rounded-full px-2 text-[16px] font-medium hover:bg-black/5"
          >
            <BackIcon className="h-5 w-5" />
            <span>{t.back}</span>
          </button>
          <span className="text-[14px] font-semibold text-[var(--ag-secondary-text)]">
            {lang === 'ar' ? activeMenu.restaurantNameAr : activeMenu.restaurantName}
          </span>
        </div>

        <h1 className="text-[28px] font-bold leading-tight">{t.riskReportTitle}</h1>

        {capturedImage && (
          <div className="ag-card mt-3 overflow-hidden rounded-[20px] border border-[var(--ag-secondary-text)] bg-white">
            <img
              src={capturedImage}
              alt={t.capturedPhotoLabel}
              className="h-28 w-full object-cover"
            />
          </div>
        )}

        {/* Risk Summary Pills */}
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-[18px] bg-[var(--ag-danger)] px-2 py-2.5 text-white">
            <span className="block text-[22px] font-bold leading-none">{avoidCount}</span>
            <span className="mt-1 block text-[14px] font-medium">{t.avoid}</span>
          </div>
          <div className="rounded-[18px] bg-[var(--ag-caution)] px-2 py-2.5 text-white">
            <span className="block text-[22px] font-bold leading-none">{carefulCount}</span>
            <span className="mt-1 block text-[14px] font-medium">{t.careful}</span>
          </div>
          <div className="rounded-[18px] bg-[var(--ag-safe)] px-2 py-2.5 text-white">
            <span className="block text-[22px] font-bold leading-none">{safeCount}</span>
            <span className="mt-1 block text-[14px] font-medium">{t.safe}</span>
          </div>
        </div>

        {/* Dish Risk Band Cards */}
        <div className="mt-5 flex-1 space-y-3">
          {evaluatedDishes.map((dish) => {
            const bandColor =
              dish.risk === 'avoid'
                ? 'border-s-[8px] border-s-[var(--ag-danger)]'
                : dish.risk === 'careful'
                  ? 'border-s-[8px] border-s-[var(--ag-caution)]'
                  : 'border-s-[8px] border-s-[var(--ag-safe)]';
            const badgeBg =
              dish.risk === 'avoid'
                ? 'bg-[var(--ag-danger)]'
                : dish.risk === 'careful'
                  ? 'bg-[var(--ag-caution)]'
                  : 'bg-[var(--ag-safe)]';
            const badgeLabel =
              dish.risk === 'avoid' ? t.avoid : dish.risk === 'careful' ? t.careful : t.safe;

            return (
              <div
                key={dish.id}
                className={`ag-dish-card rounded-[20px] border border-[var(--ag-secondary-text)] bg-[var(--ag-white)] p-4 shadow-sm ${bandColor}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-[18px] font-semibold text-[var(--ag-ink)]">
                    {lang === 'ar' ? dish.nameAr : dish.name}
                  </h2>
                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-[14px] font-semibold text-white ${badgeBg}`}
                  >
                    {badgeLabel}
                  </span>
                </div>
                <p className="mt-1.5 text-[14px] text-[var(--ag-secondary-text)]">
                  {dish.risk === 'safe'
                    ? t.safeDetail
                    : lang === 'ar'
                      ? dish.reasonAr
                      : dish.reason}
                </p>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onBack}
          className="ag-focus-ring ag-dark-surface mt-6 flex min-h-[52px] w-full items-center justify-center rounded-full bg-[var(--ag-ink)] text-[16px] font-semibold text-white"
        >
          {t.done}
        </button>
      </div>
    );
  }

  return (
    <div className="ag-dark-surface flex min-h-[780px] flex-col bg-[var(--ag-ink)] px-6 py-6 text-white">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          aria-label={t.back}
          className="ag-focus-ring flex min-h-[48px] min-w-[48px] items-center gap-1.5 rounded-full px-2 text-[16px] font-medium text-white hover:bg-white/10"
        >
          <BackIcon className="h-5 w-5" />
          <span>{t.back}</span>
        </button>
        <h1 className="text-[18px] font-semibold">{t.menuScannerTitle}</h1>
        <div className="w-12" />
      </div>

      {/* Menu Preset Switcher (hidden if simplified mode triggers) */}
      {!isSimplifiedMode && (
        <div className="mt-4 rounded-[20px] border border-white/20 bg-white/10 p-3">
          <p className="mb-2 text-[14px] text-[var(--ag-border-light)]">{t.sampleMenuLabel}</p>
          <div className="flex flex-wrap gap-2">
            {RESTAURANT_MENUS.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedMenuId(m.id)}
                className={`ag-focus-ring min-h-[48px] rounded-full px-3.5 text-[14px] font-medium ${
                  selectedMenuId === m.id
                    ? 'bg-[var(--ag-gold)] text-[var(--ag-ink)] font-semibold'
                    : 'bg-white/15 text-white hover:bg-white/25'
                }`}
              >
                {lang === 'ar' ? m.restaurantNameAr : m.restaurantName}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Live Rear Camera Menu Viewfinder */}
      <div className="my-auto flex flex-col items-center py-5">
        <div className="relative h-[280px] w-full overflow-hidden rounded-[28px] border-2 border-[var(--ag-gold)] bg-black shadow-xl">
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
              <UtensilsCrossed className="mb-2 h-10 w-10 text-[var(--ag-gold)]" />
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

          {/* Restaurant Context Overlay */}
          <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-[16px] bg-black/70 px-3.5 py-2 text-white backdrop-blur-sm">
            <span className="flex items-center gap-2 text-[14px] font-semibold text-[var(--ag-gold)]">
              <UtensilsCrossed className="h-4 w-4 shrink-0" />
              <span>{lang === 'ar' ? activeMenu.restaurantNameAr : activeMenu.restaurantName}</span>
            </span>
          </div>
        </div>

        <p className="mt-4 text-center text-[16px] font-medium text-[var(--ag-border-light)]">
          {t.tapCaptureMenu}
        </p>
      </div>

      {/* Gold Accent Capture Button */}
      <button
        type="button"
        onClick={handleCapture}
        className={`ag-focus-ring ag-accent-btn flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[var(--ag-gold)] px-6 text-[16px] font-bold text-[var(--ag-ink)] shadow-lg transition hover:brightness-105 ${
          isSimplifiedMode ? 'ag-adaptive-highlight' : ''
        }`}
      >
        <Camera className="h-5 w-5" />
        <span>{t.capture}</span>
      </button>
    </div>
  );
}
