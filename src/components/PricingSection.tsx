import {
  ADVISORY_DEMAND_CARDS,
  KOREA_VISA_PORTAL_URL,
  KVAC_HCM_URL,
  VisaNeed,
} from '../data/visaData';

interface PricingSectionProps {
  onSelectPackage: (options: {
    need: VisaNeed;
    region?: string;
    note?: string;
  }) => void;
}

export function PricingSection({ onSelectPackage }: PricingSectionProps) {
  return (
    <section id="gia" className="px-page-margin md:px-0 py-section bg-light-surface">
      <div className="max-w-6xl mx-auto md:px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-3xl">
          <p className="font-mono text-mono-sm text-light-primary">
            01 · Phí tư vấn và rà soát hồ sơ
          </p>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Phí tư vấn và rà soát hồ sơ
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
            Chọn diện visa bạn dự kiến chuẩn bị để nhận checklist tham khảo và được chuyên viên báo phí tư vấn riêng theo mức độ hỗ trợ thực tế.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
          {ADVISORY_DEMAND_CARDS.map((card) => (
            <article
              key={card.id}
              className="h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant"
            >
              <div className="flex flex-col gap-gutter-xs">
                <p className="font-body text-body-sm text-light-primary font-medium">
                  {card.scopeTag}
                </p>
                <h3 className="font-title text-title-md text-light-on-surface">
                  {card.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant pt-1 text-pretty">
                  {card.note}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectPackage({ need: card.needValue })}
                className="w-full inline-flex items-center justify-center px-gutter-md py-2.5 min-h-[44px] rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-primary hover:bg-light-primary hover:text-light-on-primary font-label text-label-md transition-colors duration-state-change cursor-pointer whitespace-nowrap"
              >
                Nhận báo phí tư vấn
              </button>
            </article>
          ))}
        </div>

        {/* Separate Advisory Fee vs Official Fees Disclosure */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
          <div className="p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-xs">
            <h3 className="font-title text-title-md text-light-primary">
              Phí tư vấn & rà soát hồ sơ của Visa5S (khoản riêng)
            </h3>
            <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty">
              Áp dụng cho dịch vụ tư vấn nhu cầu, cung cấp checklist tham khảo, rà soát giấy tờ và góp ý chỉnh sửa trước khi bạn tự nộp. Mức phí phụ thuộc từng tình huống hồ sơ và được chuyên viên thông báo rõ trước khi bạn quyết định sử dụng dịch vụ.
            </p>
          </div>

          <div className="p-gutter-lg rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs">
            <h3 className="font-title text-title-md text-light-on-surface">
              Lệ phí chính thức của cơ quan có thẩm quyền (không gộp)
            </h3>
            <p className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty">
              Lệ phí xét duyệt thị thực và phí dịch vụ của trung tâm tiếp nhận là khoản thu riêng do khách hàng tự thanh toán khi nộp hồ sơ. Vui lòng tra cứu mức phí hiện hành tại kênh chính thức:
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md pt-1">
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
      </div>
    </section>
  );
}
