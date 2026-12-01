import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  ExternalLink,
  Navigation,
  Copy,
  Check,
} from 'lucide-react';
import { ShopConfig } from '../config/shopConfig';

interface LocationContactSectionProps {
  config: ShopConfig;
}

export const LocationContactSection: React.FC<LocationContactSectionProps> = ({
  config,
}) => {
  const [copiedAddress, setCopiedAddress] = useState(false);

  const encodedMapQuery = encodeURIComponent(config.mapLocationQuery || config.address);
  const googleMapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodedMapQuery}`;
  const googleMapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodedMapQuery}`;
  const googleMapsEmbedUrl = `https://maps.google.com/maps?q=${encodedMapQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  const cleanWhatsapp = config.whatsappNumber.replace(/\D/g, '');
  const whatsappChatUrl = `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
    `नमस्ते ${config.shopName}! मुझे आपकी दुकान के पते और मेनू के बारे में जानकारी चाहिए।`
  )}`;

  const cleanTel = config.phoneDisplay.replace(/[^\d+]/g, '');

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(config.address);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <section id="location" className="py-16 sm:py-20 bg-[#FFFBF5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-semibold text-[#D95D14] mb-2">
            Visit Us · आइए पधारें
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold text-[#2C1810] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Location, Timings &amp; Contact
          </h2>
          <p className="text-base text-[#5C3A28] mt-2">
            Stop by for fresh hot samosas and kulhad chai, or message us directly on WhatsApp for bulk party and festival sweet boxes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Contact, Address & Opening Hours */}
          <div id="contact" className="lg:col-span-5 flex flex-col justify-between gap-6">
            {/* Address & Direct Contact Card */}
            <div className="bg-white rounded-2xl border border-[#EADBC8] p-6 space-y-6">
              <div>
                <div className="flex items-center gap-2 text-sm font-bold text-[#2C1810] mb-2">
                  <MapPin className="w-4 h-4 text-[#D95D14] shrink-0" aria-hidden="true" />
                  <span>Shop Address</span>
                </div>
                <p className="text-sm sm:text-base text-[#5C3A28] leading-relaxed">
                  {config.address}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FDF5E8] hover:bg-[#FEF3C7] text-xs font-semibold text-[#5C3A28] transition-colors cursor-pointer"
                  >
                    {copiedAddress ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
                        <span className="text-[#15803D]">Address Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>

                  <a
                    href={googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FDF5E8] hover:bg-[#FEF3C7] text-xs font-semibold text-[#D95D14] transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>

              <div className="pt-5 border-t border-[#F3E7D7] space-y-4">
                <div>
                  <div className="flex items-center gap-2 text-sm font-bold text-[#2C1810] mb-1.5">
                    <Phone className="w-4 h-4 text-[#D95D14] shrink-0" aria-hidden="true" />
                    <span>Phone Number</span>
                  </div>
                  <a
                    href={`tel:${cleanTel}`}
                    className="text-base font-semibold text-[#2C1810] hover:text-[#D95D14] transition-colors tabular-nums"
                  >
                    {config.phoneDisplay}
                  </a>
                </div>

                <a
                  href={whatsappChatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 min-h-[48px] rounded-xl bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-sm transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Contact on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Opening Hours Card */}
            <div className="bg-[#FDF5E8] rounded-2xl border border-[#EADBC8] p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-[#2C1810] mb-4">
                <Clock className="w-4 h-4 text-[#D95D14] shrink-0" aria-hidden="true" />
                <span>Opening Hours</span>
              </div>
              <dl className="space-y-3 text-sm">
                {config.openingHours.map((row) => (
                  <div
                    key={row.id}
                    className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b border-[#EADBC8] last:border-b-0 last:pb-0"
                  >
                    <dt className="text-[#5C3A28] font-medium">{row.label}</dt>
                    <dd className="font-bold text-[#2C1810] tabular-nums">
                      {row.timing}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Right: Google Maps Integration Card */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex-1 bg-white rounded-2xl border border-[#EADBC8] overflow-hidden flex flex-col min-h-[380px]">
              <div className="px-5 py-3.5 border-b border-[#EADBC8] bg-[#FDF5E8] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-[#2C1810]">
                    Map Location — {config.shopName}
                  </h3>
                  <p className="text-xs text-[#7C4D33]">
                    Kiratpur – Muzzampur Narayan Road, Post Bhojpur
                  </p>
                </div>
                <a
                  href={googleMapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white border border-[#EADBC8] hover:border-[#D95D14] text-xs font-semibold text-[#2C1810] hover:text-[#D95D14] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="relative flex-1 min-h-[320px] bg-[#F6E6CE]">
                <iframe
                  title={`${config.shopName} Location Map`}
                  src={googleMapsEmbedUrl}
                  className="w-full h-full min-h-[320px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
