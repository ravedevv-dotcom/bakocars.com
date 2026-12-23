/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, MouseEvent } from 'react';
import {
  X,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Share2,
  MessageCircle,
  Maximize2,
  Film,
  Camera,
  Download,
  FolderDown,
  Loader2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Car, Inquiry, getImageUrl, getVideoUrl, handleImageFallback } from './types';
import { downloadSingleImage, downloadAllVehicleImages } from './imageDownloader';
import { LUXURY_EASE } from './MotionPrimitives';

interface CarDetailsModalProps {
  car: Car | null;
  onClose: () => void;
  onSubmitInquiry: (inquiry: Omit<Inquiry, 'id' | 'dateSubmitted' | 'status'>) => void;
  initialInquiryType?: 'Inquiry' | 'Test Drive' | 'Finance Quote' | 'Trade-In';
}

export const DETAIL_SLOT_LABELS = [
  'Slot 1: Cover / Main Exterior',
  'Slot 2: Front Three-Quarter',
  'Slot 3: Side Profile',
  'Slot 4: Rear & Exhaust',
  'Slot 5: Cockpit & Dashboard',
  'Slot 6: Steering & Console',
  'Slot 7: Rear Cabin & Seats',
  'Slot 8: Wheels & Details',
  'Slot 9: Engine Bay',
  'Slot 10: Trunk & Cargo',
  'Slot 11: Roof / Sunroof & Badging',
  'Slot 12: Additional Feature / Key',
];

export default function CarDetailsModal({
  car,
  onClose,
  onSubmitInquiry,
  initialInquiryType = 'Inquiry',
}: CarDetailsModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isVideoMode, setIsVideoMode] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isDownloadingSingle, setIsDownloadingSingle] = useState(false);
  const [isDownloadingAll, setIsDownloadingAll] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState('');

  const [inquiryType, setInquiryType] = useState<'Inquiry' | 'Test Drive' | 'Finance Quote' | 'Trade-In'>(
    initialInquiryType
  );
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchStartY, setTouchStartY] = useState<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isLightboxOpen) setIsLightboxOpen(false);
        else onClose();
      } else if (e.key === 'ArrowLeft' && car?.images?.length && car.images.length > 1) {
        setActiveImageIdx((prev) => (prev === 0 ? car.images.length - 1 : prev - 1));
      } else if (e.key === 'ArrowRight' && car?.images?.length && car.images.length > 1) {
        setActiveImageIdx((prev) => (prev + 1) % car.images.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen, car, onClose]);

  useEffect(() => {
    if (car) {
      setActiveImageIdx(0);
      setIsVideoMode((!car.images || car.images.length === 0) && Boolean(car.videoUrl));
      setSubmitSuccess(false);
      setInquiryType(initialInquiryType);
    }
  }, [car, initialInquiryType]);

  if (!car) return null;

  const currentImages = car.images || [];
  const isInquireOnly = !car.price || car.price <= 0;

  const formatCurrency = (val: number) => {
    if (!val || val <= 0) return 'Inquire for Price';
    return (
      '₦' +
      new Intl.NumberFormat('en-US', {
        maximumFractionDigits: 0,
      }).format(val)
    );
  };

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}?carId=${car.id}`;
    const shareData = {
      title: `${car.year ? `${car.year} ` : ''}${car.make} ${car.model} | Bako Cars`,
      text: `Inspect this ${car.year ? `${car.year} ` : ''}${car.make} ${car.model} at Bako Cars Abuja.`,
      url: shareUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // cancelled
      }
    } else {
      try {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        // ignore
      }
    }
  };

  const handlePrevImage = () => {
    if (currentImages.length <= 1) return;
    setActiveImageIdx((prev) => (prev === 0 ? currentImages.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    if (currentImages.length <= 1) return;
    setActiveImageIdx((prev) => (prev + 1) % currentImages.length);
  };

  const handleDownloadActiveImage = async (e: MouseEvent) => {
    e.stopPropagation();
    const activeUrl = currentImages[activeImageIdx];
    if (!activeUrl) return;
    setIsDownloadingSingle(true);
    try {
      const filename = `${car.year ? `${car.year}-` : ''}${car.make}-${car.model}-slot-${activeImageIdx + 1}.jpg`.replace(
        /[^a-zA-Z0-9.-]/g,
        '_'
      );
      await downloadSingleImage(getImageUrl(activeUrl, 1600), filename);
    } catch (err) {
      console.error('Single image download failed:', err);
    } finally {
      setIsDownloadingSingle(false);
    }
  };

  const handleDownloadAllImages = async (e: MouseEvent) => {
    e.stopPropagation();
    if (currentImages.length === 0) return;
    setIsDownloadingAll(true);
    setDownloadProgress('Preparing...');
    try {
      await downloadAllVehicleImages(car, (current, total) => {
        setDownloadProgress(`${current} / ${total}`);
      });
      setDownloadProgress('Saved');
      setTimeout(() => setDownloadProgress(''), 2500);
    } catch {
      setDownloadProgress('Failed');
      setTimeout(() => setDownloadProgress(''), 2500);
    } finally {
      setIsDownloadingAll(false);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
    setTouchStartY(e.touches[0].clientY);
  };

  const handleTouchEnd = (e: React.TouchEvent, isLightbox = false) => {
    if (touchStartX === null || touchStartY === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX;
    const deltaY = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(deltaX) > 50 && Math.abs(deltaX) > Math.abs(deltaY) * 1.5) {
      if (deltaX < 0) handleNextImage();
      else handlePrevImage();
    } else if (isLightbox && deltaY > 90 && Math.abs(deltaY) > Math.abs(deltaX) * 1.5) {
      setIsLightboxOpen(false);
    }
    setTouchStartX(null);
    setTouchStartY(null);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phoneNumber) return;
    setIsSubmitting(true);
    setTimeout(() => {
      onSubmitInquiry({
        carId: car.id,
        carName: `${car.year ? `${car.year} ` : ''}${car.make} ${car.model}`,
        fullName,
        phone: phoneNumber,
        email: emailAddress,
        inquiryType,
        message: inquiryMessage,
      });
      setIsSubmitting(false);
      setSubmitSuccess(true);
    }, 500);
  };

  const waInquiryUrl = `https://wa.me/message/JCOUM7I4Z2XVB1?text=${encodeURIComponent(
    `Hello Bako Cars, I am interested in the ${car.year ? `${car.year} ` : ''}${car.make} ${car.model} (Stock #: ${car.stockNumber || car.id}). Please provide inspection details.`
  )}`;

  const specRows: Array<{ label: string; value: string; accent?: string }> = [
    { label: 'Stock No.', value: car.stockNumber || car.id },
    ...(car.year ? [{ label: 'Model Year', value: String(car.year) }] : []),
    { label: 'Body Style', value: car.bodyType || 'SUV' },
    ...(car.mileage ? [{ label: 'Mileage', value: `${car.mileage.toLocaleString()} miles` }] : []),
    { label: 'Powertrain', value: car.engine || 'High Performance' },
    { label: 'Transmission', value: car.transmission || 'Automatic' },
    { label: 'Drivetrain', value: car.drivetrain || 'AWD' },
    { label: 'Fuel', value: car.fuelType || 'Petrol' },
    ...(car.interiorColor ? [{ label: 'Interior', value: car.interiorColor }] : []),
    ...(car.condition ? [{ label: 'Condition', value: car.condition, accent: 'text-[#C8B28A]' }] : []),
    { label: 'Location', value: car.location || 'Behind Tsukunda House, Abuja' },
    { label: 'Customs Duty', value: 'Paid & Verified', accent: 'text-[#8AB09E]' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
      className="fixed inset-0 z-50 bg-[#07080A]/85 backdrop-blur-md flex justify-end select-text"
      onClick={onClose}
    >
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.48, ease: LUXURY_EASE }}
        className="w-full max-w-[1180px] h-full bg-[#0B0D10] border-l border-[rgba(218,210,196,0.14)] flex flex-col overflow-hidden text-[#F3EFE8]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Dossier Header */}
        <div className="flex items-center justify-between px-5 sm:px-8 py-4 border-b border-[rgba(218,210,196,0.12)] bg-[#07080A] shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-display text-lg tracking-[0.22em] text-[#F3EFE8] uppercase shrink-0">
              Bako Cars
            </span>
            <span className="hidden sm:inline font-mono text-[10px] text-[#7A756C] uppercase tracking-[0.2em] truncate">
              · Vehicle Dossier
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={waInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-[rgba(218,210,196,0.16)] hover:border-[#C8B28A] text-[10px] font-mono uppercase tracking-[0.18em] text-[#F3EFE8] hover:text-[#C8B28A] transition-colors"
              title="Chat on WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5 stroke-[1.5]" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>

            <button
              onClick={handleShare}
              className={`p-2 border transition-colors cursor-pointer ${
                copied
                  ? 'border-[#8AB09E] text-[#8AB09E]'
                  : 'border-[rgba(218,210,196,0.16)] hover:border-[#C8B28A] text-[#F3EFE8]/80 hover:text-[#F3EFE8]'
              }`}
              title={copied ? 'Link copied' : 'Share vehicle'}
            >
              <Share2 className="w-4 h-4 stroke-[1.5]" />
            </button>

            <button
              onClick={onClose}
              className="p-2 border border-[rgba(218,210,196,0.16)] hover:border-[#F3EFE8] text-[#F3EFE8] transition-colors cursor-pointer"
              aria-label="Close dossier"
            >
              <X className="w-4 h-4 stroke-[1.5]" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-5 sm:p-8 lg:p-10 flex-grow space-y-8">
          {/* Vehicle Title Lockup */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[rgba(218,210,196,0.12)]">
            <div className="space-y-1.5">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.26em] text-[#C8B28A] font-tabular">
                {car.year ? `${car.year} · ` : ''}{car.make}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-normal text-[#F3EFE8] leading-tight">
                {car.model}
              </h1>
            </div>

            <div className="md:text-right shrink-0 space-y-1">
              <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#7A756C]">
                Showroom Price
              </span>
              <span
                className={`font-mono font-tabular tracking-tight ${
                  isInquireOnly
                    ? 'text-sm uppercase tracking-[0.18em] text-[#C8B28A]'
                    : 'text-2xl sm:text-3xl font-medium text-[#F3EFE8]'
                }`}
              >
                {formatCurrency(car.price)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {/* LEFT: Media Gallery & Narrative */}
            <div className="lg:col-span-7 space-y-6">
              {car.videoUrl && (
                <div className="flex items-center gap-6 border-b border-[rgba(218,210,196,0.12)]">
                  <button
                    onClick={() => setIsVideoMode(false)}
                    className={`pb-3 inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] border-b transition-colors cursor-pointer ${
                      !isVideoMode
                        ? 'text-[#F3EFE8] border-[#C8B28A]'
                        : 'text-[#7A756C] border-transparent hover:text-[#F3EFE8]'
                    }`}
                  >
                    <Camera className="w-3.5 h-3.5 stroke-[1.5]" />
                    <span>Gallery ({currentImages.length})</span>
                  </button>
                  <button
                    onClick={() => setIsVideoMode(true)}
                    className={`pb-3 inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] border-b transition-colors cursor-pointer ${
                      isVideoMode
                        ? 'text-[#F3EFE8] border-[#C8B28A]'
                        : 'text-[#7A756C] border-transparent hover:text-[#F3EFE8]'
                    }`}
                  >
                    <Film className="w-3.5 h-3.5 stroke-[1.5]" />
                    <span>Film Reel</span>
                  </button>
                </div>
              )}

              {/* Primary Media Frame */}
              <div className="space-y-3">
                <div
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#07080A] border border-[rgba(218,210,196,0.12)] group"
                  onClick={() => !isVideoMode && currentImages.length > 0 && setIsLightboxOpen(true)}
                  onTouchStart={handleTouchStart}
                  onTouchEnd={(e) => handleTouchEnd(e, false)}
                >
                  {isVideoMode && car.videoUrl ? (
                    <video
                      src={getVideoUrl(car.videoUrl)}
                      controls
                      autoPlay
                      playsInline
                      preload="auto"
                      className="w-full h-full object-cover"
                    >
                      <source src={getVideoUrl(car.videoUrl)} type="video/mp4" />
                    </video>
                  ) : currentImages.length > 0 ? (
                    <>
                      <img
                        src={getImageUrl(currentImages[activeImageIdx] || currentImages[0], 1100)}
                        alt={`${car.make} ${car.model}`}
                        loading="eager"
                        decoding="async"
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.015] cursor-zoom-in"
                        referrerPolicy="no-referrer"
                        onError={(e) =>
                          handleImageFallback(e, currentImages[activeImageIdx] || currentImages[0])
                        }
                      />

                      <div className="absolute top-3.5 left-3.5 z-20 flex items-center gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsLightboxOpen(true);
                          }}
                          className="p-2 bg-[#07080A]/75 hover:bg-[#07080A] text-[#F3EFE8] border border-[rgba(218,210,196,0.2)] backdrop-blur-sm transition-colors cursor-pointer"
                          title="Fullscreen view"
                        >
                          <Maximize2 className="w-3.5 h-3.5 stroke-[1.5]" />
                        </button>
                      </div>

                      {currentImages.length > 1 && (
                        <>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handlePrevImage();
                            }}
                            className="absolute left-3.5 top-1/2 -translate-y-1/2 p-2.5 bg-[#07080A]/75 hover:bg-[#07080A] text-[#F3EFE8] border border-[rgba(218,210,196,0.2)] backdrop-blur-sm transition-colors cursor-pointer z-10"
                            aria-label="Previous image"
                          >
                            <ChevronLeft className="w-4 h-4 stroke-[1.5]" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleNextImage();
                            }}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 p-2.5 bg-[#07080A]/75 hover:bg-[#07080A] text-[#F3EFE8] border border-[rgba(218,210,196,0.2)] backdrop-blur-sm transition-colors cursor-pointer z-10"
                            aria-label="Next image"
                          >
                            <ChevronRight className="w-4 h-4 stroke-[1.5]" />
                          </button>
                        </>
                      )}
                    </>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-[#0F1116] p-8 text-center space-y-2.5">
                      <Camera className="w-7 h-7 text-[#C8B28A]/65 stroke-[1.5]" />
                      <p className="font-display text-2xl text-[#F3EFE8]">Photography In Progress</p>
                      <p className="font-mono text-[10.5px] text-[#B8B2A7] uppercase tracking-[0.18em] max-w-sm">
                        Message our Abuja desk on WhatsApp for a live walkaround video.
                      </p>
                    </div>
                  )}
                </div>

                {/* Image Meta & Download Actions */}
                {!isVideoMode && currentImages.length > 0 && (
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#B8B2A7]">
                    <span className="font-tabular">
                      Plate {activeImageIdx + 1} / {currentImages.length}
                    </span>

                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={handleDownloadActiveImage}
                        disabled={isDownloadingSingle}
                        className="inline-flex items-center gap-1.5 hover:text-[#C8B28A] transition-colors cursor-pointer"
                      >
                        {isDownloadingSingle ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin text-[#C8B28A]" />
                        ) : (
                          <Download className="w-3.5 h-3.5 stroke-[1.5]" />
                        )}
                        <span>Save Photo</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleDownloadAllImages}
                        disabled={isDownloadingAll}
                        className="inline-flex items-center gap-1.5 text-[#C8B28A] hover:text-[#F3EFE8] transition-colors cursor-pointer"
                      >
                        {isDownloadingAll ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            <span>{downloadProgress || 'Archiving...'}</span>
                          </>
                        ) : (
                          <>
                            <FolderDown className="w-3.5 h-3.5 stroke-[1.5]" />
                            <span>Save All ({currentImages.length})</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}

                {/* Thumbnail Grid */}
                {!isVideoMode && currentImages.length > 1 && (
                  <div className="grid grid-cols-5 sm:grid-cols-6 gap-2 pt-2" id="image-thumbnails-wrapper">
                    {currentImages.map((img, index) => {
                      const isActive = index === activeImageIdx;
                      return (
                        <button
                          key={index}
                          type="button"
                          onClick={() => setActiveImageIdx(index)}
                          className={`aspect-[16/10] overflow-hidden border transition-all cursor-pointer ${
                            isActive
                              ? 'border-[#C8B28A] opacity-100'
                              : 'border-[rgba(218,210,196,0.1)] opacity-55 hover:opacity-100'
                          }`}
                          title={DETAIL_SLOT_LABELS[index] || `Photo ${index + 1}`}
                        >
                          <img
                            src={getImageUrl(img, 240)}
                            alt={`View ${index + 1}`}
                            className="w-full h-full object-cover"
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            onError={(e) => handleImageFallback(e, img)}
                          />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Description & Verified Highlights */}
              <div className="pt-4 border-t border-[rgba(218,210,196,0.12)] space-y-5">
                <div className="space-y-2.5">
                  <h3 className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#C8B28A]">
                    Overview
                  </h3>
                  <p className="text-[14px] text-[#F3EFE8]/78 leading-relaxed font-light">
                    {car.description ||
                      `This ${car.year ? `${car.year} ` : ''}${car.make} ${car.model} is available for private inspection behind Tsukunda House, Abuja, with nationwide enclosed delivery available.`}
                  </p>
                </div>

                {car.highlights && car.highlights.length > 0 && (
                  <div className="pt-4 border-t border-[rgba(218,210,196,0.1)] space-y-3">
                    <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#7A756C]">
                      Key Equipment &amp; Provenance
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[13px] text-[#B8B2A7] font-light">
                      {car.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#8AB09E] shrink-0 mt-1 stroke-[1.5]" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT: Hairline Spec Table & Private Concierge Form */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-[#0F1116] border border-[rgba(218,210,196,0.12)] p-6 space-y-5">
                <h3 className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#C8B28A] pb-3 border-b border-[rgba(218,210,196,0.1)]">
                  Specification Sheet
                </h3>

                <dl className="divide-y divide-[rgba(218,210,196,0.08)] text-[12px] font-mono">
                  {specRows.map((row) => (
                    <div key={row.label} className="py-2.5 flex items-baseline justify-between gap-4">
                      <dt className="text-[#7A756C] uppercase tracking-[0.14em] text-[10px] shrink-0">
                        {row.label}
                      </dt>
                      <dd
                        className={`text-right font-tabular truncate ${row.accent || 'text-[#F3EFE8]'}`}
                        title={row.value}
                      >
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <a
                  href={waInquiryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 bg-[#F3EFE8] hover:bg-[#C8B28A] text-[#07080A] text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors flex items-center justify-center gap-2.5"
                >
                  <MessageCircle className="w-4 h-4 stroke-[1.75]" />
                  <span>Inquire on WhatsApp</span>
                </a>
              </div>

              {/* Concierge Inquiry Form */}
              <div className="bg-[#07080A] border border-[rgba(218,210,196,0.12)] p-6 space-y-5">
                <div className="pb-3 border-b border-[rgba(218,210,196,0.1)] flex items-baseline justify-between">
                  <h3 className="font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#F3EFE8]">
                    Private Request
                  </h3>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#7A756C]">
                    Abuja Desk
                  </span>
                </div>

                {submitSuccess ? (
                  <div className="py-8 text-center space-y-3">
                    <CheckCircle2 className="w-7 h-7 text-[#8AB09E] mx-auto stroke-[1.5]" />
                    <p className="font-display text-2xl text-[#F3EFE8]">Request Received</p>
                    <p className="text-[12.5px] text-[#B8B2A7] font-light">
                      Our Abuja specialist will contact you shortly on {phoneNumber}.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-1.5">
                      {(['Inquiry', 'Test Drive', 'Finance Quote', 'Trade-In'] as const).map(
                        (type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setInquiryType(type)}
                            className={`py-2 px-2 font-mono text-[10px] uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                              inquiryType === type
                                ? 'border-[#C8B28A] text-[#C8B28A] bg-[#C8B28A]/8'
                                : 'border-[rgba(218,210,196,0.12)] text-[#7A756C] hover:text-[#F3EFE8]'
                            }`}
                          >
                            {type}
                          </button>
                        )
                      )}
                    </div>

                    <div>
                      <label className="block font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#B8B2A7] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full bg-transparent border-b border-[rgba(218,210,196,0.2)] focus:border-[#C8B28A] py-2 text-sm text-[#F3EFE8] placeholder-[#7A756C] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#B8B2A7] mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="0816 733 2017"
                        className="w-full bg-transparent border-b border-[rgba(218,210,196,0.2)] focus:border-[#C8B28A] py-2 text-sm text-[#F3EFE8] placeholder-[#7A756C] focus:outline-none transition-colors font-tabular"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#B8B2A7] mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={emailAddress}
                        onChange={(e) => setEmailAddress(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full bg-transparent border-b border-[rgba(218,210,196,0.2)] focus:border-[#C8B28A] py-2 text-sm text-[#F3EFE8] placeholder-[#7A756C] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#B8B2A7] mb-1.5">
                        Notes
                      </label>
                      <textarea
                        rows={2}
                        value={inquiryMessage}
                        onChange={(e) => setInquiryMessage(e.target.value)}
                        placeholder="Preferred viewing time, trade-in vehicle, or questions..."
                        className="w-full bg-transparent border-b border-[rgba(218,210,196,0.2)] focus:border-[#C8B28A] py-2 text-sm text-[#F3EFE8] placeholder-[#7A756C] focus:outline-none transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 border border-[rgba(200,178,138,0.5)] hover:bg-[#C8B28A] text-[#F3EFE8] hover:text-[#07080A] text-[10.5px] font-semibold uppercase tracking-[0.22em] transition-colors cursor-pointer flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <span>Submit Request</span>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {isLightboxOpen && currentImages.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#07080A]/98 flex items-center justify-center p-4"
            onClick={() => setIsLightboxOpen(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={(e) => handleTouchEnd(e, true)}
          >
            <div className="relative max-w-7xl max-h-[95vh] w-full flex items-center justify-center">
              <img
                src={getImageUrl(currentImages[activeImageIdx] || currentImages[0], 2048)}
                alt={`${car.make} ${car.model}`}
                className="max-w-full max-h-[88vh] object-contain"
              />

              <div className="absolute top-2 right-2 flex items-center gap-2">
                <button
                  onClick={handleDownloadActiveImage}
                  className="p-2.5 bg-[#07080A]/85 border border-[rgba(218,210,196,0.22)] text-[#F3EFE8] hover:border-[#C8B28A] cursor-pointer"
                  title="Save photo"
                >
                  <Download className="w-4 h-4 stroke-[1.5]" />
                </button>
                <button
                  onClick={() => setIsLightboxOpen(false)}
                  className="p-2.5 bg-[#07080A]/85 border border-[rgba(218,210,196,0.22)] text-[#F3EFE8] hover:border-[#F3EFE8] cursor-pointer"
                  title="Close"
                >
                  <X className="w-4 h-4 stroke-[1.5]" />
                </button>
              </div>

              {currentImages.length > 1 && (
                <>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePrevImage();
                    }}
                    className="absolute left-2 top-1/2 -translate-y-1/2 p-3 bg-[#07080A]/85 border border-[rgba(218,210,196,0.22)] text-[#F3EFE8] hover:border-[#C8B28A] cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5 stroke-[1.5]" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNextImage();
                    }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-3 bg-[#07080A]/85 border border-[rgba(218,210,196,0.22)] text-[#F3EFE8] hover:border-[#C8B28A] cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5 stroke-[1.5]" />
                  </button>
                </>
              )}

              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#B8B2A7] font-tabular">
                {activeImageIdx + 1} / {currentImages.length}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
