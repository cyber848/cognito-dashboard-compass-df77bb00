import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

export type TabKey = "notes" | "quiz" | "flashcards" | "exam-practice" | "past-papers";

export type CourseSubject = "physics" | "chemistry";

const SUBJECT_META: Record<CourseSubject, { title: string; image: string }> = {
  physics: {
    title: "Physics",
    image: "/site-assets/81e335f217f06df1-1510771883c1f8dd00f8a4704f36c554.png",
  },
  chemistry: {
    title: "Chemistry",
    image: "/site-assets/8657ec7a00a8dbed.png",
  },
};

function tabsFor(subject: CourseSubject): { key: TabKey; label: string; href: string }[] {
  const base = `/courses/alevel/${subject}/aqa`;
  return [
    { key: "notes", label: "Notes", href: `${base}/notes` },
    { key: "quiz", label: "Quiz", href: `${base}/quiz` },
    { key: "flashcards", label: "Flashcards", href: `${base}/flashcards` },
    { key: "exam-practice", label: "Exam Practice", href: `${base}/exam-practice/structured` },
    { key: "past-papers", label: "Past Papers", href: `${base}/past-papers/by-year` },
  ];
}

const TABS = tabsFor("physics");

const GEAR_ICON = (
  <svg className="h-8 w-8" width="34" height="34" viewBox="0 0 485 472" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M438.532 129.296C426.491 107.873 411.095 88.5891 393.035 72.1797L357.185 83.8459C352.08 85.5079 346.899 86.3608 341.783 86.481C338.75 86.5527 336.028 88.3556 334.68 91.0751L292.421 176.384C292.421 189.139 295.306 193.762 311.585 201.578L406.604 182.495C409.741 181.866 412.228 179.485 413 176.381C414.261 171.31 416.283 166.341 419.108 161.639L438.532 129.296Z" fill="#559BFE" />
    <path d="M402.792 229.59L324.201 244.614C321.865 287.153 281.079 316.507 237.665 315.205C196.524 313.97 162.791 280.812 160.896 239.696C158.802 194.198 195.069 156.652 240.106 156.652C245.96 156.652 253.407 151.528 258.9 152.732L295.307 73.5625C296.59 70.9725 296.306 67.8599 294.513 65.5935C291.108 61.2907 292.021 56.8259 290.006 51.4182L276.834 16.0739C264.88 14.1346 252.62 13.1094 240.119 13.1094C227.762 13.1094 215.64 14.1091 203.815 16.0057L190.577 51.328C180.441 78.3739 150.785 92.6221 123.337 83.6337L87.5133 71.9027C69.4223 88.281 53.9871 107.534 41.9082 128.934L61.2741 161.312C76.1002 186.1 68.7496 218.169 44.6081 234.025L13.1079 254.715C14.6451 279.767 20.2354 303.72 29.2341 325.93L66.6449 330.979C95.2684 334.844 115.758 360.584 113.103 389.346L109.637 426.893C129.46 440.802 151.604 451.62 175.374 458.665L202.646 432.567C223.513 412.597 256.413 412.627 277.244 432.635L304.468 458.785C328.253 451.782 350.415 441 370.263 427.129L366.864 389.578C364.262 360.812 384.799 335.109 413.429 331.297L450.848 326.316C459.89 304.118 465.521 280.175 467.104 255.128L435.642 234.382C430.956 231.291 430.205 232.825 426.83 228.683C425.082 226.538 422.264 225.579 419.551 226.123L402.792 229.59Z" fill="#559BFE" />
    <path d="M431.54 141.542C435.758 133.91 435.979 124.547 431.245 117.223C423.053 104.552 413.64 92.7451 403.166 81.9749C397.09 75.7277 387.922 73.8471 379.548 76.2536C370.697 78.7964 360.82 81.4658 353.388 83.4397C345.92 85.4228 339.436 90.0231 335.259 96.5237C321.751 117.549 292.01 165.186 292.421 176.386C292.995 192.029 299.546 197.839 311.585 201.58C321.835 204.765 376.354 188.129 400.948 180.291C408.709 177.816 415.081 172.332 418.873 165.122C422.453 158.318 427.165 149.457 431.54 141.542Z" stroke="#396AB4" strokeWidth="12.5862" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M335.45 241.552C327.757 242.955 322.392 249.532 320.523 257.126C311.798 292.573 276.475 316.369 237.665 315.205C196.524 313.97 162.791 280.812 160.896 239.696C158.802 194.198 195.069 156.652 240.106 156.652C246.234 156.652 252.185 154.788 254.943 149.317C263.34 132.658 279.385 100.145 288.699 81.2312C293.288 71.9134 293.633 61.1507 290.006 51.4182L280.822 26.7773C278.357 20.1602 272.536 15.3085 265.517 14.5245C257.179 13.5931 248.706 13.1094 240.119 13.1094C233.504 13.1094 226.955 13.3959 220.482 13.9533C210.136 14.8444 201.564 22.0106 197.92 31.7347L190.577 51.328C180.441 78.3739 150.785 92.6221 123.337 83.6337L103.459 77.1243C93.5994 73.8957 82.6587 76.1018 75.4994 83.6101C66.3643 93.1909 58.0582 103.569 50.6932 114.628C44.9387 123.268 45.1985 134.435 50.5275 143.345L61.2741 161.312C76.1002 186.1 68.7496 218.169 44.6081 234.025L27.1116 245.517C18.4512 251.205 13.3543 261.117 14.7448 271.385C16.55 284.716 19.5096 297.678 23.5202 310.17C26.6899 320.042 35.576 326.786 45.8519 328.173L66.6449 330.979C95.2684 334.844 115.758 360.584 113.103 389.346L111.177 410.207C110.225 420.526 114.797 430.691 123.695 436.003C135.026 442.767 146.995 448.572 159.49 453.309C169.185 456.985 179.996 454.241 187.488 447.074L202.646 432.567C223.513 412.597 256.413 412.627 277.244 432.635L287.055 442.06C297.824 452.402 313.432 456.462 327.221 450.742C336.427 446.922 345.326 442.516 353.875 437.571C364.279 431.55 369.594 419.742 368.51 407.771L366.864 389.578C364.262 360.812 384.799 335.109 413.429 331.297L436.222 328.262C445.266 327.059 453.081 321.135 455.964 312.479C460.729 298.167 464.109 283.225 465.948 267.809C466.881 259.989 463.049 252.454 456.475 248.119L435.642 234.382C429.307 230.203 422.166 226.576 414.682 227.84C395.164 231.138 356.851 237.651 335.45 241.552Z" stroke="#396AB4" strokeWidth="12.5862" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M373.628 157.304C385.637 157.304 395.374 147.568 395.374 135.559C395.374 123.548 385.637 113.812 373.628 113.812C361.618 113.812 351.883 123.548 351.883 135.559C351.883 147.568 361.618 157.304 373.628 157.304Z" fill="white" stroke="#396AB4" strokeWidth="10.544" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const WORDMARK = (
  <svg className="hidden md:block" width="76" height="14" viewBox="0 0 76.3212 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M76.309 6.65649C76.1172 2.76553 74.1443 0.409036 71.0754 0.354234C69.9519 0.326833 68.7737 0.847454 67.8146 1.80649C66.5542 3.03954 65.8417 4.82062 65.8417 6.8209C65.8417 10.6571 68.1434 13.5616 71.1576 13.5616C72.418 13.5616 73.6237 13.0136 74.5553 12.0271C75.7883 10.7393 76.4186 8.76638 76.309 6.65649ZM72.7742 10.3556C72.3084 10.8489 71.733 11.1229 71.1576 11.1229C69.3765 11.1229 68.3078 8.93079 68.3078 6.8209C68.3078 5.01243 69.0751 3.99858 69.5409 3.56017C70.0067 3.09435 70.5821 2.82034 71.0205 2.82034H71.0479C73.1852 2.84774 73.7607 4.98502 73.8703 6.7935C73.9525 8.24576 73.5415 9.53361 72.7742 10.3556Z" fill="var(--fill-0, var(--color-text-ink-primary))" />
    <path d="M65.0008 0.984466C64.672 0.436443 64.0144 0.217235 63.439 0.463844C62.5073 0.710454 56.1503 1.42288 55.1638 1.39548C54.561 1.28588 53.9582 1.66949 53.7938 2.27232C53.602 2.92995 53.9856 3.61497 54.6432 3.77938C54.7254 3.80678 54.835 3.83418 55.2186 3.83418C55.6845 3.83418 56.5613 3.80678 58.2602 3.61497C58.178 4.95763 58.1506 6.95791 58.1506 8.49238C58.1506 9.58842 58.178 10.5475 58.2054 11.2599C58.2602 12.3285 58.315 13.3424 59.3562 13.5616C59.4384 13.589 59.5206 13.589 59.6028 13.589C60.1782 13.589 60.6989 13.2054 60.8085 12.6299C60.8633 12.3285 60.8359 12.0545 60.7263 11.8079C60.5344 10.6571 60.5619 5.09464 60.7537 3.34096C63.987 2.95735 64.3158 2.76554 64.5076 2.65593C65.1104 2.32712 65.3296 1.58729 65.0008 0.984466Z" fill="var(--fill-0, var(--color-text-ink-primary))" />
    <path d="M51.9035 11.6983C51.6295 10.3008 51.4103 2.87514 51.6843 1.45028C51.8213 0.792656 51.3829 0.135028 50.7253 0.0254237C50.0403 -0.111582 49.41 0.326837 49.273 0.984464C49.0264 2.27232 49.136 6.40989 49.136 7.20452C49.3004 12.4107 49.6018 12.767 49.8484 13.0684C50.0951 13.3698 50.4513 13.5616 50.8349 13.5616C51.5199 13.5616 52.0679 13.0136 52.0679 12.3285C52.0679 12.0819 52.0131 11.8901 51.9035 11.6983Z" fill="var(--fill-0, var(--color-text-ink-primary))" />
    <path d="M46.2743 9.42401C46.1647 7.61554 45.7811 5.50565 45.5071 3.80678C45.3427 2.98474 45.2057 2.08051 45.1509 1.72429C45.2331 1.45028 45.2057 1.17627 45.0687 0.902259C44.7673 0.299434 44.0548 0.0254226 43.4246 0.326836C42.5478 0.765253 42.6848 1.72429 42.767 2.38192C42.8218 2.84774 42.9588 3.47797 43.0684 4.2178C43.3424 5.75226 44 9.47881 43.863 11.1229C42.6574 9.78023 40.5749 5.91667 39.6159 4.13559C39.0678 3.09435 38.5746 2.21751 38.191 1.55989C37.7526 0.792655 37.0675 -0.358193 35.9167 0.107627C35.0125 0.491242 34.9303 1.50508 34.8755 3.12175C34.8481 4.10819 34.8481 5.45085 34.8755 7.12232C34.9303 9.94463 35.0399 12.7669 35.0399 12.7944C35.0673 13.4794 35.6427 14 36.3277 13.9726C37.0127 13.9452 37.5334 13.3698 37.506 12.6847C37.369 10.0816 37.3142 7.20452 37.3142 5.03983C37.369 5.12203 37.3964 5.20424 37.4512 5.28644C40.5749 11.0955 42.3286 14 44.1918 14C44.3014 14 44.4111 13.9726 44.5481 13.9452C46.5757 13.589 46.3839 10.6571 46.2743 9.42401Z" fill="var(--fill-0, var(--color-text-ink-primary))" />
    <path d="M28.9322 2.60113C29.261 2.54633 29.5624 2.68333 29.7268 2.79294C29.809 3.31356 30.2474 3.75198 30.7955 3.80678C31.4531 3.88898 32.0833 3.39576 32.1655 2.73814C32.2203 2.16271 32.0011 1.58729 31.5353 1.12147C30.8229 0.409042 29.6994 0.025425 28.6582 0.16243C26.7127 0.38164 22.9587 3.23136 22.6847 7.23192C22.5477 8.90339 23.0957 10.5201 24.1918 11.7531C25.1782 12.8218 26.4935 13.5068 27.6717 13.5342C27.7265 13.5342 27.8087 13.5342 27.8635 13.5342C29.535 13.5342 30.7955 12.904 31.4805 11.6983C31.9463 10.8763 32.6313 8.46497 31.5079 7.61554C30.8503 7.14972 29.3158 6.7113 28.4938 7.12232C28.0553 7.36893 27.7813 7.80735 27.7813 8.30057C27.7813 8.95819 28.3294 9.50622 29.0144 9.50622C29.1788 9.50622 29.3158 9.47882 29.4528 9.42401C29.5076 9.45142 29.5898 9.45142 29.6446 9.45142C29.6172 9.78023 29.5076 10.2186 29.3432 10.4927C29.0966 10.9037 28.576 11.1229 27.7539 11.0955C27.3429 11.0681 26.6305 10.7667 26.0277 10.109C25.5618 9.58842 25.0412 8.71158 25.1234 7.42373C25.3426 4.60141 28.1924 2.68333 28.9322 2.60113Z" fill="var(--fill-0, var(--color-text-ink-primary))" />
    <path d="M20.9715 6.65649C20.7797 2.76553 18.8068 0.409036 15.7379 0.354234C14.6145 0.326833 13.4362 0.847454 12.4772 1.80649C11.2167 3.03954 10.5043 4.82062 10.5043 6.8209C10.5043 10.6571 12.806 13.5616 15.8201 13.5616C17.0806 13.5616 18.2862 13.0136 19.2179 12.0271C20.4509 10.7393 21.0811 8.76638 20.9715 6.65649ZM17.4368 10.3556C16.971 10.8489 16.3955 11.1229 15.8201 11.1229C14.039 11.1229 12.9704 8.93079 12.9704 6.8209C12.9704 5.01243 13.7376 3.99858 14.2034 3.56017C14.6693 3.09435 15.2447 2.82034 15.6831 2.82034H15.7105C17.8478 2.84774 18.4232 4.98502 18.5328 6.7935C18.615 8.24576 18.204 9.53361 17.4368 10.3556Z" fill="var(--fill-0, var(--color-text-ink-primary))" />
    <path d="M5.88697 2.60113C6.5172 2.54633 6.81861 2.68333 6.87341 2.73813C7.14742 3.31356 7.80505 3.58757 8.40788 3.36836C9.0381 3.14915 9.36692 2.43672 9.14771 1.80649C8.8737 1.09406 7.85985 -0.0567817 5.66776 0.162426C3.94149 0.299432 2.40703 1.31327 1.36579 2.98474C-0.0590734 5.31384 -0.415288 8.60197 0.51635 10.9859C0.954769 12.0819 1.88641 12.904 3.22906 13.315C3.91409 13.5616 4.70872 13.6438 5.47596 13.6438C6.4898 13.6438 7.47624 13.452 8.05166 13.0684C8.62709 12.6847 8.79149 11.9449 8.40788 11.3695C8.05166 10.7941 7.28443 10.6297 6.70901 11.0133C6.40759 11.1777 5.01014 11.3421 3.88669 10.9585C3.31127 10.7393 2.95505 10.4653 2.81805 10.0816C2.16042 8.43757 2.46183 5.94407 3.47567 4.3C4.1059 3.25875 4.92793 2.68333 5.88697 2.60113Z" fill="var(--fill-0, var(--color-text-ink-primary))" />
  </svg>
);

export function CoursePageChrome({
  activeTab,
  children,
  css,
  subject = "physics",
}: {
  activeTab: TabKey;
  children: ReactNode;
  css: string;
  subject?: CourseSubject;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const tabs = subject === "physics" ? TABS : tabsFor(subject);
  const meta = SUBJECT_META[subject];

  return (
    <>
      <style>{css}</style>
      <div hidden />
      <a className="skip-to-main-link" href="#main-content">Skip to main content</a>
      <div className="min-h-dvh bg-surface-paper-canvas">
        <nav
          className="z-40 flex h-[62px] items-center md:h-[72px] px-6 md:px-8 bg-surface-paper-canvas border-b-[0.5px] border-border-paper-subtle sticky top-0"
          aria-label="Main"
          data-marketing-nav=""
        >
          <div className="flex w-full items-center">
            <div className="flex min-w-0 items-center gap-8">
              <a className="flex items-center gap-[10px]" aria-label="Cognito home" href="/">
                <span data-nav-logo-icon="">{GEAR_ICON}</span>
                <span data-nav-logo-wordmark="">{WORDMARK}</span>
              </a>
              <div className="flex items-center gap-2">
                <a
                  className="hidden md:flex items-center rounded-sm font-semibold h-10 gap-[6px] cursor-pointer whitespace-nowrap shrink-0 leading-none px-3 marketing-text-link marketing-focus-ring text-text-ink-primary"
                  style={{ fontSize: "15px", fontWeight: "600" }}
                  href="/courses"
                >
                  Find my course
                </a>
                <nav className="hidden lg:flex items-center gap-2">
                  <a className="h-10 whitespace-nowrap shrink-0 rounded-sm px-3 leading-10 marketing-text-link marketing-focus-ring text-text-ink-primary" style={{ fontSize: "15px", fontWeight: "600" }} href="/blog">Blog</a>
                  <a className="h-10 whitespace-nowrap shrink-0 rounded-sm px-3 leading-10 marketing-text-link marketing-focus-ring text-text-ink-primary" style={{ fontSize: "15px", fontWeight: "600" }} href="/courses">Courses</a>
                  <a className="h-10 whitespace-nowrap shrink-0 rounded-sm px-3 leading-10 marketing-text-link marketing-focus-ring text-text-ink-primary" style={{ fontSize: "15px", fontWeight: "600" }} href="/faq">FAQ</a>
                  <a className="h-10 whitespace-nowrap shrink-0 rounded-sm px-3 leading-10 marketing-text-link marketing-focus-ring text-text-ink-primary" style={{ fontSize: "15px", fontWeight: "600" }} href="/schools">Schools</a>
                </nav>
              </div>
            </div>
            <div className="flex-1" />
            <div className="ml-auto flex shrink-0 items-center gap-3 md:gap-6">
              <div className="flex items-center gap-2">
                <a className="marketing-button-base marketing-text-link marketing-focus-ring flex h-10 items-center justify-center whitespace-nowrap shrink-0 leading-none font-bold text-text-ink-primary" style={{ fontSize: "15px", borderRadius: "8px", paddingLeft: "12px", paddingRight: "12px" }} href="/login">Sign in</a>
                <a className="marketing-button-base marketing-focus-ring flex h-10 items-center justify-center whitespace-nowrap shrink-0 leading-none font-bold" style={{ fontSize: "15px", backgroundColor: "white", color: "rgb(16, 24, 40)", border: "1.5px solid rgb(52, 64, 84)", boxShadow: "rgb(52, 64, 84) 0px 2px 0px 0px", borderRadius: "8px", paddingLeft: "12px", paddingRight: "12px" }} href="/register">Sign up</a>
              </div>
              <button
                className="-mr-2 cursor-pointer p-2 lg:hidden rounded-full hover:bg-overlay-black-default"
                type="button"
                aria-label="Open menu"
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen(o => !o)}
              >
                <svg className="text-text-ink-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 5h16" />
                  <path d="M4 12h16" />
                  <path d="M4 19h16" />
                </svg>
              </button>
            </div>
          </div>
        </nav>

        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-50 bg-white" style={{ paddingTop: "62px" }}>
            <div className="flex flex-col gap-2 p-6">
              <a className="text-lg font-semibold py-2 border-b border-border-paper-subtle" href="/courses" onClick={() => setMobileMenuOpen(false)}>Find my course</a>
              <a className="text-lg font-semibold py-2 border-b border-border-paper-subtle" href="/blog" onClick={() => setMobileMenuOpen(false)}>Blog</a>
              <a className="text-lg font-semibold py-2 border-b border-border-paper-subtle" href="/courses" onClick={() => setMobileMenuOpen(false)}>Courses</a>
              <a className="text-lg font-semibold py-2 border-b border-border-paper-subtle" href="/faq" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
              <a className="text-lg font-semibold py-2 border-b border-border-paper-subtle" href="/schools" onClick={() => setMobileMenuOpen(false)}>Schools</a>
              <a className="text-lg font-semibold py-2 border-b border-border-paper-subtle" href="/login" onClick={() => setMobileMenuOpen(false)}>Sign in</a>
              <a className="text-lg font-semibold py-2" href="/register" onClick={() => setMobileMenuOpen(false)}>Sign up</a>
            </div>
          </div>
        )}

        <main className="pb-20" id="main-content">
          <div className="mx-auto max-w-container pt-4 md:px-12 md:pt-10 xl:px-0">
            <div className="flex flex-col gap-6 px-6 md:px-0">
              <div className="relative" style={{ "--course-surface": "hsl(283.5 65% 98%)", "--course-border": "hsl(283.5 65% 80%)" } as CSSProperties}>
                <span className="whitespace-nowrap rounded-[6px] border-2 px-2.5 py-2 font-logo text-1 text-text-brand-bold rotate-[-0.858deg] absolute -top-3.5 left-4 z-10 max-w-[calc(100%_-_2rem)] truncate hidden md:block border-[var(--course-border)] bg-[var(--course-surface)] dark:border-border-paper-default dark:bg-surface-paper-raised">A-Level · AQA</span>
                <div className="course-hero-card course-hero-grid rounded-md border-2 shadow-paper">
                  <div className="flex items-center gap-2 py-4 pr-2 pl-5 md:py-6 md:pr-10 md:pl-6">
                    <div className="border-2 flex size-[90px] shrink-0 items-center justify-center md:border-none md:size-[120px]">
                      <img className="size-26 max-w-none object-contain md:size-30 [&]:max-w-none" style={{ color: "transparent" }} alt={meta.title} width="120" height="120" decoding="async" src={meta.image} />
                    </div>
                    <div className="flex min-w-0 flex-1 items-start gap-4">
                      <div className="flex min-w-0 flex-1 flex-col gap-3 md:gap-4">
                        <h1 className="truncate font-[family-name:var(--font-heading)] text-[26px] font-medium leading-[1.15] tracking-[-0.24px] text-text-brand-bold tablet:text-7 md:tracking-[-0.28px]">{meta.title}</h1>
                        <div className="flex min-w-0 items-start gap-2">
                          <p className="flex max-w-full items-center justify-start gap-1.5 rounded-round bg-overlay-black-default px-2 py-1.5 md:px-3 md:py-2.5 text-left text-[12px] font-semibold leading-none text-text-brand-bold md:text-[13px] md:hidden">
                            <span className="truncate md:hidden">A-Level · AQA</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="sticky top-[var(--course-tabs-top)] z-20 -mb-3 mt-5 bg-surface-paper-canvas py-3 md:static md:mt-10 md:mb-0 md:py-0">
              <div className="relative flex overflow-x-auto scrollbar-hide snap-x snap-mandatory md:overflow-x-visible pl-6 pr-6 scroll-pl-6 scroll-pr-6 md:pl-0 md:pr-0 md:scroll-pl-0 md:scroll-pr-0">
                <div className="contents" role="tablist" aria-label="Course activities">
                  {tabs.map(tab => (
                    <a
                      key={tab.key}
                      className={`group relative z-10 flex min-h-11 snap-start items-center justify-center whitespace-nowrap rounded-sm px-4 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-state-focus-ring ${activeTab === tab.key ? "font-bold text-text-brand-bold capitalize" : "font-semibold text-text-brand-bold capitalize"}`}
                      aria-selected={activeTab === tab.key}
                      href={activeTab === tab.key ? "#" : tab.href}
                      role="tab"
                      tabIndex={activeTab === tab.key ? 0 : -1}
                    >
                      <span className="relative inline-flex items-center justify-center">
                        <span className="invisible font-bold" aria-hidden="true">{tab.label}</span>
                        <span className="absolute inset-0 flex items-center justify-center">{tab.label}</span>
                      </span>
                      {activeTab === tab.key ? (
                        <div className="absolute inset-x-0 top-1/2 -z-10 h-8 -translate-y-1/2 rounded-sm bg-grey-200/80 dark:bg-surface-paper-emphasis" style={{ transform: "none", transformOrigin: "50% 50% 0px" } as CSSProperties} />
                      ) : (
                        <span className="absolute inset-x-0 top-1/2 -z-10 h-8 -translate-y-1/2 rounded-sm group-hover:bg-overlay-black-subtle" aria-hidden="true" />
                      )}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {children}
          </div>
        </main>
      </div>
    </>
  );
}
