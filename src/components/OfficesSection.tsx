import {
  COMPANY_KVAC_LISTING_NOTE,
  CONTACT_EMAIL,
  HOTLINE_DISPLAY,
  HOTLINE_SECONDARY_DISPLAY,
  HOTLINE_SECONDARY_TEL,
  HOTLINE_TEL,
  KVAC_ORIGINAL_NOTICE_URL,
  OFFICE_LOCATIONS,
  PUBLIC_LEGAL_DISCLOSURE,
  pushGtmEvent,
  TAX_REGISTRATION_NOTE,
  ZALO_URL,
} from '../data/visaData';

export function OfficesSection() {
  return (
    <section
      id="van-phong"
      className="px-page-margin md:px-0 py-section bg-light-surface border-t border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto md:px-gutter-lg flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <p className="font-mono text-mono-sm text-light-primary">
              10 · Hệ thống văn phòng & thông tin doanh nghiệp
            </p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Trao đổi với chuyên viên Visa5S tại TP.HCM và Hà Nội
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Bạn có thể trao đổi từ xa hoặc đặt lịch đến văn phòng để chuyên viên cung cấp checklist tham khảo, rà soát giấy tờ bạn chuẩn bị và hướng dẫn quy trình tự nộp qua kênh chính thức.
            </p>
          </div>

          <a
            href="#tu-van"
            className="w-fit inline-flex items-center justify-center px-gutter-lg py-2.5 min-h-[44px] rounded-full bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container font-label text-label-md transition-colors whitespace-nowrap"
          >
            Đặt lịch tư vấn tại văn phòng
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
          {OFFICE_LOCATIONS.map((office) => (
            <article
              key={office.id}
              className="h-full p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-secondary">
                  {office.cityTag}
                </span>
                <h3 className="font-headline text-title-lg text-light-primary">
                  {office.label}
                </h3>
                <p className="font-body text-body-md text-light-on-surface font-medium flex items-start gap-1.5 pt-1">
                  <span
                    className="material-symbols-outlined text-light-primary text-title-md shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                  <span>{office.address}</span>
                </p>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {office.note}
              </p>
            </article>
          ))}
        </div>

        <div className="p-gutter-lg rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-sm">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-body text-body-md text-light-on-surface">
            <span className="inline-flex items-center gap-1.5">
              <span
                className="material-symbols-outlined text-light-primary text-title-md"
                aria-hidden="true"
              >
                call
              </span>
              <strong className="font-semibold">Hotline:</strong>{' '}
              <a
                href={HOTLINE_TEL}
                onClick={() => pushGtmEvent('phone_click', { channel: 'hotline' })}
                data-track="phone_click"
                className="text-light-primary font-semibold underline underline-offset-4 tabular-nums"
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
                className="text-light-primary font-semibold underline underline-offset-4 tabular-nums"
              >
                {HOTLINE_SECONDARY_DISPLAY}
              </a>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="material-symbols-outlined text-light-primary text-title-md"
                aria-hidden="true"
              >
                mail
              </span>
              <strong className="font-semibold">Email:</strong>{' '}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-light-primary underline underline-offset-4"
              >
                {CONTACT_EMAIL}
              </a>
            </span>
            <a
              href={ZALO_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => pushGtmEvent('zalo_click', { channel: 'office_zalo' })}
              data-track="zalo_click"
              className="text-light-primary font-semibold underline underline-offset-4"
            >
              Zalo tư vấn
            </a>
          </div>

          <p className="font-body text-body-sm text-light-on-surface text-pretty">
            {COMPANY_KVAC_LISTING_NOTE}{' '}
            <a
              href={KVAC_ORIGINAL_NOTICE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-light-primary underline underline-offset-4 inline-flex items-center gap-1"
            >
              <span>Xem thông báo gốc (KVAC TP.HCM)</span>
              <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                open_in_new
              </span>
            </a>
          </p>

          <p className="font-body text-body-sm text-light-on-surface-variant">
            {TAX_REGISTRATION_NOTE}
          </p>

          <p className="font-body text-body-sm text-light-on-surface-variant">
            {PUBLIC_LEGAL_DISCLOSURE}
          </p>
        </div>
      </div>
    </section>
  );
}
