import {
  COMPANY_KVAC_LISTING_NOTE,
  CONTACT_EMAIL,
  HOTLINE_DISPLAY,
  HOTLINE_SECONDARY_DISPLAY,
  HOTLINE_SECONDARY_TEL,
  HOTLINE_TEL,
  KOREA_VISA_PORTAL_URL,
  KVAC_HCM_URL,
  KVAC_ORIGINAL_NOTICE_URL,
  OFFICE_LOCATIONS,
  PUBLIC_LEGAL_DISCLOSURE,
  pushGtmEvent,
  TAX_REGISTRATION_NOTE,
  ZALO_URL,
} from '../data/visaData';

export function Footer() {
  return (
    <footer className="px-page-margin md:px-0 pt-gutter-xl pb-24 md:py-gutter-xl bg-light-primary text-light-on-primary">
      <div className="max-w-6xl mx-auto md:px-gutter-lg flex flex-col gap-gutter-lg">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-start">
          {/* Brand & Legal Info */}
          <div className="md:col-span-5 flex flex-col gap-gutter-sm">
            <div className="inline-block bg-white rounded-md px-3 py-1.5 w-fit">
              <img
                src="/assets/aistudio/visa5s-logo.png"
                alt="Visa5S - Hãy đến nơi nào bạn muốn"
                className="h-9 w-auto object-contain"
              />
            </div>
            <p className="font-body text-body-sm font-semibold text-light-on-primary">
              ASIA BLUE SKY INVESTMENT CONSULTANCY COMPANY LIMITED
            </p>
            <p className="font-body text-body-sm text-light-on-primary/90">
              {TAX_REGISTRATION_NOTE}
            </p>
            <p className="font-body text-body-sm text-light-on-primary/90 text-pretty">
              {COMPANY_KVAC_LISTING_NOTE}{' '}
              <a
                href={KVAC_ORIGINAL_NOTICE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                Thông báo gốc KVAC TP.HCM
              </a>
            </p>
          </div>

          {/* Office Addresses */}
          <div className="md:col-span-4 flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-primary/95">
            <span className="font-label text-label-md text-light-on-primary pb-1">
              Hệ thống văn phòng tư vấn
            </span>
            {OFFICE_LOCATIONS.map((office) => (
              <p key={office.id} className="flex items-start gap-1.5">
                <span
                  className="material-symbols-outlined text-[18px] shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  location_on
                </span>
                <span>
                  <strong>{office.label === 'Văn phòng TP.HCM' ? 'VP' : office.label}:</strong>{' '}
                  {office.address}
                </span>
              </p>
            ))}
          </div>

          {/* Hotlines, Zalo, Email & Official Portals */}
          <div className="md:col-span-3 flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-primary/95">
            <span className="font-label text-label-md text-light-on-primary pb-1">
              Liên hệ & tra cứu chính thức
            </span>
            <p className="flex items-center gap-1.5 flex-wrap">
              <span
                className="material-symbols-outlined text-[18px] shrink-0"
                aria-hidden="true"
              >
                call
              </span>
              <a
                href={HOTLINE_TEL}
                onClick={() => pushGtmEvent('phone_click', { channel: 'hotline' })}
                data-track="phone_click"
                className="underline underline-offset-4 tabular-nums"
              >
                {HOTLINE_DISPLAY}
              </a>
              <span aria-hidden="true">-</span>
              <a
                href={HOTLINE_SECONDARY_TEL}
                onClick={() =>
                  pushGtmEvent('phone_click', { channel: 'hotline_secondary' })
                }
                data-track="phone_click"
                className="underline underline-offset-4 tabular-nums"
              >
                {HOTLINE_SECONDARY_DISPLAY}
              </a>
            </p>
            <p className="flex items-center gap-1.5">
              <span
                className="material-symbols-outlined text-[18px] shrink-0"
                aria-hidden="true"
              >
                mail
              </span>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="underline underline-offset-4"
              >
                {CONTACT_EMAIL}
              </a>
            </p>
            <p className="pt-1 flex flex-wrap gap-x-3 gap-y-1">
              <a
                href={ZALO_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => pushGtmEvent('zalo_click', { channel: 'footer_zalo' })}
                data-track="zalo_click"
                className="underline underline-offset-4"
              >
                Zalo tư vấn
              </a>
              <a
                href={KOREA_VISA_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                visa.go.kr
              </a>
              <a
                href={KVAC_HCM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                visaforkorea-hc.com
              </a>
            </p>
          </div>
        </div>

        <div className="pt-gutter-md border-t border-white/20">
          <p className="font-body text-body-sm text-light-on-primary/95 text-pretty">
            {PUBLIC_LEGAL_DISCLOSURE}
          </p>
        </div>
      </div>
    </footer>
  );
}
