import { useState } from 'react';
import {
  CHECKLIST_TABS,
  CLIENT_PREPARES,
  KOREA_VISA_PORTAL_URL,
  KVAC_HCM_URL,
  VISA5S_HANDLES,
  VisaNeed,
  VisaTabKey,
} from '../data/visaData';

interface ChecklistSectionProps {
  onSelectNeed: (need: VisaNeed) => void;
}

export function ChecklistSection({ onSelectNeed }: ChecklistSectionProps) {
  const [activeTab, setActiveTab] = useState<VisaTabKey>('du-lich');

  const currentTab =
    CHECKLIST_TABS.find((t) => t.key === activeTab) ?? CHECKLIST_TABS[0];

  return (
    <section id="ho-so" className="px-page-margin md:px-0 py-section bg-light-surface">
      <div className="max-w-6xl mx-auto md:px-gutter-lg flex flex-col gap-gutter-xl">
        {/* Part A: Scope of Advisory & Self-Preparation */}
        <div className="flex flex-col gap-gutter-sm max-w-3xl">
          <p className="font-mono text-mono-sm text-light-primary">
            04 · Phạm vi tư vấn & checklist tham khảo
          </p>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Phạm vi tư vấn của Visa5S và checklist giấy tờ tham khảo
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
            Visa5S cung cấp checklist tham khảo, rà soát hồ sơ bạn chuẩn bị và góp ý chỉnh sửa trước khi bạn tự nộp qua kênh chính thức. Danh mục dưới đây mang tính tham khảo, bạn cần đối chiếu với hướng dẫn chính thức của nơi tiếp nhận.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg items-stretch">
          <article className="h-full p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-md">
            <header className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-light-primary text-title-lg"
                aria-hidden="true"
              >
                task_alt
              </span>
              <h3 className="font-headline text-title-lg text-light-primary">
                Visa5S tư vấn & rà soát
              </h3>
            </header>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant list-disc pl-5">
              {VISA5S_HANDLES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="h-full p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-md">
            <header className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-light-secondary text-title-lg"
                aria-hidden="true"
              >
                folder_open
              </span>
              <h3 className="font-headline text-title-lg text-light-on-surface">
                Khách hàng chuẩn bị & tự nộp
              </h3>
            </header>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-md text-light-on-surface-variant list-disc pl-5">
              {CLIENT_PREPARES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>

        {/* Part B: Reference Document Checklist by Visa Type */}
        <div className="p-gutter-lg md:p-gutter-xl rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-lg">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
            <div>
              <h3 className="font-headline text-title-lg md:text-headline-md text-light-on-surface">
                Checklist hồ sơ tham khảo theo diện
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant mt-1">
                Chỉ mang tính tham khảo — vui lòng đối chiếu với hướng dẫn chính thức của nơi tiếp nhận trước khi nộp.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Checklist tham khảo theo loại visa"
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant w-fit"
            >
              {CHECKLIST_TABS.map((tab) => {
                const isActive = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.key)}
                    className={`px-gutter-md py-2 min-h-[40px] rounded-md font-label text-label-md transition-colors duration-state-change cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-light-primary text-light-on-primary'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            {currentTab.categories.map((cat) => (
              <div
                key={cat.heading}
                className="p-gutter-lg rounded-lg bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-sm"
              >
                <h4 className="font-title text-title-md text-light-primary">
                  {cat.heading}
                </h4>

                {cat.bullets && (
                  <ul className="flex flex-col gap-1.5 font-body text-body-sm md:text-body-md text-light-on-surface-variant list-disc pl-5">
                    {cat.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}

                {cat.subgroups && (
                  <div className="flex flex-col gap-gutter-sm">
                    {cat.subgroups.map((sg) => (
                      <div key={sg.role} className="flex flex-col gap-1">
                        <p className="font-label text-label-md text-light-on-surface">
                          {sg.role}:
                        </p>
                        <ul className="flex flex-col gap-1 font-body text-body-sm text-light-on-surface-variant list-disc pl-5">
                          {sg.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="font-body text-body-sm md:text-body-md text-light-on-surface bg-light-surface-container-lowest p-gutter-md rounded-lg border border-light-outline-variant flex flex-col gap-gutter-xs">
            <p className="text-pretty">
              <strong>Lưu ý đối chiếu:</strong> {currentTab.referenceNote}
            </p>
            <div className="flex flex-wrap items-center gap-gutter-md">
              <a
                href={KOREA_VISA_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-label text-label-md text-light-primary underline underline-offset-4 whitespace-nowrap"
              >
                <span>Tra cứu visa.go.kr</span>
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
                <span>Tra cứu visaforkorea-hc.com</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  open_in_new
                </span>
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Cần tư vấn rà soát checklist tham khảo theo tình huống công việc và cư trú của bạn?
            </p>
            <button
              type="button"
              onClick={() => onSelectNeed(currentTab.needValue)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-full bg-light-secondary text-light-on-secondary hover:bg-light-secondary-container transition-colors duration-state-change cursor-pointer whitespace-nowrap"
            >
              <span className="font-label text-label-lg">
                Nhận checklist theo nhu cầu
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
