import {
  KOREA_VISA_PORTAL_URL,
  KVAC_HCM_URL,
  TIMELINE_INFO_ITEMS,
} from '../data/visaData';

export function TimelineSection() {
  return (
    <section
      id="thoi-gian"
      className="px-page-margin md:px-0 py-section bg-light-surface-container-low border-y border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto md:px-gutter-lg flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-3xl">
          <p className="font-mono text-mono-sm text-light-primary">
            02 · Thời gian xét duyệt & yêu cầu có mặt
          </p>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Thời gian xét duyệt và yêu cầu có mặt
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-light-on-surface text-pretty">
            Thời gian xét duyệt và yêu cầu có mặt tùy diện hồ sơ, nơi tiếp nhận và thông báo của cơ quan có thẩm quyền.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
          {TIMELINE_INFO_ITEMS.map((item) => (
            <article
              key={item.id}
              className="h-full flex flex-col gap-gutter-sm p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant"
            >
              <span
                className="material-symbols-outlined text-light-primary text-title-lg"
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <h3 className="font-title text-title-md text-light-on-surface text-balance">
                {item.title}
              </h3>
              <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <div className="p-gutter-md rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
          <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty">
            Tra cứu quy định mới nhất về thời gian xử lý, lịch hẹn và yêu cầu có mặt tại cổng thông tin chính thức:
          </p>
          <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
            <a
              href={KOREA_VISA_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-label text-label-md text-light-primary underline underline-offset-4 whitespace-nowrap"
            >
              <span>visa.go.kr</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                open_in_new
              </span>
            </a>
            <a
              href={KVAC_HCM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-label text-label-md text-light-primary underline underline-offset-4 whitespace-nowrap"
            >
              <span>visaforkorea-hc.com</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                open_in_new
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
