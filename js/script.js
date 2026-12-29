/**
 * Sanvithi.com Portfolio - Creative Portfolio Engine
 * Confetti Particles, Live Clocks, Dynamic Cursor, 3D Parallax Tilt & Supabase DB
 */

// Hero Questions & Interactive Perspectives
// Helper: Format tab label with SVG icon
function getPerspectiveIcon(key) {
  if (typeof Icons === 'undefined') return '';
  switch (key) {
    case 'who': return Icons.sparkle(13, 'pill-icon-svg', 2.5);
    case 'care': return Icons.heart(13, 'pill-icon-svg', 2);
    case 'believe': return Icons.star(13, 'pill-icon-svg', 2);
    case 'cook': return Icons.zap(13, 'pill-icon-svg', 2);
    case 'upto': return Icons.coffee(13, 'pill-icon-svg', 2);
    default: return '';
  }
}

const HERO_PERSPECTIVES = [
  { key: "who", label: '<svg class="pill-icon-svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg> WHO I AM', text: "Một \"product builder\" với niềm đam mê lớn dành cho những vấn đề và giải pháp.", theme: "who", color: "var(--neo-green)" },
  { key: "care", label: '<svg class="pill-icon-svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg> WHAT I CARE ABOUT', text: "Tìm kiếm những điểm giao thoa giữa con người, công nghệ và những giá trị thực tiễn.", theme: "care", color: "var(--neo-pink)" },
  { key: "believe", label: '<svg class="pill-icon-svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg> WHAT I BELIEVE IN', text: "Lắng nghe những nỗi đau thực tế trước khi bắt đầu tìm kiếm lời giải.", theme: "believe", color: "var(--neo-yellow)" },
  { key: "cook", label: '<svg class="pill-icon-svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg> WHAT I CAN COOK', text: "Khai thác người dùng, định hình giải pháp, thiết kế sản phẩm, phát triển giao diện và tối ưu hóa trải nghiệm.", theme: "cook", color: "var(--neo-orange)" },
  { key: "upto", label: '<svg class="pill-icon-svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg> WHAT I\'M UP TO', text: "Lang thang giữa thiết kế, công nghệ, khách hàng và những ý tưởng tạo nên giá trị.", theme: "upto", color: "var(--neo-cyan)" }
];

const MINIMAL_CAPABILITIES = [
  { key: "uiux", label: '<svg class="pill-icon-svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg> 01 · UI/UX DESIGN', text: "Thiết kế user flow, wireframe, giao diện web/mobile app và xây dựng design system đảm bảo nhất quán.", theme: "who", color: "var(--tech-blue, #2563EB)" },
  { key: "ba", label: '<svg class="pill-icon-svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg> 02 · BUSINESS ANALYSIS', text: "Tiếp nhận và phân tích yêu cầu từ khách hàng, Sales; làm rõ bài toán nghiệp vụ, xác định phạm vi và đặc tả giải pháp phù hợp với hệ thống.", theme: "care", color: "var(--tech-cyan, #06B6D4)" },
  { key: "product", label: '<svg class="pill-icon-svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg> 03 · PRODUCT THINKING', text: "Phân tích vấn đề người dùng, tư duy giải pháp, cân bằng trải nghiệm với mục tiêu kinh doanh và đánh giá hiệu quả chức năng sau triển khai.", theme: "believe", color: "var(--tech-indigo, #6366F1)" },
  { key: "ai", label: '<svg class="pill-icon-svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg> 04 · AI & VIBE-CODING', text: "Ứng dụng Claude Code / AI tools để xây dựng prototype tương tác và phát triển sản phẩm.", theme: "cook", color: "var(--tech-mint, #10B981)" },
  { key: "visual", label: '<svg class="pill-icon-svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg> 05 · VISUAL & BRAND', text: "Vận dụng tư duy thiết kế thị giác để duy trì tính nhất quán và dựng bản sắc thương hiệu cho sản phẩm số.", theme: "upto", color: "var(--tech-blue, #2563EB)" }
];

const HERO_TAB_DATA = {
  who: HERO_PERSPECTIVES[0].text,
  care: HERO_PERSPECTIVES[1].text,
  believe: HERO_PERSPECTIVES[2].text,
  cook: HERO_PERSPECTIVES[3].text,
  upto: HERO_PERSPECTIVES[4].text
};

// All Real Sanvithi.com Projects + Flagship TaskSync
const PROJECTS_DATA = [
  {
    id: "tasksync",
    title: "TaskSync — All-in-One Work Management & Team Collaboration Platform",
    client: "Vertex Solutions Company",
    role: "Lead Product Designer & UX Architect",
    year: "2025 ∙ Shipped",
    tags: ["Mobile App", "Work Management", "Product Strategy", "Design System", "Shipped"],
    summary: "Nền tảng all-in-one quản lý công việc và cộng tác nhóm, tích hợp messaging, video call, cloud docs, smart calendar cùng các module quản trị vận hành như OKRs, approval workflow và chấm công GPS.",
    image: "assets/tasksync/tasksync-cover.webp",
    metrics: [
      { val: "+40%", label: "Tốc độ xử lý task" },
      { val: "-65%", label: "Thời gian chuyển đổi app" },
      { val: "98%", label: "Check-in GPS đúng giờ" }
    ],
    peekScreens: [
      { label: "Overview", src: "assets/tasksync/tasksync-cover.webp", tag: "FLAGSHIP ECOSYSTEM", desc: "Unified Mobile & Desktop Workspace" },
      { label: "Home", src: "assets/tasksync/tasksync-home.png", tag: "SCREEN 01", desc: "Today Task Queue & Multi-Tenant Switcher" },
      { label: "Tasks", src: "assets/tasksync/tasksync-tasks.png", tag: "SCREEN 02", desc: "Sprint & Priority Kanban Flow" },
      { label: "GPS Check-in", src: "assets/tasksync/tasksync-attendance.png", tag: "SCREEN 03", desc: "Geofenced 1-Touch GPS Attendance" },
      { label: "Team Chat", src: "assets/tasksync/tasksync-chat.png", tag: "SCREEN 04", desc: "Contextual Threads & Fast Approvals" }
    ],
    overview: "TaskSync là giải pháp quản lý công việc all-in-one trên mobile, hợp nhất team messaging, lịch trình, chấm công GPS geofencing và chuyển đổi đa workspace (Multi-tenant) trong một trải nghiệm liền mạch.",
    challenge: "Nhân sự và team lead thường xuyên gặp tình trạng context switching khi phải chuyển qua lại giữa 4-5 tool độc lập (Slack để chat, Asana để nhận task, Google Calendar để xem lịch, web portal để chấm công và nộp đơn từ).",
    solution: "Thiết kế ứng dụng mobile-first tinh gọn, hợp nhất daily task, phê duyệt 1-touch, chấm công GPS và fast workspace switching trong một giao diện trực quan, giảm thiểu tối đa thao tác thừa.",
    content: `
      <div class="cs-header">
        <div class="cs-badge-strip">
          <span class="cs-pill" style="background: var(--neo-yellow);">✦ FLAGSHIP CASE STUDY</span>
          <span class="cs-pill" style="background: var(--neo-cyan);">MOBILE APP &amp; WORKSPACE</span>
          <span class="cs-pill" style="background: var(--neo-green);">SHIPPED V1.0 <svg class="tag-icon-svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg></span>
        </div>
        <h1 class="cs-title">TaskSync — All-in-One Work Management &amp; Team Collaboration Platform</h1>
        <p class="cs-lead">Nền tảng all-in-one quản lý công việc và cộng tác nhóm, tích hợp messaging, video call, cloud docs, smart calendar cùng các module quản trị vận hành như OKRs, approval workflow và chấm công GPS.</p>
        
        <div class="cs-meta-grid">
          <div class="cs-meta-item">
            <span class="cs-meta-label">Role</span>
            <span class="cs-meta-val">Lead Product Designer &amp; UX Architect</span>
          </div>
          <div class="cs-meta-item">
            <span class="cs-meta-label">Client</span>
            <span class="cs-meta-val">Vertex Solutions Company</span>
          </div>
          <div class="cs-meta-item">
            <span class="cs-meta-label">Timeline</span>
            <span class="cs-meta-val">6 tháng (Research ➔ Release)</span>
          </div>
          <div class="cs-meta-item">
            <span class="cs-meta-label">Deliverables</span>
            <span class="cs-meta-val">iOS &amp; Android Apps, Multi-tenant System</span>
          </div>
        </div>

        <div class="modal-metrics-grid">
          <div class="metric-item">
            <div class="metric-num">+40%</div>
            <div class="metric-label">Tốc độ xử lý task</div>
          </div>
          <div class="metric-item">
            <div class="metric-num">-65%</div>
            <div class="metric-label">Thời gian chuyển đổi app</div>
          </div>
          <div class="metric-item">
            <div class="metric-num">98%</div>
            <div class="metric-label">Tỷ lệ check-in GPS đúng giờ</div>
          </div>
        </div>

        <div class="doc-img-block" style="margin-top: 24px;">
          <img src="assets/tasksync/tasksync-cover.webp" alt="TaskSync Flagship Mockup" class="modal-hero-banner" style="height: auto; max-height: 480px; object-fit: contain; background: #E8EDF5; border-radius: 16px;">
          <div class="doc-caption" style="text-align: center; font-family: var(--font-mono); font-size: 11px; color: var(--text-dim); margin-top: 8px;">✦ TaskSync Mobile App — Native iOS Experience</div>
        </div>
      </div>

      <!-- SECTION 01: STRATEGY -->
      <section class="cs-section">
        <div class="cs-section-header">
          <span class="cs-section-num">01</span>
          <h2 class="cs-section-title">Product Strategy: User Needs vs. Business Goals</h2>
        </div>
        <p class="cs-section-desc">Mục tiêu của dự án là cân bằng giữa trải nghiệm mượt mà, tiện dụng cho nhân viên với nhu cầu kiểm soát dữ liệu và chuẩn hóa quy trình của ban quản trị doanh nghiệp.</p>

        <div class="cs-bento-2">
          <div class="cs-bento-card accent-pink">
            <div class="cs-card-title"><span class="card-bar-title"><svg class="ui-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span> User Needs (Employees &amp; Team Leads)</div>
            <ul class="cs-bullet-list">
              <li><strong>Giảm thiểu App Fatigue &amp; Context Switching:</strong> Không phải nhảy qua lại giữa 4-5 tool độc lập (Slack để chat, Asana để nhận task, Google Calendar để xem lịch, web portal nội bộ để chấm công).</li>
              <li><strong>Nắm bắt Daily Workflow nhanh chóng:</strong> Khu vực "Today Task" hiển thị ngay các cuộc họp ưu tiên, deadline trong ngày và timer đếm giờ làm việc chỉ trong một màn hình.</li>
              <li><strong>Xử lý Approval Flow gọn gàng trên mobile:</strong> Tạo và duyệt đơn nghỉ phép, OT, tạm ứng chi phí trực tiếp trên app với push notification theo thời gian thực.</li>
              <li><strong>Fast Workspace Switching:</strong> Cho phép nhân sự hoặc consultant làm việc với nhiều công ty chuyển đổi context ngay lập tức mà không cần logout/login lại.</li>
            </ul>
          </div>
          <div class="cs-bento-card accent-cyan">
            <div class="cs-card-title"><span class="card-bar-title"><svg class="ui-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v8h20v-8a2 2 0 0 0-2-2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg></span> Business Goals (Vertex Solutions &amp; Enterprise Clients)</div>
            <ul class="cs-bullet-list">
              <li><strong>Tiết kiệm chi phí SaaS:</strong> Hợp nhất các phần mềm rời rạc vào một platform all-in-one, cắt giảm khoảng 35% chi phí bản quyền hàng năm cho doanh nghiệp.</li>
              <li><strong>Minh bạch hóa dữ liệu chấm công:</strong> Ứng dụng Geofencing GPS tại địa điểm văn phòng, giải quyết tình trạng quên check-in và giảm tải khâu đối soát timesheet cuối tháng cho HR.</li>
              <li><strong>Rút ngắn chu kỳ phê duyệt:</strong> Giảm thời gian xử lý request từ 48 giờ xuống dưới 2 giờ nhờ notification tức thì và luồng duyệt 1-touch.</li>
              <li><strong>Multi-tenant Architecture &amp; Data Security:</strong> Tách biệt dữ liệu giữa các workspace, phân quyền RBAC (Role-based Access Control) chặt chẽ theo từng cấp bậc tổ chức.</li>
            </ul>
          </div>
        </div>
      </section>

      <!-- SECTION 02: COMPETITOR AUDIT -->
      <section class="cs-section">
        <div class="cs-section-header">
          <span class="cs-section-num">02</span>
          <h2 class="cs-section-title">Competitor Audit &amp; Market Opportunity</h2>
        </div>
        <p class="cs-section-desc">Phân tích benchmark các công cụ phổ biến trên thị trường để xác định gap sản phẩm và định vị giá trị cốt lõi của TaskSync trên mobile.</p>

        <div class="cs-table-container">
          <table class="cs-table">
            <thead>
              <tr>
                <th>Platform</th>
                <th>Core Strength</th>
                <th>GPS Attendance &amp; Time Tracking</th>
                <th>Workspace Switching</th>
                <th>Mobile UX &amp; Ergonomics</th>
                <th>Takeaway / Verdict</th>
              </tr>
            </thead>
            <tbody>
              <tr class="highlight-row">
                <td><strong>TaskSync</strong> <span class="cs-badge-highlight">OUR SOLUTION</span></td>
                <td>All-in-One: Chat, Task, Video call, Cloud Docs, Calendar, Payroll &amp; Admin</td>
                <td>Native GPS check-in &amp; Live session timer tích hợp sẵn</td>
                <td>Bottom sheet switch nhanh (Vertex ↔ DigitalWorld) 1-touch</td>
                <td>Mobile-first, tối ưu vùng bấm ngón cái (Thumb zone)</td>
                <td>Giải quyết trọn vẹn daily workflow cho cả nhân viên và admin, không bị phân mảnh công cụ.</td>
              </tr>
              <tr>
                <td><strong>Slack</strong></td>
                <td>Team messaging mạnh, ecosystem tích hợp bot phong phú</td>
                <td>Phụ thuộc vào app bên thứ ba tích hợp</td>
                <td>Mỗi lần switch workspace phải reload lại toàn bộ state</td>
                <td>Dễ bị trôi tin nhắn và task trong các channel lớn</td>
                <td>Mạnh về giao tiếp nhưng thiếu công cụ execution và quản lý task chuyên sâu.</td>
              </tr>
              <tr>
                <td><strong>Asana</strong></td>
                <td>Quản lý project phức tạp và timeline tốt trên desktop</td>
                <td>Không hỗ trợ chấm công / time tracking</td>
                <td>Chỉ hoạt động trong một context workspace đơn lẻ</td>
                <td>Giao diện board/list trên mobile bị ngợp, khó thao tác nhanh</td>
                <td>Phù hợp với Project Manager trên desktop, cồng kềnh với nhân viên thực thi trên mobile.</td>
              </tr>
              <tr>
                <td><strong>Lark / Feishu</strong></td>
                <td>Super-app doanh nghiệp với hệ sinh thái đồ sộ</td>
                <td>Tích hợp sẵn module chấm công</td>
                <td>Quản lý phân cấp organization tốt</td>
                <td>Information density quá cao, learning curve dốc</td>
                <td>Quá nặng nề và phức tạp đối với các startup và team vừa và nhỏ.</td>
              </tr>
              <tr>
                <td><strong>Monday.com</strong></td>
                <td>Khả năng tùy biến bảng biểu và custom workflow linh hoạt</td>
                <td>Chỉ có widget timer cơ bản</td>
                <td>Hạn chế switch nhiều account trên mobile</td>
                <td>Tốc độ load chậm khi dữ liệu lớn, mobile app hạn chế tính năng</td>
                <td>Trực quan trên web nhưng bản mobile chỉ đóng vai trò xem thông tin phụ trợ.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="cs-callout-banner">
          <div class="cs-callout-title"><svg class="ui-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg> Market Opportunity: Consumer-grade UX meets Enterprise Power</div>
          <p style="margin: 0; font-size: 13.5px; line-height: 1.6;">Phần lớn phần mềm doanh nghiệp thường bị đánh giá là phức tạp và khó dùng trên mobile. TaskSync tập trung vào điểm giao thoa: mang lại trải nghiệm mượt mà, trực quan như một ứng dụng consumer nhưng vẫn đáp ứng đầy đủ yêu cầu quản trị và bảo mật của doanh nghiệp.</p>
        </div>
      </section>

      <!-- SECTION 03: USER INTERVIEW -->
      <section class="cs-section">
        <div class="cs-section-header">
          <span class="cs-section-num">03</span>
          <h2 class="cs-section-title">User Interviews &amp; Key Insights</h2>
        </div>
        <p class="cs-section-desc">Chúng tôi thực hiện 12 cuộc phỏng vấn sâu với Operations Lead, HR Specialist, Tech Lead và Designer để tìm hiểu các rào cản và friction point trong quy trình làm việc hàng ngày.</p>

        <div class="cs-quotes-grid">
          <div class="cs-quote-card">
            <div class="cs-quote-text">"Đầu giờ sáng tôi phải mở Slack check tin khẩn, vào Asana xem task, rồi bật Google Calendar xem giờ meeting. Cứ chuyển đổi qua lại giữa các app làm tôi mất tập trung và tốn gần 30 phút mỗi ngày."</div>
            <div class="cs-quote-author">
              <div class="cs-quote-avatar">AS</div>
              <div>
                <div style="font-weight: 700; font-size: 13px;">Alex Smith</div>
                <div style="color: var(--text-dim); font-size: 11px;">Operations Lead ∙ Vertex Solutions</div>
              </div>
            </div>
          </div>

          <div class="cs-quote-card">
            <div class="cs-quote-text">"Cuối tháng nào HR cũng phải đi đòi giải trình vì nhân viên quên chấm công trên web portal. Nếu có tính năng tự động nhắc hoặc check-in GPS ngay khi nhân viên đến văn phòng thì khâu tính lương sẽ nhàn hơn rất nhiều."</div>
            <div class="cs-quote-author">
              <div class="cs-quote-avatar" style="background: var(--neo-pink);">SJ</div>
              <div>
                <div style="font-weight: 700; font-size: 13px;">Sarah Jenkins</div>
                <div style="color: var(--text-dim); font-size: 11px;">HR &amp; People Operations</div>
              </div>
            </div>
          </div>

          <div class="cs-quote-card">
            <div class="cs-quote-text">"Tôi làm việc cho cả Vertex và DigitalWorld. Việc phải logout rồi login lại workspace khác trên điện thoại nhiều lần mỗi ngày rất bất tiện. Tôi cần switch nhanh giữa hai workspace chỉ bằng một thao tác."</div>
            <div class="cs-quote-author">
              <div class="cs-quote-avatar" style="background: var(--neo-cyan);">DK</div>
              <div>
                <div style="font-weight: 700; font-size: 13px;">David Kim</div>
                <div style="color: var(--text-dim); font-size: 11px;">Tech Lead &amp; Technical Advisor</div>
              </div>
            </div>
          </div>

          <div class="cs-quote-card">
            <div class="cs-quote-text">"Nhiều app doanh nghiệp nhồi nhét quá nhiều bảng biểu lên màn hình mobile. Tôi chỉ cần một dashboard rõ ràng: hôm nay cần làm task gì trước, và có request nào đang chờ duyệt hay không."</div>
            <div class="cs-quote-author">
              <div class="cs-quote-avatar" style="background: var(--neo-green);">LP</div>
              <div>
                <div style="font-weight: 700; font-size: 13px;">Linh Phạm</div>
                <div style="color: var(--text-dim); font-size: 11px;">Senior Product Designer</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 04: USER PERSONAS -->
      <section class="cs-section">
        <div class="cs-section-header">
          <span class="cs-section-num">04</span>
          <h2 class="cs-section-title">User Personas</h2>
        </div>
        <p class="cs-section-desc">Dựa trên kết quả phỏng vấn và dữ liệu khảo sát, chúng tôi xây dựng hai chân dung người dùng đại diện cho hai nhóm đối tượng chính: Quản lý vận hành và Nhân sự thực thi.</p>

        <div class="cs-persona-grid">
          <div class="cs-persona-card">
            <div class="cs-persona-header">
              <img src="assets/avt.jpg" alt="Alex Smith" class="cs-persona-avatar">
              <div>
                <div class="cs-persona-name">Alex Smith (32 tuổi)</div>
                <div class="cs-persona-role">Operations Lead &amp; Workspace Admin</div>
              </div>
            </div>
            <div class="cs-persona-body">
              <p style="margin: 0; color: var(--text-muted); font-size: 13px;">Alex phụ trách điều phối dự án liên phòng ban tại Vertex Solutions. Thường xuyên di chuyển, tham gia client meeting, theo dõi sprint progress và duyệt ngân sách dự án.</p>
              <div>
                <strong style="color: var(--text-main); font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em;">Goals:</strong>
                <ul class="cs-bullet-list" style="margin-top: 6px;">
                  <li>Nắm bắt nhanh tiến độ công việc tổng quan của team trên mobile.</li>
                  <li>Duyệt nhanh đơn nghỉ phép, đề xuất tạm ứng chi phí qua 1-touch approval.</li>
                  <li>Theo dõi tỷ lệ đi làm và chấm công của nhân sự mà không phải quản lý vi mô.</li>
                </ul>
              </div>
              <div>
                <strong style="color: var(--text-main); font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em;">Pain Points:</strong>
                <ul class="cs-bullet-list" style="margin-top: 6px;">
                  <li>Request phê duyệt thường bị trôi trong các group chat trao đổi công việc.</li>
                  <li>Khó nắm bắt real-time tình trạng nhân sự (ai đang on-site, ai làm remote hay nghỉ phép).</li>
                </ul>
              </div>
            </div>
          </div>

          <div class="cs-persona-card">
            <div class="cs-persona-header">
              <img src="assets/avatar-thanhieu.jpg" alt="Linh Pham" class="cs-persona-avatar">
              <div>
                <div class="cs-persona-name">Linh Phạm (26 tuổi)</div>
                <div class="cs-persona-role">Senior Product Designer &amp; IC (Individual Contributor)</div>
              </div>
            </div>
            <div class="cs-persona-body">
              <p style="margin: 0; color: var(--text-muted); font-size: 13px;">Linh đảm nhiệm thiết kế Design System và User Flow cho Vertex Solutions, đồng thời tham gia tư vấn design cho đối tác DigitalWorld.</p>
              <div>
                <strong style="color: var(--text-main); font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em;">Goals:</strong>
                <ul class="cs-bullet-list" style="margin-top: 6px;">
                  <li>Tập trung vào deep work mà không bị ngắt quãng bởi thông báo không cần thiết.</li>
                  <li>Check-in GPS nhanh chóng ngay khi đến văn phòng tại 1234 Silicon Avenue.</li>
                  <li>Switch linh hoạt giữa workspace Vertex Solutions và DigitalWorld trên cùng một app.</li>
                </ul>
              </div>
              <div>
                <strong style="color: var(--text-main); font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em;">Pain Points:</strong>
                <ul class="cs-bullet-list" style="margin-top: 6px;">
                  <li>Quá nhiều meeting status update làm gián đoạn thời gian thiết kế.</li>
                  <li>Các portal nội bộ cũ kỹ chỉ dùng được trên desktop, bất tiện khi di chuyển.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 05: VISUAL STYLE & DESIGN SYSTEM -->
      <section class="cs-section">
        <div class="cs-section-header">
          <span class="cs-section-num">05</span>
          <h2 class="cs-section-title">Visual Style &amp; Design System</h2>
        </div>
        <p class="cs-section-desc">Design System của TaskSync tập trung vào tính tối giản, hệ thống typography phân cấp rõ ràng, card component có viền đáy nhận diện trạng thái và floating bottom navigation bar thân thiện với ngón tay cái.</p>

        <div class="cs-palette-grid">
          <div class="cs-swatch">
            <div class="cs-swatch-color" style="background: #4E6AF3;"></div>
            <div class="cs-swatch-info">
              <div class="cs-swatch-name">Royal Blue (Primary)</div>
              <div class="cs-swatch-hex">#4E6AF3</div>
            </div>
          </div>
          <div class="cs-swatch">
            <div class="cs-swatch-color" style="background: #00BA88;"></div>
            <div class="cs-swatch-info">
              <div class="cs-swatch-name">Emerald (Success / Done)</div>
              <div class="cs-swatch-hex">#00BA88</div>
            </div>
          </div>
          <div class="cs-swatch">
            <div class="cs-swatch-color" style="background: #FF8A00;"></div>
            <div class="cs-swatch-info">
              <div class="cs-swatch-name">Orange (Warning / To-do)</div>
              <div class="cs-swatch-hex">#FF8A00</div>
            </div>
          </div>
          <div class="cs-swatch">
            <div class="cs-swatch-color" style="background: #FF3B30;"></div>
            <div class="cs-swatch-info">
              <div class="cs-swatch-name">Coral Red (Alert / Unread)</div>
              <div class="cs-swatch-hex">#FF3B30</div>
            </div>
          </div>
          <div class="cs-swatch">
            <div class="cs-swatch-color" style="background: #7B2CBF;"></div>
            <div class="cs-swatch-info">
              <div class="cs-swatch-name">Purple (Feature Modules)</div>
              <div class="cs-swatch-hex">#7B2CBF</div>
            </div>
          </div>
        </div>

        <div class="cs-bento-2">
          <div class="cs-bento-card accent-green">
            <div class="cs-card-title"><span class="card-bar-title"><svg class="ui-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg></span> Card Component &amp; Mobile Ergonomics</div>
            <p style="font-size: 13px; color: var(--text-muted); line-height: 1.6; margin: 0;">Card nền trắng với border-radius <code>14px</code>, viền mảnh <code>1px solid #EDF1F7</code> kết hợp đường viền đáy màu <code>2.5px</code> (Accent Bottom Border) để phân biệt trạng thái task (Blue: On Progress, Orange: To-do, Green: Done). Floating Bottom Nav (Pill Bar <code>36px</code>) được đặt cách mép đáy màn hình, tối ưu cho thao tác một tay.</p>
          </div>
          <div class="cs-bento-card accent-yellow">
            <div class="cs-card-title"><span class="card-bar-title"><svg class="ui-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg></span> Typography, Tab Navigation &amp; Status Badges</div>
            <p style="font-size: 13px; color: var(--text-muted); line-height: 1.6; margin: 0;">Sử dụng system font SF Pro / Roboto với scale từ <code>11px</code> (caption/badge) đến <code>24px</code> (page title), độ tương phản đạt chuẩn WCAG AAA. Hệ thống tab chuyển đổi sử gạch chân active màu primary (<code>2px solid #3E79F7</code>), kết hợp badge con nhộng (<code>14px</code>) giúp quét thông tin nhanh và chính xác.</p>
          </div>
        </div>
      </section>

      <!-- SECTION 06: USER INTERFACE SHOWCASE (REAL SCREENS) -->
      <section class="cs-section">
        <div class="cs-section-header">
          <span class="cs-section-num">06</span>
          <h2 class="cs-section-title">User Interface &amp; Core User Flows</h2>
        </div>
        <p class="cs-section-desc">Hệ thống 20 màn hình giao diện thực tế của TaskSync, trải dài qua 7 user flow cốt lõi từ onboarding, cộng tác nhóm đến quản trị hệ thống.</p>

        <!-- Flow 1 -->
        <div style="margin-bottom: 44px;">
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 16px;">
            <span class="cs-pill" style="background: var(--neo-cyan);">FLOW 01</span>
            <h3 style="font-size: 1.25rem; margin: 0;">Onboarding, Biometric Auth &amp; OTP Verification</h3>
          </div>
          <div class="cs-screens-grid-3">
            <div class="cs-screen-card">
              <div class="cs-phone-frame">
                <img src="assets/tasksync/tasksync-onboarding.png" alt="TaskSync Welcome Screen" loading="lazy">
              </div>
              <div class="cs-screen-info">
                <span class="cs-screen-tag">SCREEN 01</span>
                <div class="cs-screen-title">Welcome &amp; Value Proposition</div>
                <div class="cs-screen-desc">Giới thiệu các tính năng cốt lõi và định hình giá trị sản phẩm ngay trong lần đầu tiếp cận của người dùng mới.</div>
              </div>
            </div>

            <div class="cs-screen-card">
              <div class="cs-phone-frame">
                <img src="assets/tasksync/tasksync-login.png" alt="TaskSync Login Screen" loading="lazy">
              </div>
              <div class="cs-screen-info">
                <span class="cs-screen-tag">SCREEN 02</span>
                <div class="cs-screen-title">Sign In &amp; Biometrics</div>
                <div class="cs-screen-desc">Form đăng nhập doanh nghiệp hỗ trợ xác thực FaceID/TouchID và đăng nhập một chạm qua OAuth.</div>
              </div>
            </div>

            <div class="cs-screen-card">
              <div class="cs-phone-frame">
                <img src="assets/tasksync/tasksync-otp.png" alt="TaskSync OTP Verification" loading="lazy">
              </div>
              <div class="cs-screen-info">
                <span class="cs-screen-tag">SCREEN 03</span>
                <div class="cs-screen-title">OTP Security Verification</div>
                <div class="cs-screen-desc">Màn hình nhập mã 6 số tự động focus, tích hợp countdown đếm ngược gửi lại mã và bàn phím số ảo.</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Flow 2 -->
        <div style="margin-bottom: 44px;">
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 16px;">
            <span class="cs-pill" style="background: var(--neo-yellow);">FLOW 02</span>
            <h3 style="font-size: 1.25rem; margin: 0;">Dashboard &amp; Fast Workspace Switching</h3>
          </div>
          <div class="cs-screens-grid-2">
            <div class="cs-screen-card">
              <div class="cs-phone-frame">
                <img src="assets/tasksync/tasksync-home.png" alt="TaskSync Home Screen" loading="lazy">
              </div>
              <div class="cs-screen-info">
                <span class="cs-screen-tag">SCREEN 04</span>
                <div class="cs-screen-title">Workspace Home &amp; Daily Hub</div>
                <div class="cs-screen-desc">Thống kê nhanh trạng thái task, card theo dõi "Today Task" và grid 8 module chức năng chính của ứng dụng.</div>
              </div>
            </div>

            <div class="cs-screen-card">
              <div class="cs-phone-frame">
                <img src="assets/tasksync/tasksync-workspace-switch.png" alt="TaskSync Multi-tenant Switcher" loading="lazy">
              </div>
              <div class="cs-screen-info">
                <span class="cs-screen-tag">SCREEN 05</span>
                <div class="cs-screen-title">Multi-tenant Workspace Switcher</div>
                <div class="cs-screen-desc">Bottom sheet hỗ trợ chuyển đổi tức thì giữa các workspace (Vertex Solutions, DigitalWorld) mà không phải login lại.</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Flow 3 -->
        <div style="margin-bottom: 44px;">
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 16px;">
            <span class="cs-pill" style="background: var(--neo-blue); color: #fff;">FLOW 03</span>
            <h3 style="font-size: 1.25rem; margin: 0;">Team Collaboration: Chat, Video Call &amp; Cloud Docs</h3>
          </div>
          <div class="cs-screens-grid-3">
            <div class="cs-screen-card">
              <div class="cs-phone-frame">
                <img src="assets/tasksync/tasksync-chat.png" alt="TaskSync Direct Chat &amp; Voice Messaging" loading="lazy">
              </div>
              <div class="cs-screen-info">
                <span class="cs-screen-tag">SCREEN 06</span>
                <div class="cs-screen-title">Direct &amp; Team Chat</div>
                <div class="cs-screen-desc">Tin nhắn nhóm hỗ trợ preview file thiết kế Figma, voice message dạng waveform và trạng thái typing theo thời gian thực.</div>
              </div>
            </div>

            <div class="cs-screen-card">
              <div class="cs-phone-frame">
                <img src="assets/tasksync/tasksync-video.png" alt="TaskSync HD Video Conferencing" loading="lazy">
              </div>
              <div class="cs-screen-info">
                <span class="cs-screen-tag">SCREEN 07</span>
                <div class="cs-screen-title">Video Conference</div>
                <div class="cs-screen-desc">Giao diện video call lưới 2x2, viền highlight người phát biểu, chia sẻ màn hình và dock điều khiển nổi.</div>
              </div>
            </div>

            <div class="cs-screen-card">
              <div class="cs-phone-frame">
                <img src="assets/tasksync/tasksync-docs.png" alt="TaskSync Collaborative Cloud Docs" loading="lazy">
              </div>
              <div class="cs-screen-info">
                <span class="cs-screen-tag">SCREEN 08</span>
                <div class="cs-screen-title">Real-time Cloud Docs</div>
                <div class="cs-screen-desc">Trình soạn thảo văn bản cộng tác real-time với multi-cursor, checklist, formatting toolbar và lịch sử chỉnh sửa.</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Flow 4 -->
        <div style="margin-bottom: 44px;">
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 16px;">
            <span class="cs-pill" style="background: var(--neo-pink);">FLOW 04</span>
            <h3 style="font-size: 1.25rem; margin: 0;">Smart Calendar &amp; Task Execution</h3>
          </div>
          <div class="cs-screens-grid-3">
            <div class="cs-screen-card">
              <div class="cs-phone-frame">
                <img src="assets/tasksync/tasksync-calendar.png" alt="TaskSync Smart Calendar Screen" loading="lazy">
              </div>
              <div class="cs-screen-info">
                <span class="cs-screen-tag">SCREEN 09</span>
                <div class="cs-screen-title">Smart Calendar &amp; Event Timeline</div>
                <div class="cs-screen-desc">Dải chọn ngày dạng trượt ngang, timeline sự kiện phân loại theo màu và nút FAB tạo lịch họp nhanh.</div>
              </div>
            </div>

            <div class="cs-screen-card">
              <div class="cs-phone-frame">
                <img src="assets/tasksync/tasksync-tasks.png" alt="TaskSync Task Management Screen" loading="lazy">
              </div>
              <div class="cs-screen-info">
                <span class="cs-screen-tag">SCREEN 10</span>
                <div class="cs-screen-title">Task Agenda &amp; Status Filter</div>
                <div class="cs-screen-desc">Bộ lọc trạng thái (All, To-do, On progress, Done) kết hợp card task có viền màu accent đáy phân loại trực quan.</div>
              </div>
            </div>

            <div class="cs-screen-card">
              <div class="cs-phone-frame">
                <img src="assets/tasksync/tasksync-task-detail.png" alt="TaskSync Task Details Screen" loading="lazy">
              </div>
              <div class="cs-screen-info">
                <span class="cs-screen-tag">SCREEN 11</span>
                <div class="cs-screen-title">Task Detail &amp; Subtasks Checklist</div>
                <div class="cs-screen-desc">Chi tiết nhiệm vụ với progress bar hoàn thành subtasks, danh sách assignee, file đính kèm và cập nhật trạng thái.</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Flow 5 -->
        <div style="margin-bottom: 44px;">
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 16px;">
            <span class="cs-pill" style="background: var(--neo-green);">FLOW 05</span>
            <h3 style="font-size: 1.25rem; margin: 0;">Internal Request &amp; Approval Workflow</h3>
          </div>
          <div class="cs-screens-grid-2">
            <div class="cs-screen-card">
              <div class="cs-phone-frame">
                <img src="assets/tasksync/tasksync-request.png" alt="TaskSync Request Creation Screen" loading="lazy">
              </div>
              <div class="cs-screen-info">
                <span class="cs-screen-tag">SCREEN 12</span>
                <div class="cs-screen-title">Request Submission (Leave / OT / Expense)</div>
                <div class="cs-screen-desc">Form gửi đề xuất nghỉ phép, làm thêm giờ và thanh toán chi phí, tự động định tuyến luồng duyệt theo phòng ban.</div>
              </div>
            </div>

            <div class="cs-screen-card">
              <div class="cs-phone-frame">
                <img src="assets/tasksync/tasksync-mailbox.png" alt="TaskSync Mailbox Screen" loading="lazy">
              </div>
              <div class="cs-screen-info">
                <span class="cs-screen-tag">SCREEN 13</span>
                <div class="cs-screen-title">Unified Mailbox &amp; System Notifications</div>
                <div class="cs-screen-desc">Hộp thư phân loại 3 tab (All / Messenger / System) với badge đếm số tin chưa đọc và cập nhật kết quả duyệt đơn.</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Flow 6 -->
        <div style="margin-bottom: 44px;">
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 16px;">
            <span class="cs-pill" style="background: var(--neo-purple); color: #fff;">FLOW 06</span>
            <h3 style="font-size: 1.25rem; margin: 0;">GPS Attendance, Geofenced Reminders &amp; Payroll</h3>
          </div>
          <div class="cs-screens-grid-3">
            <div class="cs-screen-card">
              <div class="cs-phone-frame">
                <img src="assets/tasksync/tasksync-attendance.png" alt="TaskSync Attendance Screen" loading="lazy">
              </div>
              <div class="cs-screen-info">
                <span class="cs-screen-tag">SCREEN 14</span>
                <div class="cs-screen-title">GPS Attendance &amp; Live Session Timer</div>
                <div class="cs-screen-desc">Chấm công GPS tại địa điểm văn phòng, đồng hồ đếm giờ ca làm việc thực tế và thống kê tổng kết chuyên cần trong ngày.</div>
              </div>
            </div>

            <div class="cs-screen-card">
              <div class="cs-phone-frame">
                <img src="assets/tasksync/tasksync-reminder.png" alt="TaskSync Smart Reminders Screen" loading="lazy">
              </div>
              <div class="cs-screen-info">
                <span class="cs-screen-tag">SCREEN 15</span>
                <div class="cs-screen-title">Geofenced Smart Reminders</div>
                <div class="cs-screen-desc">Hệ thống nhắc nhở tự động kích hoạt khi người dùng vào bán kính văn phòng, hỗ trợ ghi chú voice memo tiện lợi.</div>
              </div>
            </div>

            <div class="cs-screen-card">
              <div class="cs-phone-frame">
                <img src="assets/tasksync/tasksync-salary.png" alt="TaskSync Salary Screen" loading="lazy">
              </div>
              <div class="cs-screen-info">
                <span class="cs-screen-tag">SCREEN 16</span>
                <div class="cs-screen-title">Salary Breakdown &amp; Payslip Export</div>
                <div class="cs-screen-desc">Bảng kê thu nhập thực nhận (Net pay), chi tiết phụ cấp, khấu trừ thuế và nút tải phiếu lương file PDF chính thức.</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Flow 7 -->
        <div style="margin-bottom: 20px;">
          <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 16px;">
            <span class="cs-pill" style="background: var(--neo-yellow);">FLOW 07</span>
            <h3 style="font-size: 1.25rem; margin: 0;">Performance Analytics, OKRs &amp; Admin Console</h3>
          </div>
          <div class="cs-screens-grid-4">
            <div class="cs-screen-card">
              <div class="cs-phone-frame">
                <img src="assets/tasksync/tasksync-report.png" alt="TaskSync Performance Report Screen" loading="lazy">
              </div>
              <div class="cs-screen-info">
                <span class="cs-screen-tag">SCREEN 17</span>
                <div class="cs-screen-title">Performance Analytics &amp; Hours Log</div>
                <div class="cs-screen-desc">Báo cáo năng suất cá nhân với biểu đồ cột giờ làm theo tuần, tỷ lệ task hoàn thành đúng hạn và rating hiệu suất.</div>
              </div>
            </div>

            <div class="cs-screen-card">
              <div class="cs-phone-frame">
                <img src="assets/tasksync/tasksync-goals.png" alt="TaskSync OKRs &amp; Goals Screen" loading="lazy">
              </div>
              <div class="cs-screen-info">
                <span class="cs-screen-tag">SCREEN 18</span>
                <div class="cs-screen-title">OKRs &amp; Goal Tracking</div>
                <div class="cs-screen-desc">Theo dõi tiến độ mục tiêu quý, thanh progress từng Key Result, người phụ trách và trạng thái On Track / At Risk.</div>
              </div>
            </div>

            <div class="cs-screen-card">
              <div class="cs-phone-frame">
                <img src="assets/tasksync/tasksync-admin.png" alt="TaskSync Admin Suite Screen" loading="lazy">
              </div>
              <div class="cs-screen-info">
                <span class="cs-screen-tag">SCREEN 19</span>
                <div class="cs-screen-title">Organization Admin Suite</div>
                <div class="cs-screen-desc">Admin console quản trị hồ sơ công ty, cấu hình phòng ban/thành viên, phân quyền RBAC và cài đặt security.</div>
              </div>
            </div>

            <div class="cs-screen-card">
              <div class="cs-phone-frame">
                <img src="assets/tasksync/tasksync-settings.png" alt="TaskSync Settings Screen" loading="lazy">
              </div>
              <div class="cs-screen-info">
                <span class="cs-screen-tag">SCREEN 20</span>
                <div class="cs-screen-title">Account Profile &amp; Preferences</div>
                <div class="cs-screen-desc">Quản lý profile cá nhân, cài đặt thông báo, liên kết trợ giúp và floating bottom nav bar nhất quán.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 07: IMPACT & REFLECTION -->
      <section class="cs-section">
        <div class="cs-section-header">
          <span class="cs-section-num">07</span>
          <h2 class="cs-section-title">Impact &amp; Design Reflection</h2>
        </div>
        <p class="cs-section-desc">TaskSync đã được triển khai và đưa vào sử dụng thực tế cho hơn 1,500 nhân sự tại Vertex Solutions cùng các đối tác với các chỉ số đo lường tích cực.</p>

        <div class="cs-bento-2">
          <div class="cs-bento-card accent-green">
            <div class="cs-card-title"><span class="card-bar-title"><svg class="ui-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg></span> Quantitative Impact</div>
            <ul class="cs-bullet-list">
              <li><strong>+40% Tốc độ hoàn thành task trong Sprint:</strong> Giảm thời gian trễ hạn nhờ hiển thị trực quan hàng đợi Today Task ngay tại màn hình Home.</li>
              <li><strong>-65% Thời gian gián đoạn vì Context Switching:</strong> Tiết kiệm trung bình 45 phút/ngày cho mỗi nhân sự khi không phải liên tục chuyển đổi giữa nhiều phần mềm độc lập.</li>
              <li><strong>98% Tỷ lệ chấm công đúng giờ:</strong> Tính năng check-in GPS và geofenced reminder giúp giảm 90% khiếu nại đối soát bảng công cuối tháng của bộ phận HR.</li>
              <li><strong>Zero Data Leakage:</strong> Kiến trúc Multi-tenant đảm bảo phân tách hoàn toàn dữ liệu giữa các workspace của doanh nghiệp và đối tác.</li>
            </ul>
          </div>
          <div class="cs-bento-card accent-pink">
            <div class="cs-card-title"><span class="card-bar-title"><svg class="ui-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg></span> Design Reflection</div>
            <p style="font-size: 13.5px; color: var(--text-muted); line-height: 1.6; margin: 0;">"Khi thiết kế một B2B product phục vụ cả nhân viên lẫn cấp quản lý trên mobile, thách thức lớn nhất là giải quyết Information Density (mật độ thông tin) mà không làm phức tạp hóa giao diện. Bằng cách ưu tiên luồng công việc cấp thiết nhất trong ngày (Today Task, Check-in/Check-out, Fast Approval) ngay tại màn hình chính và tối ưu Thumb Zone cho các tương tác 1 tay, TaskSync mang lại trải nghiệm gọn gàng, giảm cognitive load đáng kể cho người dùng cuối nhưng vẫn bảo đảm tính kỷ luật trong quản trị vận hành."</p>
          </div>
        </div>
      </section>
    `
  },
  {
    id: "explora",
    title: "Explora — Empowering scientists to deliver faster personalized cancer care",
    client: "Cellworks Biotech",
    role: "Founding Product Designer",
    year: "13 Months ∙ Shipped",
    tags: ["0 to 1", "Design Systems", "R&D Tool", "Shipped"],
    summary: "I set the product strategy for a biotech platform that saves 1 hour of research time everyday for scientists.",
    image: "assets/saas.webp",
    metrics: [
      { val: "~$1.2M", label: "Recovered in Productivity" },
      { val: "100%", label: "Organization Adoption" },
      { val: "9 → 1", label: "Systems Consolidated" }
    ],
    peekScreens: [
      { label: "R&D Studio", src: "assets/saas.webp", tag: "IDE WORKSPACE", desc: "Consolidated 9 Legacy Tools into 1 Studio" },
      { label: "Parallel Sim", src: "assets/saas.webp", tag: "SIMULATION REC", desc: "Parallel Simulation Plotting & Telemetry" }
    ],
    overview: "Explora is a 0-to-1 unified R&D workspace built for Cellworks, a biotech company focused on curing cancer. Before Explora, scientists juggled 9+ legacy tools and spreadsheets.",
    challenge: "Scientists & engineers spent hours tool-hopping, waiting for legacy systems to process simulations, which created a massive productivity lag in cancer research.",
    solution: "I led the 0 to 1 design to consolidate 9+ legacy tools into a singular IDE with split-workspace grids, parallel simulation plotting, and automated progress tracking."
  },
  {
    id: "miraai",
    title: "Mira.ai — Innovating the future of AI in pregnancy nutrition",
    client: "Passion Project / Research",
    role: "Product Designer",
    year: "16 Weeks ∙ Product Concept",
    tags: ["Wearable", "Visual Design", "Systems Design", "Product Concept", "Pregnancy Nutrition"],
    summary: "I designed an AI-first nutrition assistant that turns complex health data into clear everyday decisions for pregnant women.",
    image: "assets/ecommerce.webp",
    metrics: [
      { val: "15/15", label: "Testers Greater Confidence" },
      { val: "100%", label: "Preferred AI Context" },
      { val: "~70%", label: "Pregnancies with Nausea" }
    ],
    peekScreens: [
      { label: "Wearable UX", src: "assets/ecommerce.webp", tag: "WEARABLE AI", desc: "Real-time Apple Watch & Bio-Digital Twin" },
      { label: "Nutrition Lab", src: "assets/ecommerce.webp", tag: "AI CONTEXT", desc: "Personalized Daily Nutrition & Nausea Relief" }
    ],
    overview: "Mira.ai combines physiological sensing (HRV metrics) on the Apple Watch with a bio-digital twin in the mobile app to adapt recipes and provide real-time nausea relief.",
    challenge: "Most pregnancy apps count kicks and bump sizes but ignore the body carrying it — missing the daily realities of nausea, discomfort, and shifting nutrient needs.",
    solution: "We designed a smart watch strap with median-nerve stimulation and a transparent AI assistant that explains every food suggestion and asks for human consent before acting."
  },
  {
    id: "manage",
    title: "Manage (Siemens) — Accelerating field operations with intuitive interaction",
    client: "Siemens (Acquired Manage)",
    role: "Product Designer",
    year: "4 Months ∙ Shipped",
    tags: ["Enterprise / SaaS", "Interaction Design", "Lighting & Energy Management System", "Shipped"],
    summary: "I rebuilt a core workflow of a lighting management platform, cutting setup time from 5 days to 2 for field engineers.",
    image: "assets/design-system.webp",
    metrics: [
      { val: "5 → 2", label: "Days Setup Time" },
      { val: "100%", label: "Commissioning Accuracy" },
      { val: "+25%", label: "Screen Real Estate" }
    ],
    peekScreens: [
      { label: "3D Floorplan", src: "assets/design-system.webp", tag: "COMMISSIONING", desc: "1,000+ Sensor Mapping & Fast Grouping" },
      { label: "5D → 2D Flow", src: "assets/design-system.webp", tag: "SYSTEM OPTIMIZATION", desc: "Cut Field Commissioning from 5 to 2 Days" }
    ],
    overview: "Manage is the primary interface for field engineers commissioning 1,000+ smart sensors across massive commercial building construction sites.",
    challenge: "The legacy interface was a 'wall of data' requiring click marathons and manual coordinate entries, taking 5 full days to commission a single building.",
    solution: "I redesigned the core workflow with direct drag-to-group selection, sticky instruction strips, and a collapsible high-density floor plan interface."
  },
  
  {
    id: "ai-insurance-claims",
    title: "AI-Native Insurance Claim Management — B2B Prototype",
    client: "Co-led with Founder",
    role: "Lead Designer & Prototyper",
    year: "B2B ∙ Prototype",
    tags: ["Co-led with Founder", "AI-native", "B2B", "Prototype", "Insurance Claim Management"],
    summary: "I prototyped the MVP version of an AI-native insurance claim management platform for the founder to pitch to investors.",
    image: "assets/saas.webp",
    metrics: [
      { val: "10x", label: "Faster Claim Processing" },
      { val: "B2B", label: "Enterprise Ready" },
      { val: "Seed", label: "Investor Pitch Ready" }
    ],
    peekScreens: [
      { label: "Claims Engine", src: "assets/saas.webp", tag: "B2B PROTOTYPE", desc: "Multimodal AI Policy Verification & Settlement" }
    ],
    overview: "A automated claims processing engine using multimodal AI models to inspect damage reports, verify policy terms, and draft settlement offers.",
    challenge: "Insurance adjusters needed full auditability for automated AI decisions.",
    solution: "Designed a side-by-side human-in-the-loop dashboard highlighting evidence sources and risk confidence scores."
  },

  {
    id: "ai-consumer-research",
    title: "AI Consumer Research Platform — Expert Data Collection App",
    client: "Co-led with 2 Founders",
    role: "Product Design",
    year: "Consumer ∙ Shipped",
    tags: ["Co-led with 2 Founders", "Consumer-facing", "AI Platform", "Product Design", "Shipped"],
    summary: "Envisioned and designed the MVP mobile app screens to enable domain experts to participate in high-precision AI-driven research micro-tasking.",
    image: "assets/fintech.webp",
    metrics: [
      { val: "2", label: "Founders Co-led" },
      { val: "MVP", label: "Shipped to App Store" },
      { val: "AI", label: "Driven Insights" }
    ],
    peekScreens: [
      { label: "Annotation App", src: "assets/fintech.webp", tag: "AI SPECIMEN", desc: "High-Precision Micro-Tasking for Domain Experts" }
    ],
    overview: "Mobile application enabling domain experts to participate in specialized AI model training and evaluation tasks.",
    challenge: "Creating an engaging consumer UX while collecting high-precision annotations from technical experts.",
    solution: "Streamlined micro-tasking interface with instant visual feedback and gamified progress tracking."
  }
];

let activeProjects = [...PROJECTS_DATA];

// Initialize Events
document.addEventListener("DOMContentLoaded", () => {
  const isMinimal = document.documentElement.dataset.style === "minimal";
  initThemeToggle();
  initCoverPoster();
  initHeroTabs();
  initCareerDossier();
  renderProjects();
  initModalEvents();
  initConfettiEngine();
  initScrollSpy();

  if (isMinimal) {
    initMinimalCursorEffect();
    initMinimalScrollReveal();
    initFooterSignature();
  } else {
    initMoodSwitcher();
    initLiveClocks();
    renderAllProjectsGrid();
    initCursorTrailEngine();
    initCustomCursorAndBadge();
    initMagneticElements();
    init3DParallaxTilt();
  }
});

/* Navigation ScrollSpy & Smooth Active Tab Highlighting (rAF-throttled) */
function initScrollSpy() {
  const navLinks = document.querySelectorAll(".nav-links .nav-link");
  const sections = [
    document.getElementById("cover"),
    document.getElementById("cv"),
    document.getElementById("hero"),
    document.getElementById("work"),
    document.getElementById("story")
  ].filter(Boolean);

  if (!navLinks.length || !sections.length) return;

  let lastMappedId = "";
  let scrollRafId = null;

  function updateActiveNav() {
    scrollRafId = null;
    let currentId = "";
    for (let i = sections.length - 1; i >= 0; i--) {
      const section = sections[i];
      if (section && section.getBoundingClientRect().top <= 180) {
        currentId = section.getAttribute("id");
        break;
      }
    }

    if (!currentId && sections[0]) {
      currentId = sections[0].getAttribute("id");
    }

    const mappedId = currentId === "hero" ? "cv" : currentId;
    if (mappedId === lastMappedId) return;
    lastMappedId = mappedId;

    navLinks.forEach(link => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === `#${mappedId}`);
    });
  }

  function onScroll() {
    if (!scrollRafId) {
      scrollRafId = requestAnimationFrame(updateActiveNav);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  updateActiveNav();

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      const href = link.getAttribute("href") || "";
      lastMappedId = href.replace("#", "");
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
    });
  });
}

/* Theme Toggle (Light / Dark) */
function initThemeToggle() {
  const themeBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("sanvithi_theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("sanvithi_theme", next);
      updateThemeIcon(next);
    });
  }
}

function updateThemeIcon(theme) {
  const icon = document.getElementById("theme-icon");
  if (!icon) return;
  icon.innerHTML = theme === "dark"
    ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`
    : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
}

/* Mood Switcher (Color Palette Customizer) */
function initMoodSwitcher() {
  const moodDots = document.querySelectorAll(".mood-dot");
  const savedMood = localStorage.getItem("sanvithi_mood") || "default";
  document.documentElement.setAttribute("data-mood", savedMood);

  moodDots.forEach(dot => {
    if (dot.getAttribute("data-set-mood") === savedMood) dot.classList.add("active");
    else dot.classList.remove("active");

    dot.addEventListener("click", () => {
      moodDots.forEach(d => d.classList.remove("active"));
      dot.classList.add("active");
      const selectedMood = dot.getAttribute("data-set-mood");
      document.documentElement.setAttribute("data-mood", selectedMood);
      localStorage.setItem("sanvithi_mood", selectedMood);
      fireConfetti();
    });
  });
}

/* Live Dual Clocks (San Francisco & Bangalore) */
function initLiveClocks() {
  const sfEl = document.getElementById("sf-time");
  const blrEl = document.getElementById("blr-time");
  if (!sfEl || !blrEl) return;

  function tick() {
    const now = new Date();
    const sfTime = now.toLocaleTimeString("en-US", { timeZone: "America/Los_Angeles", hour: "2-digit", minute: "2-digit", hour12: true });
    const blrTime = now.toLocaleTimeString("en-US", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hour12: true });

    sfEl.innerText = `SF ${sfTime}`;
    blrEl.innerText = `BLR ${blrTime}`;
  }

  tick();
  setInterval(tick, 1000);
}

/* Page 1: Interactive Cover Poster (Live Clock, Figma Frame Readout & Interactive Letters) */
function initCoverPoster() {
  const timeEl = document.getElementById("cover-live-time");
  if (timeEl) {
    const tickHanoi = () => {
      const now = new Date();
      timeEl.textContent = now.toLocaleTimeString("vi-VN", {
        timeZone: "Asia/Ho_Chi_Minh",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      });
    };
    tickHanoi();
    setInterval(tickHanoi, 1000);
  }

  const chars = document.querySelectorAll("#cover .cover-char");
  chars.forEach((ch) => {
    ch.addEventListener("click", (e) => {
      ch.classList.toggle("is-accented");
      if (typeof fireConfetti === "function") {
        fireConfetti(e);
      }
    });
  });

  // Interactive Neo-Brutalist UI Switch inside "O" (Wireframe Blueprint Star -> Ignited Neon Star)
  const oSwitch = document.getElementById("cover-o-switch");
  if (oSwitch) {
    let introTimer = null;

    if (oSwitch.classList.contains("is-on")) {
      // Smoothly glide from initial right (ON) to default OFF using genuine CSS transition
      introTimer = setTimeout(() => {
        oSwitch.classList.remove("is-on");
        oSwitch.setAttribute("aria-pressed", "false");
      }, 680);
    }

    oSwitch.addEventListener("click", (e) => {
      if (introTimer) {
        clearTimeout(introTimer);
        introTimer = null;
      }
      const nextOn = oSwitch.classList.toggle("is-on");
      oSwitch.setAttribute("aria-pressed", String(nextOn));
      if (typeof fireConfetti === "function") {
        fireConfetti(e);
      }
    });
  }
}

/* Bento Hero Showcase Card & Auto-Rotation Engine */
function initHeroTabs() {
  const card = document.getElementById("bento-hero-card");
  const tabBtns = document.querySelectorAll(".hero-num-tab");
  const headline = document.getElementById("hero-dynamic-text");
  const badge = document.getElementById("hero-topic-badge");
  const progressBar = document.getElementById("hero-progress-bar");
  const prevBtn = document.getElementById("hero-prev-btn");
  const nextBtn = document.getElementById("hero-next-btn");

  if (!headline || !tabBtns.length) return;

  let currentIndex = 0;
  const DURATION = 6500; // 6.5 seconds per statement
  let startTime = performance.now();
  let isHovered = false;
  // Only auto-rotate once the Quick Intro section is actually on screen
  let isInView = false;

  const heroSection = document.getElementById("hero") || card;
  if (heroSection && "IntersectionObserver" in window) {
    const viewObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        isInView = entry.isIntersecting;
      });
    }, { threshold: 0.35 });
    viewObserver.observe(heroSection);
  } else {
    isInView = true;
  }

  const activePerspectives = document.documentElement.dataset.style === "minimal"
    ? MINIMAL_CAPABILITIES
    : HERO_PERSPECTIVES;

  function setPerspective(index, manual = false) {
    currentIndex = (index + activePerspectives.length) % activePerspectives.length;
    const current = activePerspectives[currentIndex];

    // Update active tab buttons
    tabBtns.forEach((btn, i) => {
      btn.classList.toggle("active", i === currentIndex);
    });

    // Update topic badge
    if (badge) {
      badge.className = `hero-topic-pill topic-${current.theme}`;
      badge.innerHTML = current.label;
    }

    // Animate text update
    headline.style.opacity = "0";
    headline.style.transform = "translateY(6px)";
    setTimeout(() => {
      headline.innerText = current.text;
      headline.style.opacity = "1";
      headline.style.transform = "translateY(0)";
    }, 150);

    // Update progress bar color
    if (progressBar) {
      progressBar.style.backgroundColor = current.color;
      if (manual) {
        startTime = performance.now();
        progressBar.style.width = "0%";
      }
    }
  }

  // Next / Prev button listeners
  if (prevBtn) {
    prevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setPerspective(currentIndex - 1, true);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      setPerspective(currentIndex + 1, true);
    });
  }

  // Number tabs click
  tabBtns.forEach((btn, i) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      setPerspective(i, true);
    });
  });

  // Progress Bar & Auto-Rotate Loop
  function progressLoop(now) {
    const isPaused = isHovered || !isInView;
    if (!isPaused) {
      const elapsed = now - startTime;
      const progress = Math.min(100, (elapsed / DURATION) * 100);
      if (progressBar) {
        progressBar.style.width = `${progress}%`;
      }

      if (elapsed >= DURATION) {
        setPerspective(currentIndex + 1, false);
        startTime = performance.now();
      }
    } else {
      // Pause progress
      startTime = now - (parseFloat(progressBar ? progressBar.style.width || 0 : 0) / 100) * DURATION;
    }

    requestAnimationFrame(progressLoop);
  }

  requestAnimationFrame(progressLoop);

  // Pause auto-rotation when user is interacting with card
  if (card) {
    card.addEventListener("mouseenter", () => { isHovered = true; });
    card.addEventListener("mouseleave", () => { isHovered = false; });
    card.addEventListener("touchstart", () => { isHovered = true; }, { passive: true });
    card.addEventListener("touchend", () => {
      setTimeout(() => { isHovered = false; }, 2500);
    }, { passive: true });
  }
}

/* Interactive Career Dossier (Experience Profile - Process Stepper: Newest -> Oldest) */
const CAREER_CHAPTERS = [
  {
    num: "04",
    company: "SandboxVN Company",
    role: "Product Designer & BA",
    period: "03/2025 — 01/2027",
    level: "MIDDLE",
    domain: "CRM / ERP",
    theme: "sandbox",
    skills: ["figma", "uiux", "ba", "ai"],
    bullets: [
      "Business Analysis: Tiếp nhận, phân tích và làm rõ yêu cầu nghiệp vụ từ khách hàng hoặc sales.",
      "Product Solution: Phân tích bài toán, nghiên cứu quy trình và đề xuất giải pháp sản phẩm phù hợp với nhu cầu người dùng và định hướng sản phẩm.",
      "UI/UX Design: Xây dựng User Flow, thiết kế giao diện Web/Mobile và prototype, tối ưu luồng tương tác và trải nghiệm.",
      "Product Delivery: Ứng dụng AI hỗ trợ phát triển sản phẩm. Kiểm tra và đảm bảo kết quả triển khai đáp ứng yêu cầu nghiệp vụ và thiết kế."
    ]
  },
  {
    num: "03",
    company: "VGS Software Company",
    role: "Product Designer",
    period: "05/2024 — 02/2025",
    level: "JUNIOR",
    domain: "CRM",
    theme: "vgs",
    skills: ["figma", "uiux", "ba"],
    bullets: [
      "Requirement Analysis: Trao đổi trực tiếp với khách hàng, tiếp nhận và phân tích yêu cầu, chuyển hóa nhu cầu thành giải pháp thiết kế.",
      "UI/UX Design: Xây dựng Wireframe, thiết kế giao diện Web/Mobile và hoàn thiện prototype theo yêu cầu sản phẩm.",
      "UX Optimization: Đánh giá, thử nghiệm và tinh chỉnh giao diện nhằm cải thiện luồng thao tác và trải nghiệm người dùng."
    ]
  },
  {
    num: "02",
    company: "NovaTech Solutions",
    role: "UI/UX Designer",
    period: "03/2023 — 05/2024",
    level: "FRESHER",
    domain: "E-COM",
    theme: "novatech",
    skills: ["figma", "uiux", "photoshop", "illustrator", "capcut"],
    bullets: [
      "Tham gia quá trình phát triển sản phẩm, phân tích và thiết kế layout, UI/UX cho app và web. Tối ưu giao diện nhằm cải thiện trải nghiệm của khách hàng.",
      "Thiết kế đồ họa và ấn phẩm phục vụ hoạt động marketing của công ty."
    ]
  },
  {
    num: "01",
    company: "Global Printing CO.,LTD",
    role: "Graphic Designer",
    period: "11/2021 — 02/2023",
    level: "JUNIOR",
    domain: "Print & Brand",
    theme: "global",
    skills: ["photoshop", "illustrator", "print", "capcut"],
    bullets: [
      "Trao đổi, tiếp nhận yêu cầu từ khách hàng; tư vấn ý tưởng và định hướng thiết kế phù hợp với mục tiêu thương hiệu.",
      "Lên ý tưởng và triển khai thiết kế package, label, bags, card... và các ấn phẩm khác.",
      "Phối hợp với bộ phận sản xuất, kiểm duyệt màu sắc, chất liệu và chất lượng thành phẩm, đảm bảo thiết kế được triển khai chính xác."
    ]
  }
];

function initCareerDossier() {
  const root = document.getElementById("career-dossier");
  if (!root) return;

  const steps = Array.from(root.querySelectorAll(".career-step"));
  const processFillEl = document.getElementById("career-process-fill");
  const skillPills = Array.from(root.querySelectorAll(".career-skill-pill"));
  const prevBtn = document.getElementById("career-prev-btn");
  const nextBtn = document.getElementById("career-next-btn");

  const bodyEl = document.getElementById("career-spotlight-body");
  const chapterTagEl = document.getElementById("career-chapter-tag");
  const levelTagEl = document.getElementById("career-level-tag");
  const domainTagEl = document.getElementById("career-domain-tag");
  const roleEl = document.getElementById("career-spotlight-role");
  const companyEl = document.getElementById("career-spotlight-company");
  const periodEl = document.getElementById("career-spotlight-period");
  const pointsEl = document.getElementById("career-spotlight-points");
  const skillsStatusEl = document.getElementById("career-skills-status");

  let activeIndex = 0;
  let selectedSkill = null;
  let switchTimer = null;

  const companyIconSvg = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v8h20v-8a2 2 0 0 0-2-2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>';

  function updateSkillStates() {
    const chapter = CAREER_CHAPTERS[activeIndex];
    const totalSkills = skillPills.length;

    skillPills.forEach((pill) => {
      const key = pill.dataset.skill;
      const usedHere = chapter.skills.includes(key);
      pill.classList.toggle("is-highlighted", usedHere);
      pill.classList.toggle("is-dimmed", !usedHere);
      pill.classList.toggle("is-selected", selectedSkill === key);
    });

    steps.forEach((step, idx) => {
      const ch = CAREER_CHAPTERS[idx];
      if (!selectedSkill) {
        step.classList.remove("is-skill-match", "is-skill-dimmed");
      } else {
        const matches = ch.skills.includes(selectedSkill);
        step.classList.toggle("is-skill-match", matches);
        step.classList.toggle("is-skill-dimmed", !matches);
      }
    });

    if (skillsStatusEl) {
      if (selectedSkill) {
        const activePill = skillPills.find((p) => p.dataset.skill === selectedSkill);
        const skillName = activePill ? activePill.textContent.trim() : selectedSkill;
        const matchCount = CAREER_CHAPTERS.filter((c) => c.skills.includes(selectedSkill)).length;
        skillsStatusEl.innerHTML = `Lọc kỹ năng <strong>${skillName}</strong> · Dùng ở ${matchCount}/4 chặng (bấm lại để bỏ lọc)`;
      } else {
        skillsStatusEl.innerHTML = `Đang hiển thị cho <strong>${chapter.company}</strong> · ${chapter.skills.length}/${totalSkills} kỹ năng`;
      }
    }
  }

  function renderChapter(index, animate = true) {
    activeIndex = (index + CAREER_CHAPTERS.length) % CAREER_CHAPTERS.length;
    const chapter = CAREER_CHAPTERS[activeIndex];

    root.setAttribute("data-active-theme", chapter.theme);

    steps.forEach((step, i) => {
      const isActive = i === activeIndex;
      step.classList.toggle("active", isActive);
      step.classList.toggle("is-completed", i > activeIndex);
      step.setAttribute("aria-selected", isActive ? "true" : "false");
    });

    if (processFillEl) {
      const progressPct = ((CAREER_CHAPTERS.length - 1 - activeIndex) / (CAREER_CHAPTERS.length - 1)) * 100;
      processFillEl.style.height = `${progressPct}%`;
    }

    const applyContent = () => {
      if (chapterTagEl) chapterTagEl.textContent = `KINH NGHIỆM ${chapter.num} / 0${CAREER_CHAPTERS.length}`;
      if (levelTagEl) levelTagEl.textContent = chapter.level;
      if (domainTagEl) {
        if (chapter.domain) {
          domainTagEl.textContent = chapter.domain;
          domainTagEl.style.display = "";
        } else {
          domainTagEl.textContent = "";
          domainTagEl.style.display = "none";
        }
      }
      if (roleEl) roleEl.textContent = chapter.role;
      if (companyEl) companyEl.innerHTML = `${companyIconSvg}<span>${chapter.company}</span>`;
      if (periodEl) periodEl.textContent = chapter.period;
      if (pointsEl) {
        pointsEl.innerHTML = chapter.bullets.map((text, idx) => `
          <li class="career-point-item">
            <span class="career-point-idx">0${idx + 1}</span>
            <p>${text}</p>
          </li>
        `).join("");
      }
    };

    if (animate && bodyEl) {
      if (switchTimer) clearTimeout(switchTimer);
      bodyEl.classList.add("is-switching");
      switchTimer = setTimeout(() => {
        applyContent();
        bodyEl.classList.remove("is-switching");
      }, 130);
    } else {
      applyContent();
    }

    updateSkillStates();
  }

  steps.forEach((step, idx) => {
    step.addEventListener("click", () => {
      renderChapter(idx, true);
    });
    step.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        const next = (idx + 1) % steps.length;
        steps[next].focus();
        renderChapter(next, true);
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        const prev = (idx - 1 + steps.length) % steps.length;
        steps[prev].focus();
        renderChapter(prev, true);
      }
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", () => renderChapter(activeIndex - 1, true));
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => renderChapter(activeIndex + 1, true));
  }

  skillPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const key = pill.dataset.skill;
      if (selectedSkill === key) {
        selectedSkill = null;
        updateSkillStates();
        return;
      }
      selectedSkill = key;
      const currentChapter = CAREER_CHAPTERS[activeIndex];
      if (!currentChapter.skills.includes(key)) {
        const firstMatch = CAREER_CHAPTERS.findIndex((c) => c.skills.includes(key));
        if (firstMatch !== -1) {
          renderChapter(firstMatch, true);
          return;
        }
      }
      updateSkillStates();
    });
  });

  renderChapter(0, false);
}

/* Interactive Screen Peek Switcher (Idea 2) */
window.switchPeekScreen = function(projectId, screenIndex, btnElement, event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }

  const proj = activeProjects.find(p => p.id === projectId);
  if (!proj || !proj.peekScreens || !proj.peekScreens[screenIndex]) return;

  const target = proj.peekScreens[screenIndex];
  const card = document.getElementById(projectId);
  if (!card) return;

  // Update active state on button pills
  const pillBar = card.querySelector(".screen-peek-pill-bar");
  if (pillBar) {
    pillBar.querySelectorAll(".peek-pill").forEach(p => p.classList.remove("active"));
    if (btnElement) btnElement.classList.add("active");
  }

  // Animate main screen image & update HUD telemetry
  const mainImg = card.querySelector(`#peek-img-${projectId}`);
  const tagEl = card.querySelector(`#peek-tag-${projectId}`);
  const descEl = card.querySelector(`#peek-desc-${projectId}`);

  if (mainImg) {
    mainImg.style.transition = "opacity 0.15s cubic-bezier(0.2, 0.8, 0.2, 1), transform 0.15s ease";
    mainImg.style.opacity = "0.2";
    mainImg.style.transform = "scale(0.96)";
    setTimeout(() => {
      mainImg.src = target.src;
      mainImg.style.opacity = "1";
      mainImg.style.transform = "scale(1)";
    }, 130);
  }

  if (tagEl) tagEl.textContent = target.tag || `VIEW 0${screenIndex + 1}`;
  if (descEl) descEl.textContent = target.desc || target.label;
};

/* Render Projects Grid with Retro Window OS, Multi-Screen Depth, & HUD Metrics */

// Universal Helper to format screen switcher tabs with clean SVG icons
function formatScreenLabel(label) {
  if (!label) return "";
  if (label.includes("<svg")) return label;
  
  const iconMap = {
    "✦": (typeof Icons !== 'undefined') ? Icons.sparkle(13, 'pill-icon-svg') : '<svg class="pill-icon-svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>',
    "📱": (typeof Icons !== 'undefined') ? Icons.smartphone(13, 'pill-icon-svg') : '<svg class="pill-icon-svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>',
    "📋": (typeof Icons !== 'undefined') ? Icons.clipboardCheck(13, 'pill-icon-svg') : '<svg class="pill-icon-svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/></svg>',
    "📍": (typeof Icons !== 'undefined') ? Icons.mapPin(13, 'pill-icon-svg') : '<svg class="pill-icon-svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    "💬": (typeof Icons !== 'undefined') ? Icons.messageSquare(13, 'pill-icon-svg') : '<svg class="pill-icon-svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    "🖥️": (typeof Icons !== 'undefined') ? Icons.monitor(13, 'pill-icon-svg') : '<svg class="pill-icon-svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
    "🖥": (typeof Icons !== 'undefined') ? Icons.monitor(13, 'pill-icon-svg') : '<svg class="pill-icon-svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
    "🔬": (typeof Icons !== 'undefined') ? Icons.microscope(13, 'pill-icon-svg') : '<svg class="pill-icon-svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 18h8"/><path d="M3 22h18"/><path d="m14 22-.5-4.5"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="m12 6 3-3 3 3"/><path d="m10 18 4-4"/></svg>',
    "⌚": (typeof Icons !== 'undefined') ? Icons.watch(13, 'pill-icon-svg') : '<svg class="pill-icon-svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="7"/><polyline points="12 9 12 12 13.5 13.5"/><path d="M16.51 17.35l-.85 4.65H8.34l-.85-4.65"/><path d="M16.51 6.65l-.85-4.65H8.34l-.85 4.65"/></svg>',
    "🤰": (typeof Icons !== 'undefined') ? Icons.heartPulse(13, 'pill-icon-svg') : '<svg class="pill-icon-svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l1.5-3 2 6 1.5-3h6.28"/></svg>',
    "🏢": (typeof Icons !== 'undefined') ? Icons.cuboid(13, 'pill-icon-svg') : '<svg class="pill-icon-svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21.12 6.4-6.05-4.06a2 2 0 0 0-2.14 0L6.88 6.4a2 2 0 0 0-1 1.73v8.74a2 2 0 0 0 1 1.73l6.05 4.06a2 2 0 0 0 2.14 0l6.05-4.06a2 2 0 0 0 1-1.73V8.13a2 2 0 0 0-1-1.73z"/><line x1="12" y1="22" x2="12" y2="12"/><polyline points="21 7 12 12 3 7"/></svg>',
    "⚡": (typeof Icons !== 'undefined') ? Icons.zap(13, 'pill-icon-svg') : '<svg class="pill-icon-svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    "📊": (typeof Icons !== 'undefined') ? Icons.barChart(13, 'pill-icon-svg') : '<svg class="pill-icon-svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>'
  };

  for (const [emoji, svg] of Object.entries(iconMap)) {
    if (label.startsWith(emoji)) {
      return svg + ' ' + label.slice(emoji.length).trim();
    }
  }

  // Fallback keyword matching for clean labels without emoji
  const lower = label.toLowerCase();
  if (lower.includes("home")) return iconMap["📱"] + " " + label;
  if (lower.includes("task")) return iconMap["📋"] + " " + label;
  if (lower.includes("gps") || lower.includes("check-in")) return iconMap["📍"] + " " + label;
  if (lower.includes("chat")) return iconMap["💬"] + " " + label;
  if (lower.includes("r&d") || lower.includes("studio")) return iconMap["🖥️"] + " " + label;
  if (lower.includes("sim")) return iconMap["🔬"] + " " + label;
  if (lower.includes("wearable")) return iconMap["⌚"] + " " + label;
  if (lower.includes("nutrition")) return iconMap["🤰"] + " " + label;
  if (lower.includes("floorplan") || lower.includes("3d")) return iconMap["🏢"] + " " + label;
  if (lower.includes("flow")) return iconMap["⚡"] + " " + label;
  if (lower.includes("annotation")) return iconMap["📱"] + " " + label;
  if (lower.includes("claim")) return iconMap["📊"] + " " + label;
  if (lower.includes("overview")) return iconMap["✦"] + " " + label;

  return label;
}

/* ==========================================================================
   OS Desktop / Dual-Pane Studio Rendering Engine (Style 1 Flagship)
   ========================================================================== */
let currentStudioProjectIndex = 0;
let currentStudioScreenIndex = 0;

function getStudioFileMeta(p, index) {
  const pid = (p.id || "").toLowerCase();
  const num = String(index + 1).padStart(2, "0");
  
  if (pid.includes("tasksync")) {
    return {
      fileName: `${num}_TaskSync.app`,
      badge: "LIVE SHIPPED",
      badgeBg: "var(--neo-cyan)",
      badgeColor: "#000000",
      sub: "All-in-One Team & Work Management"
    };
  } else if (pid.includes("explora")) {
    return {
      fileName: `${num}_Explora.sys`,
      badge: "B2B IDE",
      badgeBg: "var(--neo-yellow)",
      badgeColor: "#000000",
      sub: "Biotech Cancer R&D Workspace"
    };
  } else if (pid.includes("mira")) {
    return {
      fileName: `${num}_MiraAI.lab`,
      badge: "WEARABLE",
      badgeBg: "var(--neo-pink)",
      badgeColor: "#000000",
      sub: "Pregnancy Wearable Nutrition Twin"
    };
  } else if (pid.includes("manage")) {
    return {
      fileName: `${num}_SiemensManage.cad`,
      badge: "SHIPPED",
      badgeBg: "var(--neo-green)",
      badgeColor: "#000000",
      sub: "3D Sensor Floorplan System"
    };
  } else if (pid.includes("claim") || pid.includes("insurance")) {
    return {
      fileName: `${num}_AIClaims.b2b`,
      badge: "PROTOTYPE",
      badgeBg: "var(--neo-orange)",
      badgeColor: "#000000",
      sub: "Automated Policy Verification Engine"
    };
  } else if (pid.includes("consumer") || pid.includes("research")) {
    return {
      fileName: `${num}_AIResearch.app`,
      badge: "AI SPECIMEN",
      badgeBg: "var(--neo-purple)",
      badgeColor: "#FFFFFF",
      sub: "Expert Data Collection Platform"
    };
  } else {
    return {
      fileName: `${num}_${(p.id || "case").replace(/[^a-zA-Z0-9]/g, "")}.app`,
      badge: "CASE",
      badgeBg: "var(--bg-card)",
      badgeColor: "var(--text-main)",
      sub: (p.tags && p.tags[0]) || p.client || "Product Design Case"
    };
  }
}

function renderStudioSidebarItems() {
  return activeProjects.map((p, idx) => {
    const meta = getStudioFileMeta(p, idx);
    const isActive = idx === currentStudioProjectIndex;
    return `
      <div class="studio-file-item ${isActive ? 'active' : ''}" data-index="${idx}" onclick="selectStudioProject(${idx})">
        <div class="studio-file-top-row">
          <span class="studio-file-name"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg> ${meta.fileName} <span class="studio-status-dot"></span></span>
          <span class="studio-file-badge" style="background:${meta.badgeBg}; color:${meta.badgeColor};">${meta.badge}</span>
        </div>
        <div class="studio-file-sub">${meta.sub}</div>
      </div>
    `;
  }).join("");
}

function renderStudioViewportHtml(p) {
  if (!p) return "";
  const isFlagship = (p.id || "").toLowerCase().includes("tasksync");
  const screens = (p.peekScreens && p.peekScreens.length > 0)
    ? p.peekScreens
    : [{ label: "Overview", src: p.image_url || p.image, tag: "MAIN VIEW", desc: p.title }];
  
  if (currentStudioScreenIndex >= screens.length) {
    currentStudioScreenIndex = 0;
  }
  const activeScreen = screens[currentStudioScreenIndex];

  // Metrics HUD
  const metricsHtml = (p.metrics && p.metrics.length > 0) ? `
    <div class="studio-metrics-row">
      ${p.metrics.map(m => `
        <div class="studio-metric-card">
          <div class="studio-metric-val">${m.val}</div>
          <div class="studio-metric-lbl">${m.label}</div>
        </div>
      `).join("")}
    </div>
  ` : "";

  // Screen Switcher Tabs
  const screenTabsHtml = screens.length > 1 ? `
    <div class="studio-screen-tabs" onclick="event.stopPropagation()">
      ${screens.map((s, si) => `
        <button type="button" class="studio-tab-btn ${si === currentStudioScreenIndex ? 'active' : ''}" onclick="switchStudioScreen(${si}, this, event)">
          <span>${formatScreenLabel(s.label)}</span>
        </button>
      `).join("")}
    </div>
  ` : "";

  return `
    <div>
      <div class="studio-vp-meta-row">
        ${isFlagship ? '<span class="studio-vp-pill highlight">✦ FLAGSHIP CASE STUDY</span>' : ''}
        <span class="studio-vp-pill">CLIENT: ${p.client || "Client"}</span>
        <span class="studio-vp-pill">ROLE: ${p.role || "Product Designer"}</span>
        <span class="studio-vp-pill">${p.year || "Shipped"}</span>
      </div>

      <h2 class="studio-vp-title">${p.title}</h2>
      <p class="studio-vp-desc">${p.summary}</p>

      <!-- Interactive Screen Stage -->
      <div class="studio-screen-stage">
        <div class="studio-screen-container" onclick="handleCardClick('${p.id}', event)" title="Click để mở chi tiết Case Study">
          <img id="studio-screen-img" src="${activeScreen.src}" alt="${activeScreen.label || p.title}" class="studio-screen-img" loading="lazy" decoding="async">
        </div>
        ${screenTabsHtml}
      </div>

      <!-- Business & Design Impact Metrics HUD -->
      ${metricsHtml}
    </div>

    <!-- Bottom Action Row -->
    <div class="studio-action-row">
      <div class="studio-tags-wrap">
        ${(p.tags || []).map(t => `<span class="studio-tag-pill">${t}</span>`).join("")}
      </div>

      <button type="button" class="studio-cta-btn" onclick="handleCardClick('${p.id}', event)">
        <span>EXPLORE CASE STUDY</span>
        <span class="btn-arrow"><svg class="btn-arrow-svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17l10-10M7 7h10v10"/></svg></span>
      </button>
      ${(p.id === "tasksync" || (p.title && p.title.toLowerCase().includes("tasksync"))) ? `
      <a href="tasksync-prototype.html" target="_blank" class="studio-cta-btn studio-proto-btn" style="text-decoration:none; background:#3E79F7; color:#FFFFFF; margin-left:10px; display:inline-flex; align-items:center; gap:6px;" onclick="event.stopPropagation();" title="Mở bản mẫu tương tác 20 màn hình bấm thử được">
        <span>📱 MỞ PROTOTYPE</span>
        <span class="btn-arrow"><svg class="btn-arrow-svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17l10-10M7 7h10v10"/></svg></span>
      </a>` : ""}

    </div>
  `;
}

function renderProjects() {
  const container = document.getElementById("projects-container");
  if (!container) return;

  const countBadge = document.getElementById("work-count-badge");
  if (countBadge) {
    const countSpan = countBadge.querySelector(".all-btn-count");
    if (countSpan) {
      countSpan.textContent = `(${String(activeProjects.length).padStart(2, "0")})`;
    }
  }

  if (!activeProjects || activeProjects.length === 0) return;

  // Flat & Minimalist Version: Clean Sticky-Stacking Cards with Scroll Depth Scale
  if (document.documentElement.dataset.style === "minimal") {
    const stackHtml = activeProjects.map((p, idx) => {
      const meta = getStudioFileMeta(p, idx);
      const numStr = String(idx + 1).padStart(2, "0");
      const isFlagship = (p.id || "").toLowerCase().includes("tasksync");
      const imgSrc = (p.peekScreens && p.peekScreens.length > 0)
        ? p.peekScreens[0].src
        : (p.image_url || p.image);
      const shortTags = (p.tags || []).slice(0, 3);
      const protoLink = isFlagship ? `
        <a href="tasksync-prototype.html" target="_blank" class="msc-btn msc-btn-ghost" onclick="event.stopPropagation();" title="Mở bản mẫu tương tác 20 màn hình">
          <span>Prototype</span>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
        </a>
      ` : "";

      return `
        <article class="min-stack-card" style="--stack-i: ${idx};" data-project-id="${p.id}">
          <div class="msc-head">
            <span class="msc-index">${numStr}</span>
            <div class="msc-actions">
              ${protoLink}
              <button type="button" class="msc-btn msc-btn-primary" onclick="openProjectModal('${p.id}', event)">
                <span>View Case Study</span>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </button>
            </div>
          </div>

          <div class="msc-body">
            <div class="msc-info">
              <div class="msc-meta-row">
                <span class="msc-cat-pill">${meta.badge || p.category || "CASE STUDY"}</span>
                <span class="msc-year">${p.year || "2025"}</span>
              </div>
              <h3 class="msc-title" onclick="openProjectModal('${p.id}', event)">${p.title}</h3>
              <p class="msc-desc">${p.summary || ""}</p>
              <div class="msc-tags">
                ${shortTags.map(t => `<span class="msc-tag">${t}</span>`).join("")}
              </div>
            </div>

            <div class="msc-media" onclick="openProjectModal('${p.id}', event)" title="Xem chi tiết Case Study">
              <img src="${imgSrc}" alt="${p.title}" class="msc-img" loading="lazy" decoding="async">
            </div>
          </div>
        </article>
      `;
    }).join("");

    container.innerHTML = `<div class="min-stack-list">${stackHtml}</div>`;
    initMinimalProjectStack();
    return;
  }

  const cardsHtml = activeProjects.map((p, idx) => {
    const meta = getStudioFileMeta(p, idx);
    const numStr = String(idx + 1).padStart(2, "0");
    const isFlagship = (p.id || "").toLowerCase().includes("tasksync");
    const isReversed = idx % 2 === 1;

    const screens = (p.peekScreens && p.peekScreens.length > 0)
      ? p.peekScreens
      : [{ label: "Overview", src: p.image_url || p.image, tag: "MAIN VIEW", desc: p.title }];
    const activeScreen = screens[0];

    const screenTabsHtml = screens.length > 1 ? `
      <div class="pcard-screen-tabs" onclick="event.stopPropagation()">
        ${screens.map((s, si) => `
          <button type="button" class="pcard-tab-btn ${si === 0 ? "active" : ""}" onclick="switchProjectCardScreen('${p.id}', ${si}, this, event)">
            <span>${formatScreenLabel(s.label)}</span>
          </button>
        `).join("")}
      </div>
    ` : "";

    const metricsHtml = (p.metrics && p.metrics.length > 0) ? `
      <div class="pcard-metrics-row">
        ${p.metrics.map(m => `
          <div class="pcard-metric-box">
            <div class="pcard-metric-val">${m.val}</div>
            <div class="pcard-metric-lbl">${m.label}</div>
          </div>
        `).join("")}
      </div>
    ` : "";

    const tagsHtml = (p.tags && p.tags.length > 0) ? `
      <div class="pcard-tags-row">
        ${p.tags.map(t => `<span class="pcard-tag-pill">${t}</span>`).join("")}
      </div>
    ` : "";

    const protoBtnHtml = isFlagship ? `
      <a href="tasksync-prototype.html" target="_blank" class="pcard-cta-btn pcard-proto-btn" onclick="event.stopPropagation();" title="Mở bản mẫu tương tác 20 màn hình bấm thử được">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>
        <span>MỞ PROTOTYPE</span>
        <svg class="btn-arrow-svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17l10-10M7 7h10v10"/></svg>
      </a>
    ` : "";

    return `
      <article class="project-case-card ${isFlagship ? "is-flagship" : ""} ${isReversed ? "is-reversed" : ""}" id="project-card-${p.id}" style="--pcard-accent: ${meta.badgeBg};">
        <!-- Standalone Project Window Top Bar -->
        <div class="pcard-topbar">
          <div class="pcard-topbar-left">
            <span class="pcard-index-pill" style="background:${meta.badgeBg}; color:${meta.badgeColor};">${numStr}</span>
            <span class="pcard-slug">${meta.fileName}</span>
            ${isFlagship ? '<span class="pcard-flagship-pill">✦ FLAGSHIP</span>' : ""}
          </div>
          <div class="pcard-topbar-right">
            <span class="pcard-type-pill" style="background:${meta.badgeBg}; color:${meta.badgeColor};">${meta.badge}</span>
            <span class="pcard-year-pill">${p.year || "Shipped"}</span>
          </div>
        </div>

        <!-- 2-Column Showcase Body -->
        <div class="pcard-body">
          <!-- Visual Mockup Column -->
          <div class="pcard-visual-col">
            <div class="pcard-screen-frame" onclick="handleCardClick('${p.id}', event)" title="Click để mở chi tiết Case Study">
              <img id="pcard-img-${p.id}" src="${activeScreen.src}" alt="${activeScreen.label || p.title}" class="pcard-screen-img" loading="lazy" decoding="async">
              <span class="pcard-hover-hint" aria-hidden="true">
                <span>View Case Study</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17l10-10M7 7h10v10"/></svg>
              </span>
            </div>
            ${screenTabsHtml}
          </div>

          <!-- Project Story, Impact & CTAs Column -->
          <div class="pcard-info-col">
            <div class="pcard-meta-strip">
              <span class="pcard-meta-chip"><strong>CLIENT:</strong> ${p.client || "Client"}</span>
              <span class="pcard-meta-chip"><strong>ROLE:</strong> ${p.role || "Product Designer"}</span>
            </div>

            <h3 class="pcard-title" onclick="handleCardClick('${p.id}', event)">${p.title}</h3>
            <p class="pcard-summary">${p.summary}</p>

            ${metricsHtml}
            ${tagsHtml}

            <div class="pcard-actions">
              <button type="button" class="pcard-cta-btn pcard-primary-btn" onclick="handleCardClick('${p.id}', event)">
                <span>EXPLORE CASE STUDY</span>
                <svg class="btn-arrow-svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17l10-10M7 7h10v10"/></svg>
              </button>
              ${protoBtnHtml}
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");

  container.innerHTML = `<div class="project-showcase-list">${cardsHtml}</div>`;
  init3DParallaxTilt();
}

function initMinimalProjectStack() {
  const cards = Array.from(document.querySelectorAll(".min-stack-card"));
  if (!cards.length) return;

  // Per-card spring-lerped state for uniform 3D perspective staircase stacking
  // Keep card surface 100% opaque & top-anchored (y = 0) so every peeking strip has an exact 14px height
  // and strictly decreasing width (Card 01 < Card 02 < Card 03 < ... < active card)
  const STICKY_BASE = 92;
  const STICKY_STEP = 14;
  const SCALE_STEP = 0.028;
  const SLIDE_TRAVEL = 420;

  const state = cards.map(() => ({
    scale: 1,
    targetScale: 1
  }));

  let rafId = null;

  // Synchronize sticky margin-box bottoms so the moment the last card reaches its
  // staircase slot (top = 92 + 5*14 = 162px), ALL 6 cards unstick simultaneously as
  // one rigid locked pyramid — preventing the last card from ever sliding up over Cards 01–05!
  function syncStackEndLock() {
    const isMobile = window.innerWidth <= 820;
    if (isMobile) {
      cards.forEach((card) => {
        card.style.marginBottom = "";
      });
      return;
    }

    const lastIdx = cards.length - 1;
    const lastStickyBottom = STICKY_BASE + lastIdx * STICKY_STEP + cards[lastIdx].offsetHeight;

    for (let i = 0; i < cards.length; i++) {
      const myStickyBottom = STICKY_BASE + i * STICKY_STEP + cards[i].offsetHeight;
      const lockMargin = Math.max(0, lastStickyBottom - myStickyBottom);
      cards[i].style.marginBottom = `${lockMargin}px`;
    }
  }

  function computeTargets() {
    const isMobile = window.innerWidth <= 820;
    if (isMobile) {
      cards.forEach((card, i) => {
        state[i].scale = state[i].targetScale = 1;
        card.style.transform = "";
      });
      return false;
    }

    const tops = cards.map((c) => c.getBoundingClientRect().top);

    for (let i = 0; i < cards.length; i++) {
      let cumulativeDepth = 0;

      // Accumulate uniform overlap progress from every subsequent card j sliding over card i
      for (let j = i + 1; j < cards.length; j++) {
        const stickyTopJ = STICKY_BASE + j * STICKY_STEP;
        const dist = tops[j] - stickyTopJ;
        const p = Math.max(0, Math.min(1, 1 - dist / SLIDE_TRAVEL));
        // Smooth ease-out curve, identical across all underlying cards
        const eased = 1 - Math.pow(1 - p, 2);
        cumulativeDepth += eased;
      }

      // No premature clamp — supports all 6 cards so Card 01 is always strictly smaller than Card 02!
      state[i].targetScale = Math.max(0.75, 1 - cumulativeDepth * SCALE_STEP);
    }

    return true;
  }

  function animateLoop() {
    const active = computeTargets();
    if (!active) {
      rafId = null;
      return;
    }

    const LERP = 0.16;
    let stillMoving = false;

    for (let i = 0; i < cards.length; i++) {
      const s = state[i];
      s.scale += (s.targetScale - s.scale) * LERP;

      if (Math.abs(s.targetScale - s.scale) > 0.0003) {
        stillMoving = true;
      } else {
        s.scale = s.targetScale;
      }

      cards[i].style.transform = `translate3d(0, 0, 0) scale(${s.scale.toFixed(4)})`;
    }

    if (stillMoving) {
      rafId = requestAnimationFrame(animateLoop);
    } else {
      rafId = null;
    }
  }

  function triggerAnim() {
    if (!rafId) {
      rafId = requestAnimationFrame(animateLoop);
    }
  }

  window.addEventListener("scroll", triggerAnim, { passive: true });
  window.addEventListener("resize", () => {
    syncStackEndLock();
    triggerAnim();
  }, { passive: true });

  syncStackEndLock();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncStackEndLock);
  }
  triggerAnim();
}

window.switchProjectCardScreen = function(projectId, screenIndex, btn, event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }
  const p = activeProjects.find(item => item.id === projectId) || PROJECTS_DATA.find(item => item.id === projectId);
  if (!p) return;

  const screens = (p.peekScreens && p.peekScreens.length > 0)
    ? p.peekScreens
    : [{ src: p.image_url || p.image }];
  const s = screens[screenIndex];
  if (!s) return;

  const card = document.getElementById(`project-card-${projectId}`);
  if (card) {
    card.querySelectorAll(".pcard-tab-btn").forEach(b => b.classList.remove("active"));
  }
  if (btn) btn.classList.add("active");

  const img = document.getElementById(`pcard-img-${projectId}`);
  if (img) {
    img.style.opacity = "0";
    setTimeout(() => {
      img.src = s.src;
      img.alt = s.label || p.title;
      img.style.opacity = "1";
    }, 90);
  }
};

window.selectStudioProject = function(idx) {
  if (idx < 0 || idx >= activeProjects.length) return;
  currentStudioProjectIndex = idx;
  currentStudioScreenIndex = 0;

  // Update active file item in sidebar
  document.querySelectorAll(".studio-file-item").forEach((el, i) => {
    if (i === idx) {
      el.classList.add("active");
    } else {
      el.classList.remove("active");
    }
  });

  const p = activeProjects[idx];
  const meta = getStudioFileMeta(p, idx);

  // Update OS slug bar
  const slug = document.querySelector(".studio-os-slug");
  if (slug) {
    slug.textContent = `studio.exe // projects_explorer [${meta.fileName} active]`;
  }

  const vp = document.getElementById("studio-viewport");
  if (vp) {
    vp.classList.remove("studio-vp-animate-enter");
    vp.style.transition = "opacity 0.14s ease, transform 0.14s ease, filter 0.14s ease";
    vp.style.opacity = "0";
    vp.style.transform = "translateY(8px)";
    vp.style.filter = "blur(2px)";

    setTimeout(() => {
      vp.innerHTML = renderStudioViewportHtml(p);
      vp.style.transition = "none";
      vp.style.opacity = "1";
      vp.style.transform = "translateY(0)";
      vp.style.filter = "none";
      void vp.offsetWidth; // force reflow
      vp.classList.add("studio-vp-animate-enter");

      init3DParallaxTilt();
    }, 110);
  }
};

window.switchStudioScreen = function(screenIndex, btn, event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }
  currentStudioScreenIndex = screenIndex;
  document.querySelectorAll(".studio-tab-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");

  const p = activeProjects[currentStudioProjectIndex];
  if (!p) return;
  const screens = (p.peekScreens && p.peekScreens.length > 0)
    ? p.peekScreens
    : [{ src: p.image_url || p.image }];
  const s = screens[screenIndex];
  if (!s) return;

  const img = document.getElementById("studio-screen-img");
  if (img) {
    img.style.opacity = "0";
    setTimeout(() => {
      img.src = s.src;
      img.alt = s.label || p.title;
      img.style.opacity = "1";
    }, 100);
  }
};

let activeFullscreenProjectId = null;
let lastClickedCardElement = null;

function handleCardClick(id, event) {
  if (event) {
    event.stopPropagation();
  }
  openCaseStudyFullscreen(id, event);
}

/* 3D Parallax Mouse Tilt Animation */
function init3DParallaxTilt() {
  const stage = document.querySelector(".studio-screen-container");
  if (stage) {
    const img = stage.querySelector(".studio-screen-img");

    stage.addEventListener("mousemove", (e) => {
      const rect = stage.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;

      if (img) {
        img.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(1.025)`;
      }
    });

    stage.addEventListener("mouseleave", () => {
      if (img) {
        img.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) scale(1)";
      }
    });
  }

  const cards = document.querySelectorAll(".project-item");
  cards.forEach(card => {
    const object = card.querySelector(".media-interactive-object");
    if (!object) return;

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -5;
      const rotateY = ((x - centerX) / centerX) * 5;
      const shadowX = Math.round(-rotateY * 1.2 + 8);
      const shadowY = Math.round(rotateX * 1.2 + 8);
      object.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(1.025) translateY(-4px)`;
      object.style.boxShadow = `${shadowX}px ${shadowY}px 0px #000000`;
    });

    card.addEventListener("mouseleave", () => {
      object.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1) translateY(0px)";
      object.style.boxShadow = "";
    });
  });
}

/* ==========================================================================
   Interactive Screen Mouse Effects:
   1. Stardust & Sparkle Particle Engine (Canvas)
   2. Dual-Layer Neubrutalist Dynamic Cursor & Context Badge
   3. Subtle Magnetic Element Drift
   ========================================================================== */

/* High Performance Sparkle & Shape Cursor Trail */
function initCursorTrailEngine() {
  if (document.documentElement.dataset.style === "minimal") return;
  const canvas = document.getElementById("cursor-trail-canvas");
  if (!canvas) return;

  const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || window.matchMedia("(hover: none) and (pointer: coarse)").matches;
  if (isTouchDevice) {
    canvas.style.display = "none";
    return;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const PALETTE = ["#FFDE59", "#FF90E8", "#70E000", "#4CC9F0", "#FF914D", "#FFFFFF"];
  const SHAPES = ["star", "cross", "diamond", "dot"];

  let lastX = -100;
  let lastY = -100;
  let lastTime = performance.now();

  function spawnParticle(x, y, burst = false) {
    const angle = Math.random() * Math.PI * 2;
    const speed = burst ? Math.random() * 4 + 1.5 : Math.random() * 1.5 + 0.3;
    const size = burst ? Math.random() * 12 + 8 : Math.random() * 9 + 6;
    
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (burst ? 0.4 : 0.7), // gentle float upwards
      size,
      initialSize: size,
      color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
      rot: Math.random() * Math.PI,
      rotSpeed: (Math.random() - 0.5) * 0.15,
      alpha: 1,
      decay: burst ? Math.random() * 0.025 + 0.02 : Math.random() * 0.035 + 0.025
    });
  }

  // Draw 4-point sparkle star (✦)
  function drawSparkleStar(c, size) {
    c.beginPath();
    const half = size / 2;
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      const x1 = Math.cos(a) * half;
      const y1 = Math.sin(a) * half;
      const aNext = a + Math.PI / 4;
      const x2 = Math.cos(aNext) * (half * 0.28);
      const y2 = Math.sin(aNext) * (half * 0.28);
      if (i === 0) c.moveTo(x1, y1);
      else c.lineTo(x1, y1);
      c.lineTo(x2, y2);
    }
    c.closePath();
    c.fill();
    c.lineWidth = 1;
    c.strokeStyle = "#000000";
    c.stroke();
  }

  // Draw retro cross (+)
  function drawCross(c, size) {
    const w = size * 0.25;
    const h = size;
    c.fillRect(-w / 2, -h / 2, w, h);
    c.fillRect(-h / 2, -w / 2, h, w);
    c.lineWidth = 1;
    c.strokeStyle = "#000000";
    c.strokeRect(-w / 2, -h / 2, w, h);
    c.strokeRect(-h / 2, -w / 2, h, w);
  }

  // Draw diamond (◆)
  function drawDiamond(c, size) {
    c.beginPath();
    c.moveTo(0, -size / 2);
    c.lineTo(size / 2, 0);
    c.lineTo(0, size / 2);
    c.lineTo(-size / 2, 0);
    c.closePath();
    c.fill();
    c.lineWidth = 1;
    c.strokeStyle = "#000000";
    c.stroke();
  }

  let trailRafId = null;
  function ensureTrailLoop() {
    if (!trailRafId && particles.length > 0) {
      trailRafId = requestAnimationFrame(loop);
    }
  }

  // Mouse move event
  document.addEventListener("mousemove", (e) => {
    const x = e.clientX;
    const y = e.clientY;
    const dist = Math.hypot(x - lastX, y - lastY);
    const now = performance.now();
    const dt = now - lastTime || 16;
    const speed = dist / dt;

    if (dist > 8) {
      const count = Math.min(3, Math.floor(dist / 15) + 1);
      for (let i = 0; i < count; i++) {
        const factor = i / count;
        spawnParticle(lastX + (x - lastX) * factor, lastY + (y - lastY) * factor, speed > 1.2);
      }
      lastX = x;
      lastY = y;
      lastTime = now;
      ensureTrailLoop();
    }
  }, { passive: true });

  // Burst on click
  document.addEventListener("click", (e) => {
    for (let i = 0; i < 10; i++) {
      spawnParticle(e.clientX, e.clientY, true);
    }
    ensureTrailLoop();
  }, { passive: true });

  // Render loop (auto-pauses when idle with 0 particles)
  function loop() {
    ctx.clearRect(0, 0, width, height);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.rotSpeed;
      p.alpha -= p.decay;
      p.size = Math.max(0, p.initialSize * p.alpha);

      if (p.alpha <= 0 || p.size <= 0) {
        particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = p.color;

      if (p.shape === "star") {
        drawSparkleStar(ctx, p.size);
      } else if (p.shape === "cross") {
        drawCross(ctx, p.size);
      } else if (p.shape === "diamond") {
        drawDiamond(ctx, p.size);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = "#000000";
        ctx.stroke();
      }

      ctx.restore();
    }

    if (particles.length > 0 && !document.hidden) {
      trailRafId = requestAnimationFrame(loop);
    } else {
      trailRafId = null;
      if (particles.length === 0) ctx.clearRect(0, 0, width, height);
    }
  }
}

/* Dual-Layer Neubrutalist Dynamic Cursor & Context-Aware Floating Badge */
function initCustomCursorAndBadge() {
  if (document.documentElement.dataset.style === "minimal") return;
  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");
  const badge = document.getElementById("floating-badge");
  if (!dot || !ring || !badge) return;

  const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || window.matchMedia("(hover: none) and (pointer: coarse)").matches;
  if (isTouchDevice) {
    dot.style.display = "none";
    ring.style.display = "none";
    badge.style.display = "none";
    return;
  }

  let mouseX = -100, mouseY = -100;
  let ringX = -100, ringY = -100;
  let badgeX = -100, badgeY = -100;
  let idleTimer = null;

  function showCursor() {
    dot.style.opacity = "1";
    ring.style.opacity = "1";
  }

  function hideCursor() {
    dot.style.opacity = "0";
    ring.style.opacity = "0";
    badge.classList.remove("visible");
  }

  let cursorAnimRafId = null;

  function ensureCursorAnim() {
    if (!cursorAnimRafId) {
      cursorAnimRafId = requestAnimationFrame(animLoop);
    }
  }

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Instant dot movement
    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;

    // Ensure cursor is always visible when moving inside the window
    showCursor();
    ensureCursorAnim();

    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      if (!badge.classList.contains("explore") && !badge.classList.contains("pop")) {
        badge.classList.remove("visible");
      }
    }, 1800);
  }, { passive: true });

  document.addEventListener("mouseenter", showCursor);

  document.addEventListener("mouseleave", hideCursor);

  // Restore cursor when switching back to this tab
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      hideCursor();
    }
  });

  window.addEventListener("blur", hideCursor);

  window.addEventListener("focus", () => {
    // When window re-gains focus, cursor will show as soon as user moves mouse
  });

  document.addEventListener("mousedown", () => {
    ring.classList.add("clicking");
  });

  document.addEventListener("mouseup", () => {
    ring.classList.remove("clicking");
  });

  // Smooth spring lerp loop for outer ring and floating badge (auto-stops when settled)
  function animLoop() {
    const drx = mouseX - ringX;
    const dry = mouseY - ringY;
    const dbx = mouseX - badgeX;
    const dby = mouseY - badgeY;

    ringX += drx * 0.22;
    ringY += dry * 0.22;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;

    badgeX += dbx * 0.16;
    badgeY += dby * 0.16;
    badge.style.transform = `translate3d(${badgeX + 18}px, ${badgeY + 18}px, 0)`;

    if (Math.abs(drx) > 0.2 || Math.abs(dry) > 0.2 || Math.abs(dbx) > 0.2 || Math.abs(dby) > 0.2) {
      cursorAnimRafId = requestAnimationFrame(animLoop);
    } else {
      cursorAnimRafId = null;
    }
  }

  // Context-aware hover detector
  document.addEventListener("mouseover", (e) => {
    const projectCard = e.target.closest(".project-item");
    const rotatingBadge = e.target.closest(".hero-rotating-badge");
    const themeBtn = e.target.closest("#theme-toggle");
    const sayHiBtn = e.target.closest(".btn-say-hi, a[href='#resume']");
    const heroTab = e.target.closest(".hero-tab-btn, .hero-num-tab, .hero-arrow-btn");
    const moodDot = e.target.closest(".mood-dot");
    const generalInteractive = e.target.closest("button, a, input, textarea, .nav-brand");

    if (projectCard) {
      ring.classList.add("active-hover");
      badge.className = "floating-cursor-badge visible explore";
      badge.innerHTML = 'EXPLORE CASE <svg class="btn-arrow-svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17l10-10M7 7h10v10"/></svg>';
    } else if (rotatingBadge) {
      ring.classList.add("active-hover");
      badge.className = "floating-cursor-badge visible pop";
      badge.innerHTML = "POP CONFETTI! ✦";
    } else if (themeBtn) {
      ring.classList.add("active-hover");
      badge.className = "floating-cursor-badge visible";
      badge.innerHTML = 'SWITCH THEME <svg class="pill-icon-svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
    } else if (sayHiBtn) {
      ring.classList.add("active-hover");
      badge.className = "floating-cursor-badge visible interactive";
      badge.innerHTML = 'SAY HELLO <svg class="pill-icon-svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>';
    } else if (heroTab) {
      ring.classList.add("active-hover");
      badge.className = "floating-cursor-badge visible interactive";
      badge.innerHTML = "CLICK TO READ ✦";
    } else if (moodDot) {
      ring.classList.add("active-hover");
      badge.className = "floating-cursor-badge visible";
      badge.innerHTML = 'CHANGE MOOD <svg class="pill-icon-svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.563-2.512 5.563-5.563C22 6.5 17.5 2 12 2Z"/></svg>';
    } else if (generalInteractive) {
      ring.classList.add("active-hover");
      badge.classList.remove("visible");
    } else {
      ring.classList.remove("active-hover");
      badge.classList.remove("visible", "explore", "pop", "interactive");
    }
  });
}

/* Subtle Magnetic Float on Key Neubrutalist Elements */
function initMagneticElements() {
  const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || window.matchMedia("(hover: none) and (pointer: coarse)").matches;
  if (isTouchDevice) return;

  const magnets = document.querySelectorAll(".hero-rotating-badge, .btn-say-hi");
  magnets.forEach(el => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * 0.22}px, ${y * 0.22}px)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
}

/* Compose starter rich doc layout if project has no custom content yet */
function getStarterDocContent(p) {
  const firstTag = (p.tags && p.tags[0]) || 'CASE STUDY ✦';
  return `
    <div class="doc-callout">
      <span class="doc-badge">${firstTag}</span>
      <h1 style="margin: 12px 0 8px; font-size: 28px; line-height: 1.2;">${p.title}</h1>
      <p style="margin: 0; font-size: 16px; color: var(--text-muted);">${p.summary || ''}</p>
    </div>

    ${p.image ? `
      <div class="doc-img-block">
        <img src="${p.image}" alt="${p.title}" class="doc-img" style="width: 100%;">
        <div class="doc-caption">Visual Showcase ∙ ${p.client || 'Project'}</div>
      </div>
    ` : ''}

    <div class="doc-grid-2">
      <div class="doc-grid-col">
        <h3>The Challenge</h3>
        <p>${p.challenge || p.overview || 'Mô tả thách thức và bối cảnh dự án...'}</p>
      </div>
      <div class="doc-grid-col">
        <h3>The Solution & Impact</h3>
        <p>${p.solution || 'Chi tiết các giải pháp thiết kế và tác động đạt được...'}</p>
      </div>
    </div>
  `;
}

/* ==========================================================================
   Full-Screen All Projects Archive & Rectangular Cards Engine
   ========================================================================== */
let lastClickedAllProjectsTrigger = null;

function renderAllProjectsGrid() {
  const grid = document.getElementById("all-projects-grid");
  if (!grid) return;

  const statusThemes = {
    tasksync: { text: "LIVE SHIPPED", bg: "var(--tech-cyan-soft, var(--neo-cyan))", ink: "var(--tech-cyan-ink, #0F766E)" },
    explora: { text: "BIOTECH ROI", bg: "var(--tech-blue-soft, var(--neo-yellow))", ink: "var(--tech-blue-ink, #434EB3)" },
    miraai: { text: "AI WEARABLE", bg: "var(--tech-indigo-soft, var(--neo-pink))", ink: "var(--tech-indigo-ink, #5B4EE0)" },
    manage: { text: "FIELD COMMISSIONING", bg: "var(--tech-mint-soft, var(--neo-green))", ink: "var(--tech-mint-ink, #047857)" },
    "ai-insurance-claims": { text: "B2B PROTOTYPE", bg: "var(--tech-rose-soft, var(--neo-orange))", ink: "var(--tech-rose-ink, #BE123C)" },
    "ai-consumer-research": { text: "AI SPECIMEN", bg: "var(--tech-indigo-soft, var(--neo-purple))", ink: "var(--tech-indigo-ink, #5B4EE0)" }
  };

  grid.innerHTML = PROJECTS_DATA.map((p, idx) => {
    const num = String(idx + 1).padStart(2, "0");
    const theme = statusThemes[p.id] || { text: "CASE STUDY", bg: "var(--tech-blue-soft, var(--neo-yellow))", ink: "var(--tech-blue-ink, #434EB3)" };
    const imgSrc = p.image_url || p.image || "assets/tasksync/tasksync-cover.webp";

    const metricsHtml = (p.metrics && p.metrics.length) ? `
      <div class="rect-metrics-row">
        ${p.metrics.slice(0, 3).map(m => `
          <div class="rect-metric-item">
            <span class="rect-metric-val">${m.val}</span>
            <span class="rect-metric-lbl">${m.label}</span>
          </div>
        `).join("")}
      </div>
    ` : "";

    const tagsHtml = (p.tags && p.tags.length) ? `
      <div class="rect-tags-list">
        ${p.tags.slice(0, 3).map(t => `<span class="rect-tag-pill">${t}</span>`).join("")}
      </div>
    ` : "";

    return `
      <article class="rect-project-card" id="rect-card-${p.id}" onclick="handleRectCardClick('${p.id}', event)">
        <div class="rect-card-os-bar">
          <div class="window-dots">
            <span class="dot dot-red"></span>
            <span class="dot dot-yellow"></span>
            <span class="dot dot-green"></span>
          </div>
          <div class="rect-card-meta-tags">
            <span class="rect-num-tag">#${num}</span>
            <span class="rect-status-pill" style="background:${theme.bg}; color:${theme.ink};">${theme.text}</span>
          </div>
        </div>

        <div class="rect-card-media-box">
          <img src="${imgSrc}" alt="${p.title}" loading="lazy" decoding="async">
          <div class="rect-media-overlay">
            <span class="rect-client-badge">${p.client || 'Featured Work'}</span>
            <span class="rect-hover-hint">Xem chi tiết ↗</span>
          </div>
        </div>

        <div class="rect-card-body">
          ${tagsHtml}
          <h3 class="rect-card-title">${p.title}</h3>
          <p class="rect-card-summary">${p.summary || p.overview || ""}</p>
          ${metricsHtml}

          <div class="rect-card-footer">
            <span class="rect-card-role-year">${p.role || 'Product Designer'} ∙ ${p.year || 'Shipped'}</span>
            <button type="button" class="rect-card-cta-btn" onclick="event.stopPropagation(); handleRectCardClick('${p.id}', event)">
              <span>Xem Case Study</span>
              <svg class="btn-arrow-svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17l10-10M7 7h10v10"/></svg>
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function openAllProjectsView(event) {
  if (event) {
    event.stopPropagation();
  }

  const fullscreen = document.getElementById("all-projects-fullscreen");
  const scrollWrap = document.getElementById("all-projects-scroll-wrap");
  if (!fullscreen) return;

  renderAllProjectsGrid();

  let originX = window.innerWidth / 2;
  let originY = window.innerHeight / 2;

  let btn = null;
  if (event && event.target) {
    btn = event.target.closest('#work-count-badge') || event.target.closest('button');
  }
  if (!btn) {
    btn = document.getElementById("work-count-badge");
  }

  if (btn) {
    lastClickedAllProjectsTrigger = btn;
    const rect = btn.getBoundingClientRect();
    originX = rect.left + rect.width / 2;
    originY = rect.top + rect.height / 2;
  }

  fullscreen.style.transformOrigin = `${originX}px ${originY}px`;
  fullscreen.style.visibility = 'visible';
  fullscreen.style.transition = "none";
  fullscreen.classList.remove("is-open");
  fullscreen.style.transform = "scale(0.2)";
  fullscreen.style.opacity = "0";

  if (scrollWrap) scrollWrap.scrollTop = 0;
  void fullscreen.offsetWidth;

  fullscreen.style.transition = "transform 0.44s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.28s ease";
  fullscreen.classList.add("is-open");
  fullscreen.style.transform = "scale(1) translate3d(0, 0, 0)";
  fullscreen.style.opacity = "1";

  document.body.classList.add("in-all-projects-mode");
  document.body.style.overflow = "hidden";

  fireConfetti(event);
}

function closeAllProjectsView(event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }

  const fullscreen = document.getElementById("all-projects-fullscreen");
  if (!fullscreen || !fullscreen.classList.contains("is-open")) return;

  if (lastClickedAllProjectsTrigger) {
    const rect = lastClickedAllProjectsTrigger.getBoundingClientRect();
    fullscreen.style.transformOrigin = `${rect.left + rect.width / 2}px ${rect.top + rect.height / 2}px`;
  }

  fullscreen.style.transition = "transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.26s ease";
  fullscreen.style.transform = "scale(0.2)";
  fullscreen.style.opacity = "0";
  fullscreen.classList.remove("is-open");

  document.body.classList.remove("in-all-projects-mode");
  document.body.style.overflow = "";

  setTimeout(() => {
    if (!fullscreen.classList.contains("is-open")) {
      fullscreen.style.visibility = "hidden";
    }
  }, 360);
}

function handleRectCardClick(id, event) {
  if (event) {
    event.stopPropagation();
  }
  openCaseStudyFullscreen(id, event);
}

/* ==========================================================================
   Project Case Study Detail Popup Modal (Sample Template UI)
   ========================================================================== */
function getProjectStatusMeta(id) {
  const statusThemes = {
    tasksync: { text: "LIVE SHIPPED", bg: "var(--tech-cyan-soft, #E6F7F5)", ink: "var(--tech-cyan-ink, #0F766E)" },
    explora: { text: "BIOTECH ROI", bg: "var(--tech-blue-soft, #EEF0FD)", ink: "var(--tech-blue-ink, #434EB3)" },
    miraai: { text: "AI WEARABLE", bg: "var(--tech-indigo-soft, #F1EFFE)", ink: "var(--tech-indigo-ink, #5B4EE0)" },
    manage: { text: "FIELD COMMISSIONING", bg: "var(--tech-mint-soft, #E7F9F1)", ink: "var(--tech-mint-ink, #047857)" },
    "ai-insurance-claims": { text: "B2B PROTOTYPE", bg: "var(--tech-rose-soft, #FFF0F3)", ink: "var(--tech-rose-ink, #BE123C)" },
    "ai-consumer-research": { text: "AI SPECIMEN", bg: "var(--tech-indigo-soft, #F1EFFE)", ink: "var(--tech-indigo-ink, #5B4EE0)" }
  };
  return statusThemes[id] || { text: "CASE STUDY", bg: "var(--tech-blue-soft, #EEF0FD)", ink: "var(--tech-blue-ink, #434EB3)" };
}

function buildProjectPopupContent(p, idx) {
  const imgSrc = p.image_url || p.image || "assets/tasksync/tasksync-cover.webp";
  const tags = (p.tags && p.tags.length) ? p.tags : ["Product Design", "UI/UX", "Business Analysis"];
  const metrics = (p.metrics && p.metrics.length) ? p.metrics.slice(0, 3) : [
    { val: "+42%", label: "Tăng tốc độ hoàn thành tác vụ chính" },
    { val: "2.5×", label: "Rút ngắn thời gian dựng & duyệt luồng" },
    { val: "98%", label: "Độ đồng nhất UI theo Design System" }
  ];

  const galleryItems = (p.gallery && p.gallery.length >= 2) ? p.gallery.slice(0, 2) : [
    { src: imgSrc, tag: "FLOW 01 · OVERVIEW", label: "Màn hình tổng quan & Điều hướng chính", desc: "Sample layout thể hiện cấu trúc thông tin, hệ thống thẻ và phân cấp hành động chính cho người dùng." },
    { src: imgSrc, tag: "FLOW 02 · CORE WORKFLOW", label: "Luồng thao tác nghiệp vụ cốt lõi", desc: "Sample layout minh họa quy trình xử lý tác vụ theo từng bước giúp giảm ma sát và hạn chế sai sót." }
  ];

  return `
    <div class="pd-hero">
      <div class="pd-tags-row">
        <span class="pd-sample-pill">✦ SAMPLE CASE STUDY UI</span>
        ${tags.map(t => `<span class="pd-tag-chip">${t}</span>`).join("")}
      </div>
      <h2 class="pd-title" id="pd-modal-title">${p.title}</h2>
      <p class="pd-summary">${p.summary || p.overview || "Bản mẫu giao diện chi tiết dự án — nội dung sẽ được cập nhật đầy đủ theo case study thực tế."}</p>
    </div>

    <div class="pd-hero-media">
      <img src="${imgSrc}" alt="${p.title}">
    </div>

    <div class="pd-meta-grid">
      <div class="pd-meta-card">
        <span class="pd-meta-label">Vai trò</span>
        <span class="pd-meta-val">${p.role || "Product Designer & BA"}</span>
      </div>
      <div class="pd-meta-card">
        <span class="pd-meta-label">Thời gian</span>
        <span class="pd-meta-val">${p.year || "2025"} · Sample</span>
      </div>
      <div class="pd-meta-card">
        <span class="pd-meta-label">Khách hàng / Domain</span>
        <span class="pd-meta-val">${p.client || "Enterprise Product"}</span>
      </div>
      <div class="pd-meta-card">
        <span class="pd-meta-label">Công cụ</span>
        <span class="pd-meta-val">Figma · Claude Code</span>
      </div>
    </div>

    <div class="pd-metrics-grid">
      ${metrics.map(m => `
        <div class="pd-metric-card">
          <span class="pd-metric-val">${m.val}</span>
          <span class="pd-metric-lbl">${m.label}</span>
        </div>
      `).join("")}
    </div>

    <section class="pd-sec">
      <div class="pd-sec-head">
        <span class="pd-sec-num">01</span>
        <h3 class="pd-sec-title">Bài toán &amp; Định hướng giải pháp</h3>
      </div>
      <div class="pd-two-col">
        <div class="pd-info-card">
          <div class="pd-info-head">
            <span class="pd-info-dot" aria-hidden="true"></span>
            <span>Vấn đề hiện tại (Sample)</span>
          </div>
          <ul class="pd-bullet-list">
            <li>Quy trình thao tác rời rạc giữa nhiều màn hình khiến người dùng tốn thời gian tìm kiếm và đối chiếu dữ liệu.</li>
            <li>Yêu cầu nghiệp vụ phức tạp chưa được chuẩn hóa thành luồng trực quan cho đội ngũ vận hành mới.</li>
            <li>Thiếu hệ thống component đồng nhất gây chậm tiến độ handoff và nghiệm thu với Developer.</li>
          </ul>
        </div>
        <div class="pd-info-card is-solution">
          <div class="pd-info-head">
            <span class="pd-info-dot" aria-hidden="true"></span>
            <span>Giải pháp đề xuất (Sample)</span>
          </div>
          <ul class="pd-bullet-list">
            <li>Phân tích nghiệp vụ cùng stakeholder &amp; sales để rút gọn luồng xử lý xuống các bước trọng tâm.</li>
            <li>Thiết kế lại kiến trúc thông tin, wireframe và giao diện Web/Mobile ưu tiên tốc độ quét mắt.</li>
            <li>Dựng prototype tương tác kết hợp AI hỗ trợ kiểm chứng sớm trước khi đưa vào phát triển.</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="pd-sec">
      <div class="pd-sec-head">
        <span class="pd-sec-num">02</span>
        <h3 class="pd-sec-title">Quy trình thực hiện</h3>
      </div>
      <div class="pd-process-grid">
        <div class="pd-process-step">
          <span class="pd-step-badge">STEP 01</span>
          <div class="pd-step-title">Khám phá &amp; BA</div>
          <div class="pd-step-desc">Làm rõ bài toán kinh doanh, thu thập yêu cầu và xác định phạm vi tính năng cốt lõi.</div>
        </div>
        <div class="pd-process-step">
          <span class="pd-step-badge">STEP 02</span>
          <div class="pd-step-title">User Flow &amp; IA</div>
          <div class="pd-step-desc">Cấu trúc luồng người dùng, sơ đồ màn hình và xử lý các edge-case nghiệp vụ.</div>
        </div>
        <div class="pd-process-step">
          <span class="pd-step-badge">STEP 03</span>
          <div class="pd-step-title">UI &amp; System</div>
          <div class="pd-step-desc">Hoàn thiện giao diện High-Fidelity, Design System và tài liệu đặc tả trên Figma.</div>
        </div>
        <div class="pd-process-step">
          <span class="pd-step-badge">STEP 04</span>
          <div class="pd-step-title">Prototype &amp; QA</div>
          <div class="pd-step-desc">Dựng prototype tương tác, đồng hành cùng dev và nghiệm thu chất lượng triển khai.</div>
        </div>
      </div>
    </section>

    <section class="pd-sec">
      <div class="pd-sec-head">
        <span class="pd-sec-num">03</span>
        <h3 class="pd-sec-title">Điểm nhấn giao diện (Sample Showcase)</h3>
      </div>
      <div class="pd-gallery-grid">
        ${galleryItems.map((g, gIdx) => `
          <div class="pd-screen-card">
            <div class="pd-screen-visual">
              <img src="${g.src || imgSrc}" alt="${g.label || p.title}" loading="lazy">
              <span class="pd-screen-tag">${g.tag || `SCREEN 0${gIdx + 1}`}</span>
            </div>
            <div class="pd-screen-caption">
              <div class="pd-screen-title">${g.label || `Highlight 0${gIdx + 1}`}</div>
              <div class="pd-screen-desc">${g.desc || "Mô tả ngắn điểm nổi bật về trải nghiệm và luồng thao tác ở màn hình này."}</div>
            </div>
          </div>
        `).join("")}
      </div>
    </section>

    <section class="pd-sec">
      <div class="pd-sec-head">
        <span class="pd-sec-num">04</span>
        <h3 class="pd-sec-title">Kết quả &amp; Đóng góp (Sample)</h3>
      </div>
      <div class="pd-takeaways-card">
        <ul class="pd-bullet-list">
          <li>Đồng bộ trải nghiệm xuyên suốt giữa mục tiêu kinh doanh (Business), giao diện (Design) và khả năng triển khai kỹ thuật (Technology).</li>
          <li>Rút ngắn thời gian thống nhất yêu cầu với khách hàng và đội ngũ kỹ thuật thông qua prototype trực quan.</li>
          <li>Dễ dàng mở rộng thêm module mới nhờ nền tảng component và token chuẩn hóa ngay từ đầu.</li>
        </ul>
      </div>
    </section>
  `;
}

function openCaseStudyFullscreen(id, event) {
  if (event) {
    event.stopPropagation();
  }
  const list = (activeProjects && activeProjects.length) ? activeProjects : PROJECTS_DATA;
  const idx = list.findIndex(item => item.id === id);
  const p = idx >= 0 ? list[idx] : PROJECTS_DATA.find(item => item.id === id);
  if (!p) return;

  const popup = document.getElementById("project-detail-popup");
  const headerMeta = document.getElementById("pd-header-meta");
  const headerCta = document.getElementById("pd-header-cta");
  const content = document.getElementById("pd-modal-content");
  const scrollBody = document.getElementById("pd-scroll-body");
  if (!popup || !content) return;

  activeFullscreenProjectId = p.id;

  const num = String((idx >= 0 ? idx : 0) + 1).padStart(2, "0");
  const status = getProjectStatusMeta(p.id);

  if (headerMeta) {
    headerMeta.innerHTML = `
      <span class="pd-index-pill">#${num} / ${String(list.length).padStart(2, "0")}</span>
      <span class="pd-status-badge" style="background:${status.bg}; color:${status.ink};">${status.text}</span>
      <span class="pd-header-sep" aria-hidden="true">·</span>
      <span class="pd-client-name">${p.client || "Featured Work"}</span>
    `;
  }

  if (headerCta) {
    const isTaskSync = p.id === "tasksync" || (p.title && p.title.toLowerCase().includes("tasksync"));
    headerCta.innerHTML = isTaskSync ? `
      <a href="tasksync-prototype.html" target="_blank" rel="noopener noreferrer" class="pd-proto-link">
        <span>Mở Prototype</span>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
      </a>
    ` : "";
  }

  content.innerHTML = buildProjectPopupContent(p, idx >= 0 ? idx : 0);
  if (scrollBody) scrollBody.scrollTop = 0;

  popup.classList.add("is-open");
  popup.setAttribute("aria-hidden", "false");
  document.body.classList.add("in-case-study-mode");
  document.body.style.overflow = "hidden";
}

function closeCaseStudyFullscreen(event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }

  const popup = document.getElementById("project-detail-popup");
  if (!popup || !popup.classList.contains("is-open")) return;

  popup.classList.remove("is-open");
  popup.setAttribute("aria-hidden", "true");
  document.body.classList.remove("in-case-study-mode");

  if (!document.body.classList.contains("in-all-projects-mode")) {
    document.body.style.overflow = "";
  } else {
    document.body.style.overflow = "hidden";
  }
}

function handleProjectPopupOverlayClick(event) {
  if (event && event.target && event.target.id === "project-detail-popup") {
    closeCaseStudyFullscreen(event);
  }
}

function navigateProjectPopup(delta, event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }
  const list = (activeProjects && activeProjects.length) ? activeProjects : PROJECTS_DATA;
  if (!list.length) return;
  const curIdx = list.findIndex(item => item.id === activeFullscreenProjectId);
  const nextIdx = ((curIdx >= 0 ? curIdx : 0) + delta + list.length) % list.length;
  openCaseStudyFullscreen(list[nextIdx].id);
}

// Backwards-compatible aliases
function openProjectModal(id, event) {
  openCaseStudyFullscreen(id, event);
}

function openCaseStudyModal(id, event) {
  openCaseStudyFullscreen(id, event);
}

function closeModal() {
  closeCaseStudyFullscreen();
}

function initModalEvents() {
  const brand = document.querySelector(".nav-brand");
  if (brand) {
    brand.addEventListener("click", (e) => {
      if (document.body.classList.contains("in-case-study-mode")) {
        e.preventDefault();
        closeCaseStudyFullscreen(e);
      } else if (document.body.classList.contains("in-all-projects-mode")) {
        e.preventDefault();
        closeAllProjectsView(e);
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    const popup = document.getElementById("project-detail-popup");
    const allView = document.getElementById("all-projects-fullscreen");
    if (e.key === "Escape") {
      if (popup && popup.classList.contains("is-open")) {
        closeCaseStudyFullscreen(e);
      } else if (allView && allView.classList.contains("is-open")) {
        closeAllProjectsView(e);
      }
      closeContactModal();
    } else if (popup && popup.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") navigateProjectPopup(-1, e);
      if (e.key === "ArrowRight") navigateProjectPopup(1, e);
    }
  });
}

/* ==========================================================================
   Contact / Say Hi Popup Modal & Email Submission Engine
   ========================================================================== */
function openContactModal(event) {
  if (event) event.preventDefault();
  const modal = document.getElementById("contact-modal");
  if (!modal) return;
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
  const nameInput = document.getElementById("contact-name");
  const msgInput = document.getElementById("contact-message");
  const gmailLink = document.getElementById("contact-direct-gmail");

  function updateGmailLink() {
    if (!gmailLink) return;
    const n = nameInput ? nameInput.value.trim() : "";
    const m = msgInput ? msgInput.value.trim() : "";
    const subject = encodeURIComponent(n ? `[Portfolio] Tin nhắn từ ${n}` : "[Portfolio] Liên hệ công việc");
    const body = encodeURIComponent(m ? `${m}\n\n---\nNgười gửi: ${n}` : "");
    gmailLink.href = `https://mail.google.com/mail/?view=cm&fs=1&to=thanhieu.work@gmail.com&su=${subject}&body=${body}`;
  }

  if (nameInput) {
    nameInput.addEventListener("input", updateGmailLink);
    setTimeout(() => nameInput.focus(), 150);
  }
  if (msgInput) {
    msgInput.addEventListener("input", updateGmailLink);
  }
  updateGmailLink();
}

function closeContactModal() {
  const modal = document.getElementById("contact-modal");
  if (!modal) return;
  modal.classList.remove("active");
  document.body.style.overflow = "";
}

function handleContactOverlayClick(event) {
  if (event.target && event.target.id === "contact-modal") {
    closeContactModal();
  }
}

// Cấu hình Web3Forms Access Key cho Thân Hiếu (thanhieu.work@gmail.com)
const WEB3FORMS_ACCESS_KEY = "4fb69466-138c-47ff-9493-df5b10220ffb";

async function handleContactSubmit(event) {
  event.preventDefault();
  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const msgInput = document.getElementById("contact-message");
  const submitBtn = document.getElementById("contact-submit-btn");
  const submitText = document.getElementById("submit-text");
  const statusEl = document.getElementById("contact-status");

  const name = nameInput ? nameInput.value.trim() : "";
  const email = emailInput ? emailInput.value.trim() : "";
  const message = msgInput ? msgInput.value.trim() : "";

  if (!name || !email || !message) return;

  submitBtn.disabled = true;
  submitText.innerText = "Đang gửi...";
  statusEl.className = "contact-status-msg hidden";

  try {
    // Nếu chưa cấu hình Access Key, tự động mở soạn thảo Gmail với đầy đủ nội dung điền sẵn
    if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === "YOUR_WEB3FORMS_ACCESS_KEY") {
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=thanhieu.work@gmail.com&su=${encodeURIComponent(`[Portfolio] Tin nhắn từ ${name}`)}&body=${encodeURIComponent(`${message}\n\n---\nNgười gửi: ${name}\nEmail: ${email}`)}`;
      window.open(gmailUrl, "_blank");
      
      statusEl.className = "contact-status-msg success";
      statusEl.innerHTML = `<svg class="ui-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m22 13-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 13"/><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m16 19 2 2 4-4"/></svg> Đã mở khung soạn thư Gmail gửi tới <strong>thanhieu.work@gmail.com</strong>! Bạn chỉ cần nhấn nút Gửi (Send) trên Gmail là xong.<br><small style="color:#222; font-size:11px; display:inline-block; margin-top:6px;">✦ Tip: Chỉ cần dán Access Key từ Web3Forms vào script.js để kích hoạt gửi ngầm 100%.</small>`;
      statusEl.classList.remove("hidden");
      document.getElementById("contact-form").reset();
      fireConfetti(event);
      return;
    }

    // Gửi ngầm qua API Web3Forms
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        name: name,
        email: email,
        message: message,
        from_name: `${name} (Portfolio)`,
        subject: `[Portfolio] Tin nhắn mới từ ${name}`
      })
    });

    const data = await response.json();
    if (data.success) {
      statusEl.className = "contact-status-msg success";
      statusEl.innerHTML = `<svg class="ui-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M3 5h4"/><path d="M19 17v4"/><path d="M17 19h4"/></svg> Cảm ơn bạn! Tin nhắn đã được gửi trực tiếp đến hộp thư thanhieu.work@gmail.com của Thân Hiếu. Mình sẽ phản hồi bạn sớm nhất!`;
      statusEl.classList.remove("hidden");
      document.getElementById("contact-form").reset();
      fireConfetti(event);
      setTimeout(() => {
        closeContactModal();
        statusEl.classList.add("hidden");
      }, 4500);
    } else {
      throw new Error(data.message || "Gửi không thành công");
    }
  } catch (error) {
    statusEl.className = "contact-status-msg warning";
    const mailtoUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=thanhieu.work@gmail.com&su=${encodeURIComponent(`[Portfolio] Tin nhắn từ ${name}`)}&body=${encodeURIComponent(`${message}\n\n---\nNgười gửi: ${name}\nEmail: ${email}`)}`;
    statusEl.innerHTML = `<svg class="ui-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg> Đang tạm ngưng kết nối nền. <a href="${mailtoUrl}" target="_blank" style="text-decoration:underline; font-weight:800; color:#000;">Bấm vào đây để mở và gửi ngay qua Gmail của bạn <svg class="btn-arrow-svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17l10-10M7 7h10v10"/></svg></a>`;
    statusEl.classList.remove("hidden");
  } finally {
    submitBtn.disabled = false;
    submitText.innerText = "Gửi tin nhắn ✦";
  }
}

/* Copy Email Toast with Confetti Burst */
function copyEmailToast(event) {
  const email = "thanhieu.work@gmail.com";
  navigator.clipboard.writeText(email).then(() => {
    showToast(`email copied: ${email} ✦`);
    fireConfetti(event);
  }).catch(() => {
    showToast(`email: ${email} ✦`);
    fireConfetti(event);
  });
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.innerText = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3500);
}

/* ==========================================================================
   Lightweight Neubrutalist Confetti Engine (Zero Dependencies)
   ========================================================================== */
let confettiParticles = [];
let confettiCtx = null;
let confettiAnimationId = null;

function initConfettiEngine() {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas) return;
  confettiCtx = canvas.getContext("2d");

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);
  resize();
}

function fireConfetti(event = null) {
  if (!confettiCtx) return;
  const colors = ["#FFDE59", "#FF90E8", "#70E000", "#4CC9F0", "#FF914D", "#FFFFFF", "#000000"];
  const startX = event && event.clientX ? event.clientX : window.innerWidth / 2;
  const startY = event && event.clientY ? event.clientY : window.innerHeight * 0.4;

  const count = 55;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * Math.random());
    const velocity = 5 + Math.random() * 9;
    confettiParticles.push({
      x: startX,
      y: startY,
      vx: Math.cos(angle) * velocity,
      vy: Math.sin(angle) * velocity - 3,
      size: 7 + Math.random() * 8,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 15,
      alpha: 1,
      decay: 0.015 + Math.random() * 0.02
    });
  }

  if (!confettiAnimationId) {
    animateConfetti();
  }
}

function animateConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  if (!canvas || !confettiCtx) return;

  confettiCtx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = confettiParticles.length - 1; i >= 0; i--) {
    const p = confettiParticles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.35; // gravity
    p.vx *= 0.98; // air resistance
    p.rotation += p.vRot;
    p.alpha -= p.decay;

    if (p.alpha <= 0 || p.y > canvas.height) {
      confettiParticles.splice(i, 1);
      continue;
    }

    confettiCtx.save();
    confettiCtx.globalAlpha = p.alpha;
    confettiCtx.translate(p.x, p.y);
    confettiCtx.rotate((p.rotation * Math.PI) / 180);
    confettiCtx.fillStyle = p.color;
    confettiCtx.strokeStyle = "#000000";
    confettiCtx.lineWidth = 1.5;
    confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
    confettiCtx.strokeRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
    confettiCtx.restore();
  }

  if (confettiParticles.length > 0) {
    confettiAnimationId = requestAnimationFrame(animateConfetti);
  } else {
    confettiAnimationId = null;
    confettiCtx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

/* ==========================================================================
   Flat & Minimalist Scroll-Reveal Choreography (Sections Below Hero)
   ========================================================================== */
function initMinimalScrollReveal() {
  if (document.documentElement.dataset.style !== "minimal") return;
  if (!("IntersectionObserver" in window)) return;

  const groups = [
    // Marquee divider
    { selector: ".marquee-section", variant: "", stagger: 0 },

    // Personal Profile (#cv)
    { selector: "#cv .cv-header-bar", variant: "", stagger: 0 },
    { selector: "#cv .profile-lanyard-wrap", variant: "min-reveal-left", stagger: 0, baseDelay: 40 },
    { selector: "#cv .profile-manifesto-card", variant: "min-reveal-right", stagger: 0, baseDelay: 100 },
    { selector: "#cv .profile-stamp-grid .profile-stamp", variant: "", stagger: 45, baseDelay: 140 },
    { selector: "#cv .profile-modules-row .profile-module-card", variant: "", stagger: 95, baseDelay: 80 },
    { selector: "#cv .career-stage-header", variant: "", stagger: 0 },
    { selector: "#cv .career-timeline-grid .career-step", variant: "", stagger: 90, baseDelay: 60 },

    // What I Do (#hero)
    { selector: "#hero .hero-header-bar", variant: "", stagger: 0 },
    { selector: "#hero .hero-card-stage", variant: "min-reveal-scale", stagger: 0, baseDelay: 80 },
    { selector: "#hero .hero-num-tabs .hero-num-tab", variant: "", stagger: 50, baseDelay: 120 },

    // Featured Projects (#work) — animate header & inner card blocks (keep .min-stack-card free for sticky spring physics)
    { selector: "#work .work-header-bar", variant: "", stagger: 0 },
    { selector: "#work .min-stack-card .msc-info", variant: "min-reveal-left", stagger: 0, baseDelay: 40 },
    { selector: "#work .min-stack-card .msc-media", variant: "min-reveal-scale", stagger: 0, baseDelay: 120 },

    // Footer (#story)
    { selector: "#story .mf-lead", variant: "", stagger: 0 },
    { selector: "#story .mf-bottom-bar", variant: "", stagger: 0, baseDelay: 120 }
  ];

  const targets = [];
  const vh = window.innerHeight || document.documentElement.clientHeight;

  groups.forEach(({ selector, variant, stagger = 0, baseDelay = 0 }) => {
    const nodes = document.querySelectorAll(selector);
    nodes.forEach((el, idx) => {
      if (el.dataset.minRevealed === "1") return;
      const rect = el.getBoundingClientRect();
      // If already in or above the current viewport on load, leave immediately visible
      if (rect.top < vh * 0.94 && rect.bottom > 0) {
        el.dataset.minRevealed = "1";
        return;
      }
      const delay = baseDelay + idx * stagger;
      el.classList.add("min-reveal");
      if (variant) el.classList.add(variant);
      el.style.setProperty("--reveal-delay", `${delay}ms`);
      el.dataset.revealDelayMs = String(delay);
      targets.push(el);
    });
  });

  if (!targets.length) return;

  const revealEl = (el) => {
    if (el.dataset.minRevealed === "1") return;
    el.dataset.minRevealed = "1";
    const delayMs = parseInt(el.dataset.revealDelayMs || "0", 10) || 0;
    requestAnimationFrame(() => {
      el.classList.add("is-revealed");
    });
    setTimeout(() => {
      el.classList.remove("min-reveal", "min-reveal-left", "min-reveal-right", "min-reveal-scale", "is-revealed");
      el.style.removeProperty("--reveal-delay");
      delete el.dataset.revealDelayMs;
    }, delayMs + 840);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        observer.unobserve(entry.target);
        revealEl(entry.target);
      }
    });
  }, {
    threshold: 0.01,
    rootMargin: "0px 0px -10px 0px"
  });

  targets.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   Flat & Minimalist Precision Cursor Effect (Spring Ring + Spotlight + Ripple)
   ========================================================================== */
function initMinimalCursorEffect() {
  if (document.documentElement.dataset.style !== "minimal") return;
  const isCoarseOnly = window.matchMedia && window.matchMedia("(hover: none) and (pointer: coarse)").matches;
  if (isCoarseOnly) return;

  const glow = document.createElement("div");
  glow.className = "min-cursor-glow";
  glow.setAttribute("aria-hidden", "true");

  const ring = document.createElement("div");
  ring.className = "min-cursor-ring";
  ring.setAttribute("aria-hidden", "true");
  ring.innerHTML = '<span class="min-cursor-label">View ↗</span>';

  document.body.appendChild(glow);
  document.body.appendChild(ring);

  let targetX = -200, targetY = -200;
  let ringX = -200, ringY = -200;
  let glowX = -200, glowY = -200;
  let rafId = null;
  let visible = false;

  const HOVER_SELECTOR = "a, button, .cover-char, .profile-stamp.is-action, .hero-num-tab, .msc-title, .profile-tool-tile, input, textarea";

  function tick() {
    ringX += (targetX - ringX) * 0.42;
    ringY += (targetY - ringY) * 0.42;
    glowX += (targetX - glowX) * 0.22;
    glowY += (targetY - glowY) * 0.22;

    ring.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0) translate(-50%, -50%)`;
    glow.style.transform = `translate3d(${glowX.toFixed(2)}px, ${glowY.toFixed(2)}px, 0) translate(-50%, -50%)`;

    const settled =
      Math.abs(targetX - ringX) < 0.15 &&
      Math.abs(targetY - ringY) < 0.15 &&
      Math.abs(targetX - glowX) < 0.3 &&
      Math.abs(targetY - glowY) < 0.3;

    if (!settled) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  }

  function kick() {
    if (!rafId) rafId = requestAnimationFrame(tick);
  }

  document.addEventListener("mousemove", (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    if (!visible) {
      ringX = glowX = targetX;
      ringY = glowY = targetY;
      visible = true;
      ring.classList.add("is-visible");
      glow.classList.add("is-visible");
    }

    const el = e.target;
    const isMedia = !!(el && el.closest && el.closest(".msc-media"));
    const isInteractive = !isMedia && !!(el && el.closest && el.closest(HOVER_SELECTOR));
    const isOnDark = !!(el && el.closest && el.closest(".min-footer"));

    ring.classList.toggle("is-view", isMedia);
    ring.classList.toggle("is-hover", isInteractive);
    ring.classList.toggle("is-on-dark", isOnDark);

    kick();
  }, { passive: true });

  document.addEventListener("mouseleave", () => {
    visible = false;
    ring.classList.remove("is-visible", "is-hover", "is-view", "is-down");
    glow.classList.remove("is-visible");
  });

  document.addEventListener("mousedown", (e) => {
    ring.classList.add("is-down");
    const ripple = document.createElement("span");
    ripple.className = "min-cursor-ripple";
    ripple.style.left = `${e.clientX}px`;
    ripple.style.top = `${e.clientY}px`;
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 580);
  });

  document.addEventListener("mouseup", () => {
    ring.classList.remove("is-down");
  });
}

/* ==========================================================================
   Footer Handwritten Signature SVG Stroke Animation (Scroll-Triggered + Replay)
   ========================================================================== */
function initFooterSignature() {
  const path = document.getElementById("mf-signature-path");
  const canvas = document.getElementById("mf-signature-replay");
  if (!path) return;

  const length = Math.ceil(path.getTotalLength());
  path.style.setProperty("--sig-len", String(length));
  path.style.strokeDasharray = `${length}`;
  path.style.strokeDashoffset = `${length}`;

  function startSignatureLoop() {
    if (canvas) canvas.classList.add("is-active");
    path.classList.add("is-drawing");
  }

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          observer.unobserve(entry.target);
          setTimeout(startSignatureLoop, 160);
        }
      });
    }, { threshold: 0.22 });
    observer.observe(canvas || path);
  } else {
    startSignatureLoop();
  }
}
