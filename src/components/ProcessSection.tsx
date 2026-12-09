import { PROCESS_STEPS, PUBLIC_LEGAL_DISCLOSURE } from '../data/visaData';

export function ProcessSection() {
  return (
    <section
      id="quy-trinh"
      className="px-page-margin md:px-0 py-section bg-light-surface-container-low border-y border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto md:px-gutter-lg flex flex-col gap-gutter-lg md:gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-3xl">
          <p className="font-mono text-mono-sm text-light-primary">
            05 · Quy trình 4 bước
          </p>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Quy trình tư vấn hồ sơ tại Visa5S: 4 bước
          </h2>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-sm md:gap-gutter-lg items-stretch">
          {PROCESS_STEPS.map((item) => (
            <li
              key={item.step}
              className="h-full flex md:flex-col items-start gap-gutter-md md:gap-gutter-sm p-gutter-md md:p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant"
            >
              <span className="inline-flex items-center justify-center w-8 h-8 md:w-9 md:h-9 rounded-full bg-light-primary text-light-on-primary font-label text-label-md shrink-0 tabular-nums">
                {item.step}
              </span>
              <div className="flex flex-col gap-gutter-xs md:gap-gutter-sm">
                <span className="font-title text-title-md text-light-on-surface">
                  {item.title}
                </span>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant p-gutter-md rounded-lg bg-light-surface-container border border-light-outline-variant text-pretty">
          {PUBLIC_LEGAL_DISCLOSURE} Khách hàng trực tiếp nộp hồ sơ và theo dõi kết quả qua kênh tiếp nhận chính thức.
        </p>
      </div>
    </section>
  );
}
