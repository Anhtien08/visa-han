export type VisaNeed =
  | 'Du lịch tự túc'
  | 'Công tác'
  | 'Thăm thân'
  | 'Visa 5 năm / 10 năm';

export type VisaTabKey = 'du-lich' | 'cong-tac' | 'tham-than';

export interface AdvisoryDemandCard {
  id: string;
  title: string;
  needValue: VisaNeed;
  scopeTag: string;
  note: string;
}

export interface TimelineInfoItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface ChecklistCategory {
  heading: string;
  subgroups?: Array<{
    role: string;
    bullets: string[];
  }>;
  bullets?: string[];
}

export interface ChecklistTabContent {
  key: VisaTabKey;
  label: string;
  needValue: VisaNeed;
  categories: ChecklistCategory[];
  referenceNote: string;
}

export interface ReviewCase {
  id: string;
  title: string;
  icon: string;
  description: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface WhyChooseItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface OfficeLocation {
  id: string;
  label: string;
  cityTag: string;
  address: string;
  note: string;
}

export type VisaGrantCategory = 'all' | 'multi-10' | 'multi-3-5' | 'single-3m';

export interface VisaGrantResult {
  id: string;
  src: string;
  title: string;
  category: Exclude<VisaGrantCategory, 'all'>;
  meta: string;
  alt: string;
}

export const HOTLINE_DISPLAY = '0911 909 686';
export const HOTLINE_TEL = 'tel:+84911909686';
export const HOTLINE_SECONDARY_DISPLAY = '0967 686 101';
export const HOTLINE_SECONDARY_TEL = 'tel:+84967686101';
export const ZALO_URL = 'https://zalo.me/0911909686';
export const CONTACT_EMAIL = 'info@visa5s.com.vn';

export const KOREA_VISA_PORTAL_URL = 'https://www.visa.go.kr/';
export const KVAC_HCM_URL = 'https://www.visaforkorea-hc.com/';
export const KVAC_ORIGINAL_NOTICE_URL =
  'https://www.visaforkorea-hc.com/customercenter/notice/view/976';

export const TAX_REGISTRATION_NOTE =
  'Mã số thuế: 0313867506 do Sở Kế hoạch và Đầu tư Thành phố Hồ Chí Minh cấp lần đầu vào ngày 17/06/2016';

export const PUBLIC_LEGAL_DISCLOSURE =
  'Visa5S là doanh nghiệp tư nhân cung cấp dịch vụ tư vấn hồ sơ và không phải cơ quan nhà nước. Quyết định cấp visa thuộc cơ quan có thẩm quyền.';

export const COMPANY_KVAC_LISTING_NOTE =
  'ASIA BLUE SKY INVESTMENT CONSULTANCY COMPANY LIMITED (MST 0313867506) có tên tại mục số 5 trong danh sách công ty du lịch đính kèm thông báo của KVAC TP.HCM.';

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    id: 'hq-hcm',
    label: 'Trụ sở chính',
    cityTag: 'TP. Hồ Chí Minh',
    address: '370 Đường 3/2, P. Hòa Hưng, TP.HCM',
    note: 'Tư vấn trực tiếp 1-1, cung cấp checklist tham khảo và rà soát hồ sơ bạn chuẩn bị trước khi tự nộp.',
  },
  {
    id: 'vp-dong-hoa',
    label: 'Văn phòng TP.HCM',
    cityTag: 'TP. Hồ Chí Minh',
    address: '16 Trần Đại Nghĩa, P. Đông Hòa, TPHCM',
    note: 'Tư vấn nhu cầu theo từng diện visa, kiểm tra tính đầy đủ của giấy tờ và hướng dẫn tự nộp qua kênh chính thức.',
  },
  {
    id: 'vp-hanoi',
    label: 'VP Hà Nội',
    cityTag: 'Hà Nội',
    address: '59 Vương Thừa Vũ, Q. Thanh Xuân, Hà Nội',
    note: 'Tư vấn trực tiếp và góp ý sắp xếp hồ sơ cho khách hàng khu vực miền Bắc trước khi tự nộp.',
  },
];

export const KVAC_NOTICE = {
  summary: COMPANY_KVAC_LISTING_NOTE,
  linkLabel: 'Xem thông báo gốc của KVAC TP.HCM',
  linkUrl: KVAC_ORIGINAL_NOTICE_URL,
  legalMeta: PUBLIC_LEGAL_DISCLOSURE,
};

export const HERO_IMAGE = {
  src: '/assets/aistudio/image_9514ad18.png',
  alt: 'Đội ngũ chuyên viên tư vấn hồ sơ visa tại văn phòng Visa5S 370 Đường 3/2',
  captionTitle: 'Đội ngũ chuyên viên tư vấn hồ sơ Visa5S',
  captionAddress: 'Văn phòng tư vấn: 370 Đường 3/2, P. Hòa Hưng, TP.HCM',
};

export const NAV_ITEMS = [
  { href: '#gia', label: 'Phí tư vấn' },
  { href: '#thoi-gian', label: 'Thời gian' },
  { href: '#ket-qua-visa', label: 'Kết quả' },
  { href: '#ho-so', label: 'Hồ sơ' },
  { href: '#quy-trinh', label: 'Quy trình' },
  { href: '#van-phong', label: 'Văn phòng' },
];

export const HERO_TRUST_POINTS = [
  'Cung cấp checklist giấy tờ tham khảo sát theo diện chuyến đi',
  'Rà soát tính đầy đủ của hồ sơ và chỉ rõ mục cần bổ sung trước khi tự nộp',
  'Báo phí tư vấn Visa5S tách riêng, hướng dẫn tra cứu lệ phí chính thức',
];

export const ADVISORY_DEMAND_CARDS: AdvisoryDemandCard[] = [
  {
    id: 'demand-tourism',
    title: 'Du lịch',
    needValue: 'Du lịch tự túc',
    scopeTag: 'Diện visa một lần',
    note: 'Tư vấn checklist giấy tờ nhân thân, công việc, tài chính và rà soát hồ sơ trước khi tự nộp.',
  },
  {
    id: 'demand-multiple',
    title: 'Visa nhiều lần 5 năm hoặc 10 năm',
    needValue: 'Visa 5 năm / 10 năm',
    scopeTag: 'Diện visa nhiều lần',
    note: 'Hướng dẫn tra cứu điều kiện theo thông báo chính thức của nơi tiếp nhận và rà soát giấy tờ tương ứng.',
  },
  {
    id: 'demand-business',
    title: 'Công tác',
    needValue: 'Công tác',
    scopeTag: 'Thương mại / công vụ ngắn hạn',
    note: 'Rà soát checklist giấy tờ phía Việt Nam, thư mời và hồ sơ chứng minh mục đích công tác.',
  },
  {
    id: 'demand-family',
    title: 'Thăm thân',
    needValue: 'Thăm thân',
    scopeTag: 'Thăm người thân tại Hàn Quốc',
    note: 'Hướng dẫn chuẩn bị giấy tờ chứng minh quan hệ nhân thân và đối chiếu hồ sơ từ người mời.',
  },
];

export const TIMELINE_INFO_ITEMS: TimelineInfoItem[] = [
  {
    id: 'tl-processing',
    icon: 'schedule',
    title: 'Thời gian xét duyệt phụ thuộc cơ quan có thẩm quyền',
    description:
      'Số ngày xử lý thay đổi tùy diện thị thực, khối lượng hồ sơ từng thời điểm và thông báo cập nhật tại nơi tiếp nhận.',
  },
  {
    id: 'tl-appearance',
    icon: 'person_pin_circle',
    title: 'Yêu cầu có mặt tùy diện hồ sơ và nơi tiếp nhận',
    description:
      'Việc có mặt trực tiếp để nộp hồ sơ, đối chiếu bản gốc hoặc bổ sung thông tin tuân theo quy định tại thời điểm nộp.',
  },
  {
    id: 'tl-lookup',
    icon: 'manage_search',
    title: 'Tra cứu và tự theo dõi qua kênh chính thức',
    description:
      'Khách hàng tự nộp hồ sơ và kiểm tra thông báo tiếp nhận, lệ phí chính thức cũng như kết quả trên cổng thông tin chính thức.',
  },
];

export const VISA5S_HANDLES = [
  'Trao đổi nhu cầu và gửi checklist giấy tờ tham khảo theo từng diện',
  'Rà soát hồ sơ bạn đã chuẩn bị, chỉ ra giấy tờ còn thiếu hoặc chưa khớp thông tin',
  'Góp ý cách trình bày giấy tờ công việc, tài chính và thông tin giải trình',
  'Hướng dẫn bạn tra cứu yêu cầu chính thức và tự nộp qua kênh tiếp nhận phù hợp',
];

export const CLIENT_PREPARES = [
  'Cung cấp thông tin nhu cầu chuyến đi, nghề nghiệp và tình trạng hồ sơ hiện có',
  'Chuẩn bị đầy đủ giấy tờ cá nhân, công việc, tài chính và tự đảm bảo tính xác thực',
  'Đối chiếu checklist tham khảo với thông báo chính thức của nơi tiếp nhận tại thời điểm nộp',
  'Tự nộp hồ sơ, tự thanh toán lệ phí chính thức và theo dõi kết quả từ cơ quan có thẩm quyền',
];

export const CHECKLIST_TABS: ChecklistTabContent[] = [
  {
    key: 'du-lich',
    label: 'Du lịch',
    needValue: 'Du lịch tự túc',
    categories: [
      {
        heading: 'Nhóm giấy tờ nhân thân (tham khảo)',
        bullets: [
          'Hộ chiếu còn thời hạn sử dụng theo quy định và hộ chiếu cũ (nếu có).',
          'Ảnh thẻ theo kích thước quy định của nơi tiếp nhận.',
          'Giấy tờ tùy thân (CCCD) và giấy tờ chứng minh cư trú theo hướng dẫn từng khu vực.',
          'Giấy tờ chứng minh quan hệ gia đình (đăng ký kết hôn, giấy khai sinh) nếu đi cùng người thân.',
        ],
      },
      {
        heading: 'Nhóm giấy tờ công việc (tham khảo)',
        subgroups: [
          {
            role: 'Người lao động',
            bullets: [
              'Hợp đồng lao động / quyết định bổ nhiệm hoặc giấy xác nhận công tác; bảng lương hoặc sao kê nhận lương theo quy định nơi tiếp nhận.',
            ],
          },
          {
            role: 'Chủ doanh nghiệp / Hộ kinh doanh',
            bullets: [
              'Giấy chứng nhận đăng ký doanh nghiệp / hộ kinh doanh và chứng từ nghĩa vụ thuế theo quy định hiện hành.',
            ],
          },
          {
            role: 'Học sinh / Sinh viên hoặc người đã nghỉ hưu',
            bullets: [
              'Thẻ học sinh, sinh viên / giấy xác nhận đang theo học, hoặc quyết định nghỉ hưu / sổ hưu trí.',
            ],
          },
        ],
      },
      {
        heading: 'Nhóm giấy tờ tài chính & chuyến đi (tham khảo)',
        bullets: [
          'Sao kê tài khoản ngân hàng, xác nhận số dư hoặc giấy tờ tài sản (nếu có theo yêu cầu diện hồ sơ).',
          'Thông tin lịch trình dự kiến và nơi lưu trú dự kiến phục vụ việc khai đơn.',
        ],
      },
    ],
    referenceNote:
      'Đây là checklist tham khảo cho diện du lịch. Danh mục giấy tờ thực tế và điều kiện đối với từng khu vực tiếp nhận (Hà Nội, Đà Nẵng, TP.HCM) có thể thay đổi; bạn cần đối chiếu trực tiếp với hướng dẫn chính thức trên visa.go.kr và visaforkorea-hc.com trước khi nộp.',
  },
  {
    key: 'cong-tac',
    label: 'Công tác',
    needValue: 'Công tác',
    categories: [
      {
        heading: 'Nhóm giấy tờ nhân thân (tham khảo)',
        bullets: [
          'Hộ chiếu còn hạn theo quy định và hộ chiếu cũ (nếu có).',
          'Ảnh thẻ và giấy tờ tùy thân / xác nhận cư trú theo quy định của nơi tiếp nhận.',
        ],
      },
      {
        heading: 'Nhóm giấy tờ phía đơn vị cử đi (tham khảo)',
        bullets: [
          'Hợp đồng lao động / quyết định bổ nhiệm và quyết định cử đi công tác.',
          'Giấy phép đăng ký kinh doanh, chứng từ thuế và tài liệu chứng minh quan hệ hợp tác thương mại.',
        ],
      },
      {
        heading: 'Nhóm giấy tờ từ đối tác mời tại Hàn Quốc (tham khảo)',
        bullets: [
          'Thư mời, thư bảo lãnh và giấy tờ xác nhận tư cách pháp nhân của doanh nghiệp mời tại Hàn Quốc.',
          'Lịch trình làm việc dự kiến giữa hai bên.',
        ],
      },
    ],
    referenceNote:
      'Đây là checklist tham khảo cho diện công tác. Yêu cầu chi tiết về mẫu thư mời, xác nhận con dấu và giấy tờ chứng minh tài chính có thể khác nhau tùy nơi tiếp nhận; vui lòng đối chiếu với thông báo chính thức trước khi nộp.',
  },
  {
    key: 'tham-than',
    label: 'Thăm thân',
    needValue: 'Thăm thân',
    categories: [
      {
        heading: 'Nhóm giấy tờ nhân thân & chứng minh quan hệ (tham khảo)',
        bullets: [
          'Hộ chiếu còn hạn theo quy định, ảnh thẻ và giấy tờ tùy thân (CCCD).',
          'Giấy tờ chứng minh quan hệ nhân thân với người mời (giấy khai sinh, đăng ký kết hôn hoặc giấy tờ tương đương).',
        ],
      },
      {
        heading: 'Nhóm giấy tờ công việc & tài chính (tham khảo)',
        bullets: [
          'Giấy tờ chứng minh nghề nghiệp hoặc tình trạng hiện tại (lao động, kinh doanh, sinh viên hoặc nghỉ hưu).',
          'Giấy tờ chứng minh khả năng tài chính theo hướng dẫn áp dụng cho người xin thị thực hoặc người bảo lãnh.',
        ],
      },
      {
        heading: 'Nhóm giấy tờ từ người mời tại Hàn Quốc (tham khảo)',
        bullets: [
          'Thư mời, giấy bảo lãnh và bản sao giấy tờ tùy thân / thẻ cư trú hợp pháp của người mời.',
          'Giấy tờ xác nhận tình trạng cư trú, công việc hoặc học tập và chỗ ở tại Hàn Quốc của người mời.',
        ],
      },
    ],
    referenceNote:
      'Đây là checklist tham khảo cho diện thăm thân. Các yêu cầu cụ thể về hợp pháp hóa lãnh sự, dịch thuật hoặc giấy tờ chứng minh quan hệ cần được đối chiếu với hướng dẫn chính thức của cơ quan tiếp nhận.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: 'Trao đổi nhu cầu',
    description:
      'Bạn liên hệ qua biểu mẫu, hotline hoặc Zalo để chia sẻ diện visa dự kiến (du lịch, công tác, thăm thân hoặc nhiều lần), khu vực cư trú và thời gian dự kiến đi.',
  },
  {
    step: 2,
    title: 'Nhận checklist',
    description:
      'Chuyên viên cung cấp checklist giấy tờ tham khảo phù hợp với diện nhu cầu, báo phí tư vấn riêng và hướng dẫn nơi tra cứu quy định chính thức.',
  },
  {
    step: 3,
    title: 'Rà soát giấy tờ',
    description:
      'Sau khi bạn chuẩn bị giấy tờ, chuyên viên rà soát tính đầy đủ, sự thống nhất thông tin và góp ý những mục cần bổ sung hoặc giải trình rõ hơn.',
  },
  {
    step: 4,
    title: 'Nhận hướng dẫn tự nộp qua kênh chính thức',
    description:
      'Bạn nhận hướng dẫn kiểm tra hoàn thiện bộ hồ sơ, cách đặt lịch (nếu áp dụng) và tự nộp trực tiếp qua kênh tiếp nhận chính thức.',
  },
];

export const REVIEW_CASES: ReviewCase[] = [
  {
    id: 'freelance',
    title: 'Làm tự do, thu nhập không đều',
    icon: 'work_history',
    description:
      'Góp ý cách hệ thống sao kê, hợp đồng công việc hoặc chứng từ thu nhập hiện có để hồ sơ thể hiện rõ nguồn thu và tính liên tục.',
  },
  {
    id: 'retired',
    title: 'Đã nghỉ hưu',
    icon: 'elderly',
    description:
      'Hướng dẫn đối chiếu checklist cho người nghỉ hưu và cách sắp xếp giấy tờ hưu trí, tài chính tích lũy mạch lạc trước khi tự nộp.',
  },
  {
    id: 'blank-passport',
    title: 'Hộ chiếu chưa đi nước nào',
    icon: 'menu_book',
    description:
      'Tư vấn cách sắp xếp giấy tờ chứng minh công việc, ràng buộc tại Việt Nam và lịch trình dự kiến hợp lý theo tình huống cá nhân.',
  },
  {
    id: 'refused-before',
    title: 'Từng bị từ chối visa trước đây',
    icon: 'rule',
    description:
      'Hỗ trợ rà lại thông tin bộ hồ sơ cũ, chỉ ra các điểm chưa rõ về tài chính hoặc công việc để bạn cân nhắc chuẩn bị lại trước khi tự nộp.',
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: 'why-type',
    icon: 'fact_check',
    title: 'Cung cấp checklist sát từng diện nhu cầu',
    description:
      'Hướng dẫn chuẩn bị nhóm giấy tờ tham khảo cho diện du lịch một lần, nhiều lần 5 năm/10 năm, công tác hoặc thăm thân.',
  },
  {
    id: 'why-finance',
    icon: 'account_balance_wallet',
    title: 'Góp ý sắp xếp giấy tờ công việc & tài chính',
    description:
      'Rà soát theo tình huống thực tế của nhân viên, chủ doanh nghiệp, người làm tự do hoặc người đã nghỉ hưu.',
  },
  {
    id: 'why-letter',
    icon: 'description',
    title: 'Góp ý bản khai và thư giải trình trung thực',
    description:
      'Chỉ ra các điểm cần giải thích rõ dựa trên đúng thông tin và tài liệu có thật mà bạn cung cấp.',
  },
  {
    id: 'why-follow',
    icon: 'support_agent',
    title: 'Minh bạch phạm vi tư vấn và chi phí riêng',
    description:
      'Tách riêng phí tư vấn của Visa5S với lệ phí chính thức của cơ quan có thẩm quyền để bạn chủ động đối chiếu.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-fee',
    question: 'Phí tư vấn và rà soát hồ sơ gồm những gì?',
    answer:
      'Phí tư vấn của Visa5S bao gồm: trao đổi nhu cầu theo từng diện, cung cấp checklist giấy tờ tham khảo, rà soát tính đầy đủ của bộ hồ sơ bạn chuẩn bị, góp ý chỉnh sửa thông tin và hướng dẫn tự nộp qua kênh chính thức. Khoản phí này tách riêng và không bao gồm lệ phí thị thực hay phí trung tâm tiếp nhận.',
  },
  {
    id: 'faq-first-contact',
    question: 'Cần cung cấp thông tin gì khi liên hệ tư vấn?',
    answer:
      'Ở bước liên hệ ban đầu, bạn chỉ cần cung cấp họ tên, số điện thoại, nhu cầu diện visa (du lịch, công tác, thăm thân hoặc nhiều lần) và khu vực dự kiến nộp hoặc tỉnh/thành cư trú. Bạn chưa cần gửi ảnh hộ chiếu, CCCD hay sao kê tài chính.',
  },
  {
    id: 'faq-lookup-fee',
    question: 'Tra cứu lệ phí chính thức và quy định nộp hồ sơ ở đâu?',
    answer:
      'Bạn có thể tra cứu biểu lệ phí thị thực và thông báo quy định chính thức tại Cổng thông tin thị thực Hàn Quốc (https://www.visa.go.kr/) và trang Trung tâm Đăng ký Visa Hàn Quốc tại TP.HCM (https://www.visaforkorea-hc.com/). Lệ phí chính thức được khách hàng tự thanh toán trực tiếp khi nộp hồ sơ.',
  },
  {
    id: 'faq-decision',
    question: 'Ai quyết định kết quả cấp visa và thời gian xét duyệt?',
    answer:
      'Quyết định cấp hoặc từ chối visa, thời hạn visa cũng như thời gian xét duyệt và yêu cầu có mặt hoàn toàn thuộc về cơ quan có thẩm quyền của Hàn Quốc. Mỗi hồ sơ được xem xét độc lập theo quy định hiện hành.',
  },
  {
    id: 'faq-office',
    question: 'Có cần đến văn phòng Visa5S trực tiếp không?',
    answer:
      'Không bắt buộc. Bạn có thể trao đổi nhu cầu, nhận checklist tham khảo và nhận góp ý rà soát hồ sơ từ xa qua hotline, Zalo hoặc đặt lịch gặp trực tiếp chuyên viên tại văn phòng TP.HCM và Hà Nội.',
  },
];

export const VISA_GRANT_RESULTS: VisaGrantResult[] = [
  {
    id: 'result-10y-1',
    src: '/assets/aistudio/visa_han_10nam_1_e7a15240.jpg',
    title: 'Visa Hàn Quốc 10 năm (C-3-9 Multiple)',
    category: 'multi-10',
    meta: 'Nhiều lần · ĐSQ Hà Nội · 29/10/2026',
    alt: 'Thông báo cấp visa Hàn Quốc 10 năm C-3-9 Multiple tại Đại sứ quán Hàn Quốc - khách hàng Visa5S',
  },
  {
    id: 'result-5y-1',
    src: '/assets/aistudio/h_n_3_f7be2ab8.jpg',
    title: 'Visa Hàn Quốc 5 năm (C-3-91 Multiple)',
    category: 'multi-3-5',
    meta: 'Nhiều lần · LSQ TP.HCM · 25/11/2026',
    alt: 'Thông báo cấp visa Hàn Quốc 5 năm C-3-91 Multiple tại Tổng Lãnh sự quán TP.HCM - khách hàng Visa5S',
  },
  {
    id: 'result-3m-1',
    src: '/assets/aistudio/han1_b194ee19.jpg',
    title: 'Visa Hàn Quốc 3 tháng (C-3-9 Single)',
    category: 'single-3m',
    meta: '1 lần · LSQ TP.HCM · 30/11/2026',
    alt: 'Thông báo cấp visa Hàn Quốc 3 tháng C-3-9 Single tại Tổng Lãnh sự quán TP.HCM - khách hàng Visa5S',
  },
  {
    id: 'result-5y-2',
    src: '/assets/aistudio/han5nam_5_e9aa5a30.jpg',
    title: 'Visa Hàn Quốc 5 năm (C-3-9 Multiple)',
    category: 'multi-3-5',
    meta: 'Nhiều lần · LSQ TP.HCM · 06/11/2026',
    alt: 'Thông báo cấp visa Hàn Quốc 5 năm C-3-9 Multiple cấp ngày 06/11/2026 - khách hàng Visa5S',
  },
  {
    id: 'result-10y-2',
    src: '/assets/aistudio/visahan_10_n_m_2_5af20ce8.jpg',
    title: 'Visa Hàn Quốc 10 năm (C-3-9 Multiple)',
    category: 'multi-10',
    meta: 'Nhiều lần · ĐSQ Hà Nội · 29/10/2026',
    alt: 'Thông báo cấp visa Hàn Quốc 10 năm C-3-9 Multiple tại Đại sứ quán Hàn Quốc cấp ngày 29/10/2026 - khách hàng Visa5S',
  },
  {
    id: 'result-5y-3',
    src: '/assets/aistudio/han5nam_3_90fc30fb.jpg',
    title: 'Visa Hàn Quốc 5 năm (C-3-9 Multiple)',
    category: 'multi-3-5',
    meta: 'Nhiều lần · LSQ TP.HCM · 11/11/2026',
    alt: 'Thông báo cấp visa Hàn Quốc 5 năm C-3-9 Multiple cấp ngày 11/11/2026 - khách hàng Visa5S',
  },
  {
    id: 'result-3y-1',
    src: '/assets/aistudio/h_n_2_c125771d.jpg',
    title: 'Visa Hàn Quốc 3 năm (C-3-9 Multiple)',
    category: 'multi-3-5',
    meta: 'Nhiều lần · ĐSQ Hà Nội · 30/11/2026',
    alt: 'Thông báo cấp visa Hàn Quốc 3 năm C-3-9 Multiple tại Đại sứ quán Hàn Quốc - khách hàng Visa5S',
  },
  {
    id: 'result-3m-2',
    src: '/assets/aistudio/han_3thang_0a67308f.jpg',
    title: 'Visa Hàn Quốc 3 tháng (C-3-9 Single)',
    category: 'single-3m',
    meta: '1 lần · LSQ TP.HCM · 02/12/2026',
    alt: 'Thông báo cấp visa Hàn Quốc 3 tháng C-3-9 Single cấp ngày 02/12/2026 - khách hàng Visa5S',
  },
  {
    id: 'result-5y-4',
    src: '/assets/aistudio/han5nam_4_26a4d8f9.jpg',
    title: 'Visa Hàn Quốc 5 năm (C-3-9 Multiple)',
    category: 'multi-3-5',
    meta: 'Nhiều lần · LSQ TP.HCM · 10/11/2026',
    alt: 'Thông báo cấp visa Hàn Quốc 5 năm C-3-9 Multiple cấp ngày 10/11/2026 - khách hàng Visa5S',
  },
  {
    id: 'result-5y-5',
    src: '/assets/aistudio/h_n5nam1_f58fd6bb.jpg',
    title: 'Visa Hàn Quốc 5 năm (C-3-9 Multiple)',
    category: 'multi-3-5',
    meta: 'Nhiều lần · LSQ TP.HCM · 18/11/2026',
    alt: 'Thông báo cấp visa Hàn Quốc 5 năm C-3-9 Multiple cấp ngày 18/11/2026 - khách hàng Visa5S',
  },
  {
    id: 'result-3m-3',
    src: '/assets/aistudio/visahan3_thang1_4b132f61.jpg',
    title: 'Visa Hàn Quốc 3 tháng (C-3-9 Single)',
    category: 'single-3m',
    meta: '1 lần · LSQ TP.HCM · 29/10/2026',
    alt: 'Thông báo cấp visa Hàn Quốc 3 tháng C-3-9 Single cấp ngày 29/10/2026 - khách hàng Visa5S',
  },
  {
    id: 'result-5y-6',
    src: '/assets/aistudio/han5nam2_14d848ed.jpg',
    title: 'Visa Hàn Quốc 5 năm (C-3-9 Multiple)',
    category: 'multi-3-5',
    meta: 'Nhiều lần · LSQ TP.HCM · 12/11/2026',
    alt: 'Thông báo cấp visa Hàn Quốc 5 năm C-3-9 Multiple cấp ngày 12/11/2026 - khách hàng Visa5S',
  },
  {
    id: 'result-3m-4',
    src: '/assets/aistudio/h_n_3_thang_c504668f.jpg',
    title: 'Visa Hàn Quốc 3 tháng (C-3-9 Single)',
    category: 'single-3m',
    meta: '1 lần · LSQ TP.HCM · 02/12/2026',
    alt: 'Thông báo cấp visa Hàn Quốc 3 tháng C-3-9 Single cấp ngày 02/12/2026 - khách hàng Visa5S',
  },
];

export function pushGtmEvent(
  eventName: string,
  payload?: Record<string, unknown>,
): void {
  if (typeof window === 'undefined') return;
  const win = window as unknown as {
    dataLayer?: Array<Record<string, unknown>>;
  };
  win.dataLayer = win.dataLayer || [];
  win.dataLayer.push({ event: eventName, ...(payload || {}) });
}
