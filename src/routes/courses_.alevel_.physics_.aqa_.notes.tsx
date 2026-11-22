import type { CSSProperties } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/courses.alevel.physics.aqa.notes.css?raw";

export const Route = createFileRoute("/courses_/alevel_/physics_/aqa_/notes")({
  head: () => ({ meta: [{ title: "A-Level Physics (AQA)" }] }),
  staticData: { importedDocument: { html: { "className": "nunito_1108b859-module__PeczNG__variable petrona_fa7dd870-module__6bMB2G__variable cognito2024_ab30ece5-module__G-MjoG__variable eb_garamond_f58e1592-module___-3Nkq__variable", "lang": "en", "style": { colorScheme: "light" } as import("react").CSSProperties }, body: { "className": "\x62g-surface-paper-canvas \x66ont-[\x66amily-name:\x76ar(\x2d-font-nunito)]" } } },
  component: Index,
});

function Index() {
  const [openMenu0, setOpenMenu0] = useState(null as string | null);
  const [openPanels, setOpenPanels] = useState<string[]>([]);
  const togglePanel = (id: string) => setOpenPanels(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);
  const ALL_PANELS = ["_R_1imh5fiv5ubt2ibatb_", "_R_2imh5fiv5ubt2ibatb_", "_R_3imh5fiv5ubt2ibatb_", "_R_4imh5fiv5ubt2ibatb_", "_R_5imh5fiv5ubt2ibatb_", "_R_6imh5fiv5ubt2ibatb_", "_R_1kmh5fiv5ubt2ibatb_", "_R_2kmh5fiv5ubt2ibatb_", "_R_3kmh5fiv5ubt2ibatb_", "_R_4kmh5fiv5ubt2ibatb_", "_R_5kmh5fiv5ubt2ibatb_", "_R_6kmh5fiv5ubt2ibatb_", "_R_57h5fiv5ubt2ibatb_-panel-0", "_R_57h5fiv5ubt2ibatb_-panel-1", "_R_57h5fiv5ubt2ibatb_-panel-2", "_R_57h5fiv5ubt2ibatb_-panel-3", "_R_57h5fiv5ubt2ibatb_-panel-4", "_R_57h5fiv5ubt2ibatb_-panel-5"];
  const menuRoot0 = useRef<Element | null>(null);
  useEffect(() => {
    if (!openMenu0) return;
    const closeOutside = (event: MouseEvent) => {
      if (event.target instanceof Node && ![menuRoot0.current].some(root => root?.contains(event.target as Node))) setOpenMenu0(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpenMenu0(null); };
    document.addEventListener("click", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => { document.removeEventListener("click", closeOutside); document.removeEventListener("keydown", closeOnEscape); };
  }, [openMenu0]);
  return (
    <>
      <style>{capturedCSS}</style>
      <div hidden />
      <a className="skip-to-main-link" href="#main-content">Skip to main content</a>
      <div className="min-h-dvh bg-surface-paper-canvas">
        <nav className={"z-40 flex h-[62px] items-center \x6dd:\x68-[\x372px] px-6 \x6dd:\x70x-8 bg-surface-paper-canvas \x62order-b-[\x30.\x35px] \x62order-border-paper-subtle sticky top-0"} aria-label="Main" data-marketing-nav="">
          <div className="flex w-full items-center">
            <div className="flex min-w-0 items-center gap-8">
              <a className="flex items-center gap-[10px]" aria-label="Cognito home" href="/">
                <span data-nav-logo-icon="">
                  <svg className="h-8 w-8" width="34" height="34" viewBox="0 0 485 472" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path d="M438.532 129.296C426.491 107.873 411.095 88.5891 393.035 72.1797L357.185 83.8459C352.08 85.5079 346.899 86.3608 341.783 86.481C338.75 86.5527 336.028 88.3556 334.68 91.0751L292.421 176.384C292.421 189.139 295.306 193.762 311.585 201.578L406.604 182.495C409.741 181.866 412.228 179.485 413 176.381C414.261 171.31 416.283 166.341 419.108 161.639L438.532 129.296Z" fill="#559BFE" />
                    <path d="M402.792 229.59L324.201 244.614C321.865 287.153 281.079 316.507 237.665 315.205C196.524 313.97 162.791 280.812 160.896 239.696C158.802 194.198 195.069 156.652 240.106 156.652C245.96 156.652 253.407 151.528 258.9 152.732L295.307 73.5625C296.59 70.9725 296.306 67.8599 294.513 65.5935C291.108 61.2907 292.021 56.8259 290.006 51.4182L276.834 16.0739C264.88 14.1346 252.62 13.1094 240.119 13.1094C227.762 13.1094 215.64 14.1091 203.815 16.0057L190.577 51.328C180.441 78.3739 150.785 92.6221 123.337 83.6337L87.5133 71.9027C69.4223 88.281 53.9871 107.534 41.9082 128.934L61.2741 161.312C76.1002 186.1 68.7496 218.169 44.6081 234.025L13.1079 254.715C14.6451 279.767 20.2354 303.72 29.2341 325.93L66.6449 330.979C95.2684 334.844 115.758 360.584 113.103 389.346L109.637 426.893C129.46 440.802 151.604 451.62 175.374 458.665L202.646 432.567C223.513 412.597 256.413 412.627 277.244 432.635L304.468 458.785C328.253 451.782 350.415 441 370.263 427.129L366.864 389.578C364.262 360.812 384.799 335.109 413.429 331.297L450.848 326.316C459.89 304.118 465.521 280.175 467.104 255.128L435.642 234.382C430.956 231.291 430.205 232.825 426.83 228.683C425.082 226.538 422.264 225.579 419.551 226.123L402.792 229.59Z" fill="#559BFE" />
                    <g style={{ mixBlendMode: "multiply" }}>
                      <path d="M455.085 246.698C446.397 239.287 437.095 232.447 426.143 228.813C414.946 225.1 403.002 225.674 391.492 227.271C378.271 229.106 365.138 231.754 351.996 234.076C341.289 235.969 328.087 236.326 321.527 246.404C316.008 254.884 314.845 266.127 310.302 275.244C305.494 284.892 299.3 293.719 291.503 301.19C275.426 316.594 252.073 325.264 229.893 320.645C208.549 316.2 188.214 303.235 173.821 287.024C159.539 270.936 152.188 250.139 154.697 228.632C157.193 207.239 168.885 187.495 186.077 174.631C195.485 167.591 206.294 162.527 217.638 159.536C223.681 157.942 229.745 157.043 235.973 156.617C241.976 156.208 247.728 155.761 252.595 151.837C257.772 147.661 260.355 141.268 263.262 135.475C266.602 128.814 269.943 122.152 273.283 115.492C280.358 101.387 287.431 87.2809 294.505 73.1749C299.056 64.1009 285.417 56.0835 280.849 65.192C269.306 88.2077 258.148 111.47 246.195 134.274C243.255 139.881 241.08 140.463 234.941 140.865C229.764 141.203 224.583 141.867 219.494 142.881C209.367 144.899 199.487 148.508 190.349 153.315C153.704 172.595 131.887 214.263 140.228 255.355C148.165 294.455 185.566 326.281 223.373 335.373C266.207 345.672 307.545 318.74 325.308 280.407C327.781 275.068 329.947 269.574 331.673 263.948C333.327 258.56 333.576 254.136 339.545 252.371C352.448 248.558 366.804 247.449 380.055 245.107C393.02 242.814 406.885 239.757 419.883 243.429C430.555 246.441 439.318 253.742 447.513 261.021C444.755 277.071 441.996 293.12 439.238 309.17C416.046 311.064 391.554 314.599 372.733 329.038C349.102 347.168 344.834 377.167 349.058 404.995C349.454 407.607 351.085 412.215 350.031 414.825C348.955 417.494 344.881 419.576 342.717 421.024C336.11 425.451 329.088 429.336 321.749 432.407C314.828 435.305 309.682 437.619 303.092 433.055C296.737 428.653 290.858 423.534 284.673 418.894C273.726 410.684 261.639 402.874 247.979 400.261C233.416 397.474 219.005 400.739 206.295 408.156C199.604 412.059 193.434 416.997 187.755 422.25C184.613 425.157 181.625 428.224 178.726 431.371C176.176 434.143 174.173 437.574 170.1 437.378C166.612 437.209 162.606 434.903 159.404 433.591C154.971 431.775 150.638 429.707 146.39 427.493C139.604 423.956 133.117 419.923 126.862 415.533C129.423 386.624 129.712 355.677 110.284 332.068C91.8674 309.685 61.3242 307.273 34.4193 306.335C24.2406 305.979 24.2533 321.794 34.4193 322.15C53.004 322.798 73.5648 323.393 89.4889 334.248C106.505 345.846 111.983 367.636 112.447 387.088C112.575 392.464 112.384 397.845 112.048 403.211C111.713 408.563 109.523 416.264 110.984 421.419C112.231 425.818 117.748 428.503 121.301 430.918C126.154 434.215 131.174 437.265 136.338 440.05C145.449 444.963 155.748 450.306 165.898 452.629C176.423 455.038 183.156 449.876 189.912 442.557C202.738 428.655 219.515 413.716 239.787 415.041C259.333 416.318 275.468 431.695 290.207 443.015C298.246 449.189 305.892 453.601 316.35 451.064C326.267 448.656 336.253 443.527 344.961 438.319C352.466 433.832 362.516 428.244 365.218 419.264C367.939 410.22 363.729 399.393 363.348 390.148C362.478 368.987 369.03 348.73 388.141 337.668C405.41 327.671 426.467 325.888 445.957 324.472C449.16 324.24 452.975 322.203 453.582 318.667C455.842 305.517 458.103 292.367 460.362 279.217C461.445 272.919 463.028 266.487 463.643 260.127C464.28 253.551 459.706 250.642 455.085 246.698Z" fill="#DEEDFF" />
                    </g>
                    <g style={{ mixBlendMode: "multiply" }}>
                      <path d="M426.613 124.485L399.17 161.511C397.515 163.746 395.823 166.905 393.363 168.323C390.68 169.871 386.867 170.136 383.907 170.814C376.35 172.549 368.792 174.282 361.237 176.018C354.099 177.655 346.963 179.294 339.825 180.932C335.141 182.007 326.503 185.958 322.283 183.361C318.929 181.296 316.66 177.301 313.394 174.967C309.292 172.036 304.889 171.041 299.96 172.285C290.186 174.752 293.693 195.35 303.396 193.183C314.506 206.948 331.538 199.049 347.808 195.316C356.205 193.389 364.6 191.462 372.997 189.535C380.612 187.786 388.502 186.47 395.975 184.189C402.198 182.289 405.964 178.676 409.777 173.609C420.037 159.968 426.144 148.53 436.307 134.818C442.372 126.635 432.614 116.39 426.613 124.485Z" fill="#DEEDFF" />
                    </g>
                    <path d="M431.54 141.542C435.758 133.91 435.979 124.547 431.245 117.223C423.053 104.552 413.64 92.7451 403.166 81.9749C397.09 75.7277 387.922 73.8471 379.548 76.2536C370.697 78.7964 360.82 81.4658 353.388 83.4397C345.92 85.4228 339.436 90.0231 335.259 96.5237C321.751 117.549 292.01 165.186 292.421 176.386C292.995 192.029 299.546 197.839 311.585 201.58C321.835 204.765 376.354 188.129 400.948 180.291C408.709 177.816 415.081 172.332 418.873 165.122C422.453 158.318 427.165 149.457 431.54 141.542Z" stroke="#396AB4" strokeWidth="12.5862" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M335.45 241.552C327.757 242.955 322.392 249.532 320.523 257.126C311.798 292.573 276.475 316.369 237.665 315.205C196.524 313.97 162.791 280.812 160.896 239.696C158.802 194.198 195.069 156.652 240.106 156.652C246.234 156.652 252.185 154.788 254.943 149.317C263.34 132.658 279.385 100.145 288.699 81.2312C293.288 71.9134 293.633 61.1507 290.006 51.4182L280.822 26.7773C278.357 20.1602 272.536 15.3085 265.517 14.5245C257.179 13.5931 248.706 13.1094 240.119 13.1094C233.504 13.1094 226.955 13.3959 220.482 13.9533C210.136 14.8444 201.564 22.0106 197.92 31.7347L190.577 51.328C180.441 78.3739 150.785 92.6221 123.337 83.6337L103.459 77.1243C93.5994 73.8957 82.6587 76.1018 75.4994 83.6101C66.3643 93.1909 58.0582 103.569 50.6932 114.628C44.9387 123.268 45.1985 134.435 50.5275 143.345L61.2741 161.312C76.1002 186.1 68.7496 218.169 44.6081 234.025L27.1116 245.517C18.4512 251.205 13.3543 261.117 14.7448 271.385C16.55 284.716 19.5096 297.678 23.5202 310.17C26.6899 320.042 35.576 326.786 45.8519 328.173L66.6449 330.979C95.2684 334.844 115.758 360.584 113.103 389.346L111.177 410.207C110.225 420.526 114.797 430.691 123.695 436.003C135.026 442.767 146.995 448.572 159.49 453.309C169.185 456.985 179.996 454.241 187.488 447.074L202.646 432.567C223.513 412.597 256.413 412.627 277.244 432.635L287.055 442.06C297.824 452.402 313.432 456.462 327.221 450.742C336.427 446.922 345.326 442.516 353.875 437.571C364.279 431.55 369.594 419.742 368.51 407.771L366.864 389.578C364.262 360.812 384.799 335.109 413.429 331.297L436.222 328.262C445.266 327.059 453.081 321.135 455.964 312.479C460.729 298.167 464.109 283.225 465.948 267.809C466.881 259.989 463.049 252.454 456.475 248.119L435.642 234.382C429.307 230.203 422.166 226.576 414.682 227.84C395.164 231.138 356.851 237.651 335.45 241.552Z" stroke="#396AB4" strokeWidth="12.5862" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M373.628 157.304C385.637 157.304 395.374 147.568 395.374 135.559C395.374 123.548 385.637 113.812 373.628 113.812C361.618 113.812 351.883 123.548 351.883 135.559C351.883 147.568 361.618 157.304 373.628 157.304Z" fill="white" stroke="#396AB4" strokeWidth="10.544" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span data-nav-logo-wordmark="">
                  <svg className={"hidden \x6dd:\x62lock"} width="76" height="14" viewBox="0 0 76.3212 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path d="M76.309 6.65649C76.1172 2.76553 74.1443 0.409036 71.0754 0.354234C69.9519 0.326833 68.7737 0.847454 67.8146 1.80649C66.5542 3.03954 65.8417 4.82062 65.8417 6.8209C65.8417 10.6571 68.1434 13.5616 71.1576 13.5616C72.418 13.5616 73.6237 13.0136 74.5553 12.0271C75.7883 10.7393 76.4186 8.76638 76.309 6.65649ZM72.7742 10.3556C72.3084 10.8489 71.733 11.1229 71.1576 11.1229C69.3765 11.1229 68.3078 8.93079 68.3078 6.8209C68.3078 5.01243 69.0751 3.99858 69.5409 3.56017C70.0067 3.09435 70.5821 2.82034 71.0205 2.82034H71.0479C73.1852 2.84774 73.7607 4.98502 73.8703 6.7935C73.9525 8.24576 73.5415 9.53361 72.7742 10.3556Z" fill="var(--fill-0, var(--color-text-ink-primary))" />
                    <path d="M65.0008 0.984466C64.672 0.436443 64.0144 0.217235 63.439 0.463844C62.5073 0.710454 56.1503 1.42288 55.1638 1.39548C54.561 1.28588 53.9582 1.66949 53.7938 2.27232C53.602 2.92995 53.9856 3.61497 54.6432 3.77938C54.7254 3.80678 54.835 3.83418 55.2186 3.83418C55.6845 3.83418 56.5613 3.80678 58.2602 3.61497C58.178 4.95763 58.1506 6.95791 58.1506 8.49238C58.1506 9.58842 58.178 10.5475 58.2054 11.2599C58.2602 12.3285 58.315 13.3424 59.3562 13.5616C59.4384 13.589 59.5206 13.589 59.6028 13.589C60.1782 13.589 60.6989 13.2054 60.8085 12.6299C60.8633 12.3285 60.8359 12.0545 60.7263 11.8079C60.5344 10.6571 60.5619 5.09464 60.7537 3.34096C63.987 2.95735 64.3158 2.76554 64.5076 2.65593C65.1104 2.32712 65.3296 1.58729 65.0008 0.984466ZM59.7946 3.72458C59.8494 3.72458 59.8768 3.69718 59.9042 3.69718C59.8768 3.69718 59.8494 3.72458 59.7946 3.72458Z" fill="var(--fill-0, var(--color-text-ink-primary))" />
                    <path d="M51.9035 11.6983C51.6295 10.3008 51.4103 2.87514 51.6843 1.45028C51.8213 0.792656 51.3829 0.135028 50.7253 0.0254237C50.0403 -0.111582 49.41 0.326837 49.273 0.984464C49.0264 2.27232 49.136 6.40989 49.136 7.20452C49.3004 12.4107 49.6018 12.767 49.8484 13.0684C50.0951 13.3698 50.4513 13.5616 50.8349 13.5616C51.5199 13.5616 52.0679 13.0136 52.0679 12.3285C52.0679 12.0819 52.0131 11.8901 51.9035 11.6983Z" fill="var(--fill-0, var(--color-text-ink-primary))" />
                    <path d="M46.2743 9.42401C46.1647 7.61554 45.7811 5.50565 45.5071 3.80678C45.3427 2.98474 45.2057 2.08051 45.1509 1.72429C45.2331 1.45028 45.2057 1.17627 45.0687 0.902259C44.7673 0.299434 44.0548 0.0254226 43.4246 0.326836C42.5478 0.765253 42.6848 1.72429 42.767 2.38192C42.8218 2.84774 42.9588 3.47797 43.0684 4.2178C43.3424 5.75226 44 9.47881 43.863 11.1229C42.6574 9.78023 40.5749 5.91667 39.6159 4.13559C39.0678 3.09435 38.5746 2.21751 38.191 1.55989C37.7526 0.792655 37.0675 -0.358193 35.9167 0.107627C35.0125 0.491242 34.9303 1.50508 34.8755 3.12175C34.8481 4.10819 34.8481 5.45085 34.8755 7.12232C34.9303 9.94463 35.0399 12.7669 35.0399 12.7944C35.0673 13.4794 35.6427 14 36.3277 13.9726C37.0127 13.9452 37.5334 13.3698 37.506 12.6847C37.369 10.0816 37.3142 7.20452 37.3142 5.03983C37.369 5.12203 37.3964 5.20424 37.4512 5.28644C40.5749 11.0955 42.3286 14 44.1918 14C44.3014 14 44.4111 13.9726 44.5481 13.9452C46.5757 13.589 46.3839 10.6571 46.2743 9.42401Z" fill="var(--fill-0, var(--color-text-ink-primary))" />
                    <path d="M28.9322 2.60113C29.261 2.54633 29.5624 2.68333 29.7268 2.79294C29.809 3.31356 30.2474 3.75198 30.7955 3.80678C31.4531 3.88898 32.0833 3.39576 32.1655 2.73814C32.2203 2.16271 32.0011 1.58729 31.5353 1.12147C30.8229 0.409042 29.6994 0.025425 28.6582 0.16243C26.7127 0.38164 22.9587 3.23136 22.6847 7.23192C22.5477 8.90339 23.0957 10.5201 24.1918 11.7531C25.1782 12.8218 26.4935 13.5068 27.6717 13.5342C27.7265 13.5342 27.8087 13.5342 27.8635 13.5342C29.535 13.5342 30.7955 12.904 31.4805 11.6983C31.9463 10.8763 32.6313 8.46497 31.5079 7.61554C30.8503 7.14972 29.3158 6.7113 28.4938 7.12232C28.0553 7.36893 27.7813 7.80735 27.7813 8.30057C27.7813 8.95819 28.3294 9.50622 29.0144 9.50622C29.1788 9.50622 29.3158 9.47882 29.4528 9.42401C29.5076 9.45142 29.5898 9.45142 29.6446 9.45142C29.6172 9.78023 29.5076 10.2186 29.3432 10.4927C29.0966 10.9037 28.576 11.1229 27.7539 11.0955C27.3429 11.0681 26.6305 10.7667 26.0277 10.109C25.5618 9.58842 25.0412 8.71158 25.1234 7.42373C25.3426 4.60141 28.1924 2.68333 28.9322 2.60113Z" fill="var(--fill-0, var(--color-text-ink-primary))" />
                    <path d="M20.9715 6.65649C20.7797 2.76553 18.8068 0.409036 15.7379 0.354234C14.6145 0.326833 13.4362 0.847454 12.4772 1.80649C11.2167 3.03954 10.5043 4.82062 10.5043 6.8209C10.5043 10.6571 12.806 13.5616 15.8201 13.5616C17.0806 13.5616 18.2862 13.0136 19.2179 12.0271C20.4509 10.7393 21.0811 8.76638 20.9715 6.65649ZM17.4368 10.3556C16.971 10.8489 16.3955 11.1229 15.8201 11.1229C14.039 11.1229 12.9704 8.93079 12.9704 6.8209C12.9704 5.01243 13.7376 3.99858 14.2034 3.56017C14.6693 3.09435 15.2447 2.82034 15.6831 2.82034H15.7105C17.8478 2.84774 18.4232 4.98502 18.5328 6.7935C18.615 8.24576 18.204 9.53361 17.4368 10.3556Z" fill="var(--fill-0, var(--color-text-ink-primary))" />
                    <path d="M5.88697 2.60113C6.5172 2.54633 6.81861 2.68333 6.87341 2.73813C7.14742 3.31356 7.80505 3.58757 8.40788 3.36836C9.0381 3.14915 9.36692 2.43672 9.14771 1.80649C8.8737 1.09406 7.85985 -0.0567817 5.66776 0.162426C3.94149 0.299432 2.40703 1.31327 1.36579 2.98474C-0.0590734 5.31384 -0.415288 8.60197 0.51635 10.9859C0.954769 12.0819 1.88641 12.904 3.22906 13.315C3.91409 13.5616 4.70872 13.6438 5.47596 13.6438C6.4898 13.6438 7.47624 13.452 8.05166 13.0684C8.62709 12.6847 8.79149 11.9449 8.40788 11.3695C8.05166 10.7941 7.28443 10.6297 6.70901 11.0133C6.40759 11.1777 5.01014 11.3421 3.88669 10.9585C3.31127 10.7393 2.95505 10.4653 2.81805 10.0816C2.16042 8.43757 2.46183 5.94407 3.47567 4.3C4.1059 3.25875 4.92793 2.68333 5.88697 2.60113Z" fill="var(--fill-0, var(--color-text-ink-primary))" />
                  </svg>
                </span>
              </a>
              <div className="flex items-center gap-2">
                <button className={"hidden items-center rounded-sm font-semibold \x6dd:\x66lex h-10 gap-[6px] cursor-pointer whitespace-nowrap shrink-0 leading-none px-3 marketing-text-link marketing-focus-ring text-text-ink-primary"} style={{ fontSize: "15px", fontWeight: "600" }} aria-expanded={openMenu0 === "observed-0"} onClick={event => { event.preventDefault(); event.stopPropagation(); setOpenMenu0(open => open === "observed-0" ? null : "observed-0"); }} type="button" data-nav-find-course="" aria-haspopup="dialog" data-state="closed" aria-controls="radix-_r_3_">Find my course<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                <nav className={"hidden items-center gap-2 \x6cg:\x66lex"}>
                  <a className="h-10 whitespace-nowrap shrink-0 rounded-sm px-3 leading-10 marketing-text-link marketing-focus-ring text-text-ink-primary" style={{ fontSize: "15px", fontWeight: "600" }} href="/blog">Blog</a>
                  <a className="h-10 whitespace-nowrap shrink-0 rounded-sm px-3 leading-10 marketing-text-link marketing-focus-ring text-text-ink-primary" style={{ fontSize: "15px", fontWeight: "600" }} href="/courses">Courses</a>
                  <a className="h-10 whitespace-nowrap shrink-0 rounded-sm px-3 leading-10 marketing-text-link marketing-focus-ring text-text-ink-primary" style={{ fontSize: "15px", fontWeight: "600" }} href="/faq">FAQ</a>
                  <a className="h-10 whitespace-nowrap shrink-0 rounded-sm px-3 leading-10 marketing-text-link marketing-focus-ring text-text-ink-primary" style={{ fontSize: "15px", fontWeight: "600" }} href="/schools">Schools</a>
                </nav>
              </div>
            </div>
            <div className="flex-1" />
            <div className={"ml-auto flex shrink-0 items-center gap-3 \x6dd:\x67ap-6"}>
              <div className="flex items-center gap-2">
                <a className="marketing-button-base marketing-text-link marketing-focus-ring flex h-10 items-center justify-center whitespace-nowrap shrink-0 leading-none font-bold text-text-ink-primary" style={{ fontSize: "15px", borderRadius: "8px", paddingLeft: "12px", paddingRight: "12px" }} data-nav-signin="" href="/login">Sign in</a>
                <a className="marketing-button-base marketing-focus-ring flex h-10 items-center justify-center whitespace-nowrap shrink-0 leading-none font-bold" style={{ fontSize: "15px", backgroundColor: "white", color: "rgb(16, 24, 40)", border: "1.5px solid rgb(52, 64, 84)", boxShadow: "rgb(52, 64, 84) 0px 2px 0px 0px", borderRadius: "8px", paddingLeft: "12px", paddingRight: "12px" }} href="/register">Sign up</a>
              </div>
              <button className={"-mr-2 cursor-pointer p-2 \x6cg:\x68idden rounded-full hover:bg-overlay-black-default"} type="button" data-nav-hamburger="" aria-label="Open menu" aria-haspopup="dialog" aria-expanded="false">
                <svg className="text-text-ink-primary" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 5h16" />
                  <path d="M4 12h16" />
                  <path d="M4 19h16" />
                </svg>
              </button>
            </div>
          </div>
        </nav>
        <main className="pb-20" id="main-content">
          <div className={"\x6dx-auto max-w-container pt-4 \x6dd:\x70x-12 \x6dd:\x70t-10 \x78l:\x70x-0"}>
            <div className={"flex flex-col gap-6 px-6 \x6dd:\x70x-0"}>
              <div className="relative" style={{ "--course-surface": "hsl(283.5 65% 98%)", "--course-border": "hsl(283.5 65% 80%)" } as CSSProperties}>
                <span className={"whitespace-nowrap rounded-[6px] \x62order-2 px-2.5 py-2 font-logo text-1 text-text-brand-bold \x72otate-[\x2d0.\x3858deg] absolute -top-3.5 left-4 z-10 max-w-[calc(100%_-_2rem)] truncate hidden \x6dd:\x62lock \x62order-[\x76ar(\x2d-course-border)] \x62g-[\x76ar(\x2d-course-surface)] \x64ark:\x62order-border-paper-default \x64ark:\x62g-surface-paper-raised"}>A-Level · AQA</span>
                <div className={"course-hero-card course-hero-grid rounded-md \x62order-2 \x73hadow-paper"}>
                  <div className={"flex items-center gap-2 py-4 pr-2 pl-5 \x6dd:\x70y-6 \x6dd:\x70r-10 \x6dd:\x70l-6"}>
                    <div className={"\x6frder-2 flex size-[90px] shrink-0 items-center justify-center \x6dd:\x6frder-none \x6dd:\x73ize-[\x3120px]"}>
                      <img className={"size-26 max-w-none object-contain \x6dd:\x73ize-30 [&]:max-w-none"} style={{ color: "transparent" }} alt="Physics" width="120" height="120" decoding="async" data-nimg="1" src="/site-assets/81e335f217f06df1-1510771883c1f8dd00f8a4704f36c554.png" />
                    </div>
                    <div className="flex min-w-0 flex-1 items-start gap-4">
                      <div className={"flex min-w-0 flex-1 flex-col gap-3 \x6dd:\x67ap-4"}>
                        <h1 className={"truncate \x66ont-[\x66amily-name:\x76ar(\x2d-font-heading)] text-[26px] font-medium leading-[1.15] tracking-[-0.24px] text-text-brand-bold \x74ablet:\x74ext-7 \x6dd:\x74racking-[\x2d0.\x328px]"}>Physics</h1>
                        <div className="flex min-w-0 items-start gap-2">
                          <p className={"flex max-w-full items-center justify-start gap-1.5 rounded-round bg-overlay-black-default px-2 py-1.5 \x6dd:\x70x-3 \x6dd:\x70y-2.\x35 text-left text-[12px] font-semibold leading-none text-text-brand-bold \x6dd:\x74ext-[\x313px] \x6dd:\x68idden"}>
                            <span className={"truncate \x6dd:\x68idden"}>A-Level · AQA</span>
                            <span className={"hidden truncate \x6dd:\x69nline"} />
                          </p>
                          <button className={"shrink-0 items-center justify-center gap-1.5 rounded-round text-[13px] leading-none transition-colors duration-200 ease-out px-3 py-2.5 bg-overlay-black-default font-semibold text-text-brand-bold hover:bg-overlay-black-hover hidden \x6dd:\x66lex"} type="button" aria-label="Add course to dashboard">
                            <span className="relative flex size-[14px] items-center justify-center">
                              <span className="absolute flex items-center justify-center" style={{ opacity: "1", transform: "none" }}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="M5 12h14" />
                                  <path d="M12 5v14" />
                                </svg>
                              </span>
                            </span>
                            <span>Add course</span>
                          </button>
                        </div>
                      </div>
                      <div className={"hidden \x6dd:\x62lock"}>
                        <button className={"inline-flex items-center justify-center \x62order-2 font-bold cursor-pointer \x73elect-none \x66ocus-visible:\x6futline-none min-w-[120px] rounded-[10px] \x70x-[\x318px] \x70y-[\x310px] text-base bg-surface-paper-raised \x64ark:\x62g-surface-paper-raised text-text-ink-primary \x62order-border-ink-bold transition-colors duration-150 ease-out hover:[background-color:color-mix(in_srgb,white_96%,black)] focus-visible:[background-color:color-mix(in_srgb,white_96%,black)] \x64ark:\x68over:[\x62ackground-color:\x63olor-mix(\x69n_srgb,\x76ar(\x2d-color-surface-paper-raised)\x5f97%,\x62lack)] \x64ark:\x66ocus-visible:[\x62ackground-color:\x63olor-mix(\x69n_srgb,\x76ar(\x2d-color-surface-paper-raised)\x5f97%,\x62lack)] shrink-0 gap-2"} style={{ boxShadow: "0 3px 0 0 var(--color-elevated-button-shadow)", transform: "none" }} type="button" aria-label="Study multiple subtopics">
                          <span className="relative inline-flex min-w-0 max-w-full items-center justify-center gap-[inherit]">
                            <span className="inline-flex min-w-0 max-w-full items-center justify-center gap-[inherit]">
                              <span className="relative inline-grid min-w-0" aria-hidden="true">
                                <span className={"invisible \x63ol-start-1 \x72ow-start-1"}>Study multiple subtopics</span>
                                <span className={"invisible \x63ol-start-1 \x72ow-start-1"}>Build your own quiz</span>
                                <span className={"invisible \x63ol-start-1 \x72ow-start-1"}>Build your own deck</span>
                                <span className={"invisible \x63ol-start-1 \x72ow-start-1"}>Build your own paper</span>
                                <span className={"\x63ol-start-1 \x72ow-start-1 hidden \x6dotion-reduce:\x62lock"}>Study multiple subtopics</span>
                                <span className={"\x63ol-start-1 \x72ow-start-1 \x6dotion-reduce:\x68idden"} style={{ opacity: "1" }}>Study multiple subtopics</span>
                              </span>
                              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M5 12h14" />
                                <path d="m12 5 7 7-7 7" />
                              </svg>
                            </span>
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className={"overflow-hidden \x72ounded-b-[\x63alc(\x76ar(\x2d-radius-md)\x2d2px)] \x62order-t \x62order-[\x76ar(\x2d-course-border,\x76ar(\x2d-color-border-paper-default))] \x6dd:\x68idden \x62g-[\x63olor-mix(\x69n_srgb,\x76ar(\x2d-course-border,\x76ar(\x2d-color-surface-paper-emphasis))\x5f20%,\x74ransparent)] \x64ark:\x62order-border-paper-default \x64ark:\x62g-surface-paper-emphasis"}>
                    <button className={"flex min-h-11 w-full items-center justify-between gap-2 \x72ounded-b-sm px-5 py-2 text-left text-1 font-bold text-text-brand-bold transition-colors hover:bg-overlay-black-subtle \x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-inset \x66ocus-visible:\x72ing-state-focus-ring"} type="button" aria-label="Study multiple subtopics">
                      <span className="relative inline-grid min-w-0" aria-hidden="true">
                        <span className={"invisible \x63ol-start-1 \x72ow-start-1"}>Study multiple subtopics</span>
                        <span className={"invisible \x63ol-start-1 \x72ow-start-1"}>Build your own quiz</span>
                        <span className={"invisible \x63ol-start-1 \x72ow-start-1"}>Build your own deck</span>
                        <span className={"invisible \x63ol-start-1 \x72ow-start-1"}>Build your own paper</span>
                        <span className={"\x63ol-start-1 \x72ow-start-1 hidden \x6dotion-reduce:\x62lock"}>Study multiple subtopics</span>
                        <span className={"\x63ol-start-1 \x72ow-start-1 \x6dotion-reduce:\x68idden"} style={{ opacity: "1" }}>Study multiple subtopics</span>
                      </span>
                      <svg className="shrink-0" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className={"sticky top-[var(--course-tabs-top)] z-20 -mb-3 mt-5 bg-surface-paper-canvas py-3 \x6dd:\x73tatic \x6dd:\x6dt-10 \x6dd:\x6db-0 \x6dd:\x70y-0"}>
              <div className={"relative flex overflow-x-auto scrollbar-hide \x73nap-x \x73nap-mandatory \x6dd:\x6fverflow-x-visible pl-6 pr-6 \x73croll-pl-6 \x73croll-pr-6 \x6dd:\x70l-0 \x6dd:\x70r-0 \x6dd:\x73croll-pl-0 \x6dd:\x73croll-pr-0"} style={{ transform: "none", transformOrigin: "50% 50% 0px" } as CSSProperties}>
                <div className="contents" role="tablist" aria-label="Course activities">
                  <a className={"group relative z-10 flex min-h-11 \x73nap-start items-center justify-center whitespace-nowrap rounded-sm px-4 transition-colors \x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-inset \x66ocus-visible:\x72ing-state-focus-ring font-bold text-text-brand-bold capitalize"} aria-controls="panel-notes" aria-selected="true" href="#" id="tab-notes" role="tab" tabIndex={0}>
                    <span className="relative inline-flex items-center justify-center">
                      <span className="invisible font-bold" aria-hidden="true">Notes</span>
                      <span className={"absolute \x69nset-0 flex items-center justify-center"}>Notes</span>
                    </span>
                    <div className={"absolute \x69nset-x-0 top-1/2 -z-10 h-8 \x2dtranslate-y-1/\x32 rounded-sm \x62g-grey-200/\x380 \x64ark:\x62g-surface-paper-emphasis"} style={{ transform: "none", transformOrigin: "50% 50% 0px" } as CSSProperties} />
                  </a>
                  <a className={"group relative z-10 flex min-h-11 \x73nap-start items-center justify-center whitespace-nowrap rounded-sm px-4 transition-colors \x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-inset \x66ocus-visible:\x72ing-state-focus-ring font-semibold text-text-brand-bold capitalize"} aria-controls="panel-quiz" aria-selected="false" href="/courses/alevel/physics/aqa/quiz" id="tab-quiz" role="tab" tabIndex={-1}>
                    <span className="relative inline-flex items-center justify-center">
                      <span className="invisible font-bold" aria-hidden="true">Quiz</span>
                      <span className={"absolute \x69nset-0 flex items-center justify-center"}>Quiz</span>
                    </span>
                    <span className={"absolute \x69nset-x-0 top-1/2 -z-10 h-8 \x2dtranslate-y-1/\x32 rounded-sm \x67roup-hover:\x62g-overlay-black-subtle"} aria-hidden="true" />
                  </a>
                  <a className={"group relative z-10 flex min-h-11 \x73nap-start items-center justify-center whitespace-nowrap rounded-sm px-4 transition-colors \x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-inset \x66ocus-visible:\x72ing-state-focus-ring font-semibold text-text-brand-bold capitalize"} aria-controls="panel-flashcards" aria-selected="false" href="/courses/alevel/physics/aqa/flashcards" id="tab-flashcards" role="tab" tabIndex={-1}>
                    <span className="relative inline-flex items-center justify-center">
                      <span className="invisible font-bold" aria-hidden="true">Flashcards</span>
                      <span className={"absolute \x69nset-0 flex items-center justify-center"}>Flashcards</span>
                    </span>
                    <span className={"absolute \x69nset-x-0 top-1/2 -z-10 h-8 \x2dtranslate-y-1/\x32 rounded-sm \x67roup-hover:\x62g-overlay-black-subtle"} aria-hidden="true" />
                  </a>
                  <a className={"group relative z-10 flex min-h-11 \x73nap-start items-center justify-center whitespace-nowrap rounded-sm px-4 transition-colors \x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-inset \x66ocus-visible:\x72ing-state-focus-ring font-semibold text-text-brand-bold capitalize"} aria-controls="panel-exam-practice" aria-selected="false" href="/courses/alevel/physics/aqa/exam-practice/structured" id="tab-exam-practice" role="tab" tabIndex={-1}>
                    <span className="relative inline-flex items-center justify-center">
                      <span className="invisible font-bold" aria-hidden="true">Exam Practice</span>
                      <span className={"absolute \x69nset-0 flex items-center justify-center"}>Exam Practice</span>
                    </span>
                    <span className={"absolute \x69nset-x-0 top-1/2 -z-10 h-8 \x2dtranslate-y-1/\x32 rounded-sm \x67roup-hover:\x62g-overlay-black-subtle"} aria-hidden="true" />
                  </a>
                  <a className={"group relative z-10 flex min-h-11 \x73nap-start items-center justify-center whitespace-nowrap rounded-sm px-4 transition-colors \x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-inset \x66ocus-visible:\x72ing-state-focus-ring font-semibold text-text-brand-bold capitalize"} aria-controls="panel-past-papers" aria-selected="false" href="/courses/alevel/physics/aqa/past-papers/by-year" id="tab-past-papers" role="tab" tabIndex={-1}>
                    <span className="relative inline-flex items-center justify-center">
                      <span className="invisible font-bold" aria-hidden="true">Past Papers</span>
                      <span className={"absolute \x69nset-0 flex items-center justify-center"}>Past Papers</span>
                    </span>
                    <span className={"absolute \x69nset-x-0 top-1/2 -z-10 h-8 \x2dtranslate-y-1/\x32 rounded-sm \x67roup-hover:\x62g-overlay-black-subtle"} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
            <div className={"px-6 pb-6 \x6dd:\x70x-0 \x6dd:\x70b-4 \x6dd:\x70t-5 pt-4"}>
              <div className={"flex gap-3 \x6dd:\x66lex-row \x6dd:\x69tems-center \x6dd:\x6austify-between \x6dd:\x67ap-5 flex-col"}>
                <div className={"course-toolbar-card flex items-center rounded-sm \x62order \x62order-border-paper-subtle bg-surface-paper-raised h-12 \x6dd:\x68idden"}>
                  <div className={"flex h-full items-center \x62order-l \x62order-border-paper-subtle \x66irst:\x62order-l-0 \x68as-[>\x62utton[\x64ata-toolbar-action]]:\x70x-0 px-4 min-w-px flex-1 gap-4"}>
                    <button className={"flex min-h-11 min-w-0 flex-1 items-center gap-4 rounded-xs text-left \x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-state-focus-ring"} type="button" aria-label="Open your progress" data-state="closed">
                      <span className={"shrink-0 text-1 font-semibold text-text-ink-primary hidden \x74ablet:\x69nline"}>Overall progress:</span>
                      <span className="min-w-px flex-1">
                        <div className="isolate overflow-clip rounded-round bg-surface-paper-sunken w-full" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 89 completed" aria-label="Overall progress">
                          <div className={"relative h-full w-full \x6frigin-left"}>
                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                            </div>
                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                            </div>
                          </div>
                        </div>
                      </span>
                      <svg className="-ml-2 shrink-0 text-text-ink-secondary" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </button>
                  </div>
                  <div className={"flex h-full items-center \x62order-l \x62order-border-paper-subtle \x66irst:\x62order-l-0 \x68as-[>\x62utton[\x64ata-toolbar-action]]:\x70x-0 px-4"}>
                    <button className={"flex h-full w-full cursor-pointer items-center justify-center px-4 text-text-ink-primary transition-colors duration-500 ease-out hover:bg-overlay-black-subtle hover:duration-150 focus-visible:bg-overlay-black-subtle \x66ocus-visible:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-inset \x66ocus-visible:\x72ing-state-focus-ring active:bg-overlay-black-default \x6dotion-reduce:\x74ransition-none gap-[7px] whitespace-nowrap text-1 font-semibold"} type="button" data-toolbar-action="true" aria-label="Expand all topics" onClick={() => setOpenPanels(p => p.length ? [] : ALL_PANELS)}>
                      <span className={"hidden \x6dd:\x69nline"}>Expand all</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m7 6 5 5 5-5" />
                        <path d="m7 13 5 5 5-5" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className={"course-toolbar-card items-center rounded-sm \x62order \x62order-border-paper-subtle bg-surface-paper-raised h-12 hidden \x6dd:\x66lex \x6dd:\x77-[\x3350px] \x6dd:\x6din-w-[\x3220px] \x6dd:\x73hrink"}>
                  <div className={"flex h-full items-center \x62order-l \x62order-border-paper-subtle \x66irst:\x62order-l-0 \x68as-[>\x62utton[\x64ata-toolbar-action]]:\x70x-0 px-4 min-w-px flex-1 gap-4"}>
                    <button className={"flex min-h-11 min-w-0 flex-1 items-center gap-4 rounded-xs text-left \x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-state-focus-ring"} type="button" aria-label="Open your progress" data-state="closed">
                      <span className={"shrink-0 text-1 font-semibold text-text-ink-primary hidden \x74ablet:\x69nline"}>Overall progress:</span>
                      <span className="min-w-px flex-1">
                        <div className="isolate overflow-clip rounded-round bg-surface-paper-sunken w-full" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 89 completed" aria-label="Overall progress">
                          <div className={"relative h-full w-full \x6frigin-left"}>
                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                            </div>
                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                            </div>
                          </div>
                        </div>
                      </span>
                      <svg className="-ml-2 shrink-0 text-text-ink-secondary" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="m9 18 6-6-6-6" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className={"course-toolbar-card items-center rounded-sm \x62order \x62order-border-paper-subtle bg-surface-paper-raised h-12 relative hidden \x6dd:\x66lex \x6dd:\x73hrink-0 transition-[width] duration-200 ease-out \x6dotion-reduce:\x74ransition-none"}>
                  <div className="h-full shrink-0" data-expand-segment="true">
                    <div className={"flex h-full items-center \x62order-l \x62order-border-paper-subtle \x66irst:\x62order-l-0 \x68as-[>\x62utton[\x64ata-toolbar-action]]:\x70x-0 px-4"}>
                      <button className={"flex h-full w-full cursor-pointer items-center justify-center px-4 text-text-ink-primary transition-colors duration-500 ease-out hover:bg-overlay-black-subtle hover:duration-150 focus-visible:bg-overlay-black-subtle \x66ocus-visible:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-inset \x66ocus-visible:\x72ing-state-focus-ring active:bg-overlay-black-default \x6dotion-reduce:\x74ransition-none gap-[7px] whitespace-nowrap text-1 font-semibold"} type="button" data-toolbar-action="true" aria-label="Expand all topics" onClick={() => setOpenPanels(p => p.length ? [] : ALL_PANELS)}>
                        <span className={"hidden \x6dd:\x69nline"}>Expand all</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="m7 6 5 5 5-5" />
                          <path d="m7 13 5 5 5-5" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={"px-6 pb-6 \x6dd:\x70x-0 \x6cg:\x70b-9"} data-seo-extended="true">
              <div className={"rounded-md \x62order-2 \x62order-border-paper-default bg-surface-paper-raised px-7 py-4 \x73hadow-paper \x6dax-tablet:\x70x-6"}>
                <div className="text-2 font-medium leading-[1.65] text-text-ink-secondary">
                  <p className="mb-3 last:mb-0">Study any subtopic of A-Level Physics AQA (7408) with revision notes, quizzes, flashcards, exam questions and past papers. Everything is mapped straight to the specification so you only cover what you need to know.</p>
                </div>
              </div>
            </div>
            <div className="contents" role="tabpanel" id="panel-notes" aria-labelledby="tab-notes">
              <div className={"px-6 transition-opacity \x6dd:\x70x-0"} aria-busy="false">
                <div className={"mt-2 flex flex-col gap-8 \x6cg:\x67ap-11"}>
                  <div className="relative">
                    <span className={"whitespace-nowrap rounded-[6px] \x62order-2 px-2.5 py-2 font-logo text-1 \x62order-border-paper-default bg-surface-paper-raised text-text-brand-bold \x72otate-[\x2d0.\x3858deg] absolute -top-3.5 left-4 z-10 max-w-[calc(100%_-_2rem)] truncate"}>Year 1</span>
                    <div className={"flex flex-col overflow-clip rounded-md \x62order-2 \x62order-border-paper-subtle bg-surface-paper-raised \x73hadow-paper [&>*:\x66irst-child>\x64iv>\x64iv:\x66irst-child]:\x62order-t-0 [&>*:\x66irst-child>\x64iv>\x64iv:\x66irst-child]:\x70t-5"}>
                      <div>
                        <div className="group/topic bg-surface-paper-raised" data-revision-motion-card="true">
                          <div className={"flex items-stretch \x62order-t \x62order-border-paper-subtle transition-colors duration-500 ease-out \x67roup-hover/\x74opic:\x62g-overlay-black-subtle \x67roup-hover/\x74opic:\x64uration-150"}>
                            <button className={"relative flex flex-1 min-w-0 cursor-pointer flex-col gap-2 py-4 pl-5 text-left \x6cg:\x66lex-row \x6cg:\x69tems-center \x6cg:\x67ap-4 \x6cg:\x70y-0 \x6cg:\x70l-6 \x6cg:\x68-17 pr-14 \x6cg:\x70r-6"} type="button" aria-expanded={openPanels.includes("_R_1imh5fiv5ubt2ibatb_")} onClick={() => togglePanel("_R_1imh5fiv5ubt2ibatb_")} aria-controls="_R_1imh5fiv5ubt2ibatb_" aria-label="Module 1 - Particle Physics">
                              <div className={"absolute top-1/2 \x2dtranslate-y-1/\x32 flex h-7 w-7 shrink-0 items-center justify-center right-5 \x6cg:\x73tatic \x6cg:\x72ight-auto \x6cg:\x74op-auto \x6cg:\x74ranslate-y-0"}>
                                <svg className="transition-transform duration-200 text-text-ink-tertiary" style={{ transitionTimingFunction: "cubic-bezier(0.87, 0, 0.13, 1)" }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="m9 18 6-6-6-6" />
                                </svg>
                              </div>
                              <div className={"flex w-full items-center gap-3 pr-2 \x6cg:\x63ontents"}>
                                <span className={"min-w-0 flex-1 text-left font-semibold transition-colors duration-200 ease-out text-1 \x6cg:\x74ext-2 text-text-brand-bold"}><span className="font-bold">Module 1</span> - Particle Physics</span>
                              </div>
                              <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 9 completed" aria-label="Module 1 - Particle Physics progress">
                                <div className={"relative h-full w-full \x6frigin-left"}>
                                  <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                    <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                  </div>
                                  <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                    <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                  </div>
                                </div>
                              </div>
                            </button>
                          </div>
                          <div className={"grid transition-[grid-template-rows,opacity] duration-200 ease-out \x6dotion-reduce:\x74ransition-none " + (openPanels.includes("_R_1imh5fiv5ubt2ibatb_") ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")} id="_R_1imh5fiv5ubt2ibatb_" hidden={!openPanels.includes("_R_1imh5fiv5ubt2ibatb_")}>
                            <div className={"min-h-0 overflow-hidden transition-colors duration-500 ease-out \x67roup-hover/\x74opic:\x62g-overlay-black-subtle \x67roup-hover/\x74opic:\x64uration-150"}>
                              <div className="pb-4">
                                <div className={"flex overflow-hidden px-2 \x6cg:\x70l-9 \x6cg:\x70r-0"}>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/UGRWcWpMT0E/1.1-constituents-of-the-atom">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>1.1 - Constituents Of The Atom</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Constituents Of The Atom progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/aGRqY1dJUXk/1.2-specific-charge">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>1.2 - Specific Charge</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Specific Charge progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/S3RIbkJDQXM/1.3-fundamental-forces">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>1.3 - Fundamental Forces</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 3 completed" aria-label="Fundamental Forces progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5 \x62order-l \x62order-border-paper-subtle"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/VmlLZ0hyTG8/1.4-stable-unstable-nuclei">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>1.4 - Stable &amp; Unstable Nuclei</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 5 completed" aria-label={"Stable & Unstable Nuclei progress"}>
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/VUZZR3NRSlc/1.5-photons">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>1.5 - Photons</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Photons progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/amFieG9Qc1c/1.6-particles-antiparticles">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>1.6 - Particles &amp; Antiparticles</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 5 completed" aria-label={"Particles & Antiparticles progress"}>
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5 \x62order-l \x62order-border-paper-subtle"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/U3F2bGlxR1Y/1.7-classification-of-particles">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>1.7 - Classification Of Particles</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Classification Of Particles progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/bkNucUxZZ3k/1.8-quarks-antiquarks">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>1.8 - Quarks &amp; Antiquarks</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 5 completed" aria-label={"Quarks & Antiquarks progress"}>
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/QnprbmdmaUs/1.9-application-of-conservation-laws">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>1.9 - Application Of Conservation Laws</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Application Of Conservation Laws progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className="group/topic bg-surface-paper-raised" data-revision-motion-card="true">
                          <div className={"flex items-stretch \x62order-t \x62order-border-paper-subtle transition-colors duration-500 ease-out \x67roup-hover/\x74opic:\x62g-overlay-black-subtle \x67roup-hover/\x74opic:\x64uration-150"}>
                            <button className={"relative flex flex-1 min-w-0 cursor-pointer flex-col gap-2 py-4 pl-5 text-left \x6cg:\x66lex-row \x6cg:\x69tems-center \x6cg:\x67ap-4 \x6cg:\x70y-0 \x6cg:\x70l-6 \x6cg:\x68-17 pr-14 \x6cg:\x70r-6"} type="button" aria-expanded={openPanels.includes("_R_2imh5fiv5ubt2ibatb_")} onClick={() => togglePanel("_R_2imh5fiv5ubt2ibatb_")} aria-controls="_R_2imh5fiv5ubt2ibatb_" aria-label="Module 2 - Quantum Phenomena">
                              <div className={"absolute top-1/2 \x2dtranslate-y-1/\x32 flex h-7 w-7 shrink-0 items-center justify-center right-5 \x6cg:\x73tatic \x6cg:\x72ight-auto \x6cg:\x74op-auto \x6cg:\x74ranslate-y-0"}>
                                <svg className="transition-transform duration-200 text-text-ink-tertiary" style={{ transitionTimingFunction: "cubic-bezier(0.87, 0, 0.13, 1)" }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="m9 18 6-6-6-6" />
                                </svg>
                              </div>
                              <div className={"flex w-full items-center gap-3 pr-2 \x6cg:\x63ontents"}>
                                <span className={"min-w-0 flex-1 text-left font-semibold transition-colors duration-200 ease-out text-1 \x6cg:\x74ext-2 text-text-brand-bold"}><span className="font-bold">Module 2</span> - Quantum Phenomena</span>
                              </div>
                              <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Module 2 - Quantum Phenomena progress">
                                <div className={"relative h-full w-full \x6frigin-left"}>
                                  <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                    <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                  </div>
                                  <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                    <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                  </div>
                                </div>
                              </div>
                            </button>
                          </div>
                          <div className={"grid transition-[grid-template-rows,opacity] duration-200 ease-out \x6dotion-reduce:\x74ransition-none " + (openPanels.includes("_R_2imh5fiv5ubt2ibatb_") ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")} id="_R_2imh5fiv5ubt2ibatb_" hidden={!openPanels.includes("_R_2imh5fiv5ubt2ibatb_")}>
                            <div className={"min-h-0 overflow-hidden transition-colors duration-500 ease-out \x67roup-hover/\x74opic:\x62g-overlay-black-subtle \x67roup-hover/\x74opic:\x64uration-150"}>
                              <div className="pb-4">
                                <div className={"flex overflow-hidden px-2 \x6cg:\x70l-9 \x6cg:\x70r-0"}>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/dnh0UVdGUkU/2.1-the-photoelectric-effect">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>2.1 - The Photoelectric Effect</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 6 completed" aria-label="The Photoelectric Effect progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/YkNjVXh3WmQ/2.2-energy-levels-photon-emission">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>2.2 - Energy Levels &amp; Photon Emission</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 6 completed" aria-label={"Energy Levels & Photon Emission progress"}>
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5 \x62order-l \x62order-border-paper-subtle"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/eEZScW1qd0c/2.3-wave-particle-duality">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>2.3 - Wave-Particle Duality</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 6 completed" aria-label="Wave-Particle Duality progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/d3BaTUF2UW4/2.4-line-emission-spectra">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>2.4 - Line Emission Spectra</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 5 completed" aria-label="Line Emission Spectra progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5 \x62order-l \x62order-border-paper-subtle"} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className="group/topic bg-surface-paper-raised" data-revision-motion-card="true">
                          <div className={"flex items-stretch \x62order-t \x62order-border-paper-subtle transition-colors duration-500 ease-out \x67roup-hover/\x74opic:\x62g-overlay-black-subtle \x67roup-hover/\x74opic:\x64uration-150"}>
                            <button className={"relative flex flex-1 min-w-0 cursor-pointer flex-col gap-2 py-4 pl-5 text-left \x6cg:\x66lex-row \x6cg:\x69tems-center \x6cg:\x67ap-4 \x6cg:\x70y-0 \x6cg:\x70l-6 \x6cg:\x68-17 pr-14 \x6cg:\x70r-6"} type="button" aria-expanded={openPanels.includes("_R_3imh5fiv5ubt2ibatb_")} onClick={() => togglePanel("_R_3imh5fiv5ubt2ibatb_")} aria-controls="_R_3imh5fiv5ubt2ibatb_" aria-label="Module 3 - Waves">
                              <div className={"absolute top-1/2 \x2dtranslate-y-1/\x32 flex h-7 w-7 shrink-0 items-center justify-center right-5 \x6cg:\x73tatic \x6cg:\x72ight-auto \x6cg:\x74op-auto \x6cg:\x74ranslate-y-0"}>
                                <svg className="transition-transform duration-200 text-text-ink-tertiary" style={{ transitionTimingFunction: "cubic-bezier(0.87, 0, 0.13, 1)" }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="m9 18 6-6-6-6" />
                                </svg>
                              </div>
                              <div className={"flex w-full items-center gap-3 pr-2 \x6cg:\x63ontents"}>
                                <span className={"min-w-0 flex-1 text-left font-semibold transition-colors duration-200 ease-out text-1 \x6cg:\x74ext-2 text-text-brand-bold"}><span className="font-bold">Module 3</span> - Waves</span>
                              </div>
                              <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 8 completed" aria-label="Module 3 - Waves progress">
                                <div className={"relative h-full w-full \x6frigin-left"}>
                                  <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                    <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                  </div>
                                  <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                    <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                  </div>
                                </div>
                              </div>
                            </button>
                          </div>
                          <div className={"grid transition-[grid-template-rows,opacity] duration-200 ease-out \x6dotion-reduce:\x74ransition-none " + (openPanels.includes("_R_3imh5fiv5ubt2ibatb_") ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")} id="_R_3imh5fiv5ubt2ibatb_" hidden={!openPanels.includes("_R_3imh5fiv5ubt2ibatb_")}>
                            <div className={"min-h-0 overflow-hidden transition-colors duration-500 ease-out \x67roup-hover/\x74opic:\x62g-overlay-black-subtle \x67roup-hover/\x74opic:\x64uration-150"}>
                              <div className="pb-4">
                                <div className={"flex overflow-hidden px-2 \x6cg:\x70l-9 \x6cg:\x70r-0"}>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/T0NGVGZ4RXo/3.1-progressive-waves">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>3.1 - Progressive Waves</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 7 completed" aria-label="Progressive Waves progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/dk5FaGhBQ2I/3.2-polarisation">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>3.2 - Polarisation</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 5 completed" aria-label="Polarisation progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/SXZleWlSSnA/3.3-principle-of-superposition">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>3.3 - Principle Of Superposition</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 3 completed" aria-label="Principle Of Superposition progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5 \x62order-l \x62order-border-paper-subtle"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/aUJKWlp2Tmc/3.4-formation-of-stationary-waves">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>3.4 - Formation Of Stationary Waves</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 3 completed" aria-label="Formation Of Stationary Waves progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/Z1VpWHBQdXA/3.5-young-s-double-slit-experiment">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>3.5 - Young's Double Slit Experiment</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Young's Double Slit Experiment progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/ZU5DT0JFZWk/3.6-single-slit-diffraction">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>3.6 - Single Slit Diffraction</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Single Slit Diffraction progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5 \x62order-l \x62order-border-paper-subtle"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/UENYUmR5VkQ/3.7-diffraction-gratings">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>3.7 - Diffraction Gratings</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Diffraction Gratings progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/aVprUnpaT2g/3.8-refraction-at-a-plane-surface">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>3.8 - Refraction At A Plane Surface</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 3 completed" aria-label="Refraction At A Plane Surface progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className="group/topic bg-surface-paper-raised" data-revision-motion-card="true">
                          <div className={"flex items-stretch \x62order-t \x62order-border-paper-subtle transition-colors duration-500 ease-out \x67roup-hover/\x74opic:\x62g-overlay-black-subtle \x67roup-hover/\x74opic:\x64uration-150"}>
                            <button className={"relative flex flex-1 min-w-0 cursor-pointer flex-col gap-2 py-4 pl-5 text-left \x6cg:\x66lex-row \x6cg:\x69tems-center \x6cg:\x67ap-4 \x6cg:\x70y-0 \x6cg:\x70l-6 \x6cg:\x68-17 pr-14 \x6cg:\x70r-6"} type="button" aria-expanded={openPanels.includes("_R_4imh5fiv5ubt2ibatb_")} onClick={() => togglePanel("_R_4imh5fiv5ubt2ibatb_")} aria-controls="_R_4imh5fiv5ubt2ibatb_" aria-label="Module 4 - Mechanics">
                              <div className={"absolute top-1/2 \x2dtranslate-y-1/\x32 flex h-7 w-7 shrink-0 items-center justify-center right-5 \x6cg:\x73tatic \x6cg:\x72ight-auto \x6cg:\x74op-auto \x6cg:\x74ranslate-y-0"}>
                                <svg className="transition-transform duration-200 text-text-ink-tertiary" style={{ transitionTimingFunction: "cubic-bezier(0.87, 0, 0.13, 1)" }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="m9 18 6-6-6-6" />
                                </svg>
                              </div>
                              <div className={"flex w-full items-center gap-3 pr-2 \x6cg:\x63ontents"}>
                                <span className={"min-w-0 flex-1 text-left font-semibold transition-colors duration-200 ease-out text-1 \x6cg:\x74ext-2 text-text-brand-bold"}><span className="font-bold">Module 4</span> - Mechanics</span>
                              </div>
                              <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 12 completed" aria-label="Module 4 - Mechanics progress">
                                <div className={"relative h-full w-full \x6frigin-left"}>
                                  <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                    <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                  </div>
                                  <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                    <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                  </div>
                                </div>
                              </div>
                            </button>
                          </div>
                          <div className={"grid transition-[grid-template-rows,opacity] duration-200 ease-out \x6dotion-reduce:\x74ransition-none " + (openPanels.includes("_R_4imh5fiv5ubt2ibatb_") ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")} id="_R_4imh5fiv5ubt2ibatb_" hidden={!openPanels.includes("_R_4imh5fiv5ubt2ibatb_")}>
                            <div className={"min-h-0 overflow-hidden transition-colors duration-500 ease-out \x67roup-hover/\x74opic:\x62g-overlay-black-subtle \x67roup-hover/\x74opic:\x64uration-150"}>
                              <div className="pb-4">
                                <div className={"flex overflow-hidden px-2 \x6cg:\x70l-9 \x6cg:\x70r-0"}>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/WXFkT3JoVGY/4.1-scalars-vectors">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>4.1 - Scalars &amp; Vectors</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 8 completed" aria-label={"Scalars & Vectors progress"}>
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/V1hxQVNtVU8/4.2-moments">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>4.2 - Moments</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 6 completed" aria-label="Moments progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/S21ERVluV3c/4.3-motion-along-a-straight-line">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>4.3 - Motion Along A Straight Line</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Motion Along A Straight Line progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/WGZIaFBtUWY/4.4-motion-graphs">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>4.4 - Motion Graphs</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 6 completed" aria-label="Motion Graphs progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5 \x62order-l \x62order-border-paper-subtle"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/YndUaURJU28/4.5-projectile-motion">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>4.5 - Projectile Motion</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Projectile Motion progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/SlNHVkNoWU0/4.6-newton-s-laws-of-motion">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>4.6 - Newton's Laws Of Motion</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Newton's Laws Of Motion progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/d1BvZmhJZUQ/4.7-terminal-velocity">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>4.7 - Terminal Velocity</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Terminal Velocity progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/bW5aUGZKaHA/4.8-stopping-distance">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>4.8 - Stopping Distance</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 6 completed" aria-label="Stopping Distance progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5 \x62order-l \x62order-border-paper-subtle"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/RUpVQlB5QWM/4.9-momentum">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>4.9 - Momentum</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 6 completed" aria-label="Momentum progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/YWZzdEtFY20/4.10-work-energy-power">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>4.10 - Work, Energy &amp; Power</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 5 completed" aria-label={"Work, Energy & Power progress"}>
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/TkZNUWFlUWM/4.11-conservation-of-energy">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>4.11 - Conservation Of Energy</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 5 completed" aria-label="Conservation Of Energy progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/bnVVUXNZV3A/4.12-efficiency">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>4.12 - Efficiency</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 3 completed" aria-label="Efficiency progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className="group/topic bg-surface-paper-raised" data-revision-motion-card="true">
                          <div className={"flex items-stretch \x62order-t \x62order-border-paper-subtle transition-colors duration-500 ease-out \x67roup-hover/\x74opic:\x62g-overlay-black-subtle \x67roup-hover/\x74opic:\x64uration-150"}>
                            <button className={"relative flex flex-1 min-w-0 cursor-pointer flex-col gap-2 py-4 pl-5 text-left \x6cg:\x66lex-row \x6cg:\x69tems-center \x6cg:\x67ap-4 \x6cg:\x70y-0 \x6cg:\x70l-6 \x6cg:\x68-17 pr-14 \x6cg:\x70r-6"} type="button" aria-expanded={openPanels.includes("_R_5imh5fiv5ubt2ibatb_")} onClick={() => togglePanel("_R_5imh5fiv5ubt2ibatb_")} aria-controls="_R_5imh5fiv5ubt2ibatb_" aria-label="Module 5 - Materials">
                              <div className={"absolute top-1/2 \x2dtranslate-y-1/\x32 flex h-7 w-7 shrink-0 items-center justify-center right-5 \x6cg:\x73tatic \x6cg:\x72ight-auto \x6cg:\x74op-auto \x6cg:\x74ranslate-y-0"}>
                                <svg className="transition-transform duration-200 text-text-ink-tertiary" style={{ transitionTimingFunction: "cubic-bezier(0.87, 0, 0.13, 1)" }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="m9 18 6-6-6-6" />
                                </svg>
                              </div>
                              <div className={"flex w-full items-center gap-3 pr-2 \x6cg:\x63ontents"}>
                                <span className={"min-w-0 flex-1 text-left font-semibold transition-colors duration-200 ease-out text-1 \x6cg:\x74ext-2 text-text-brand-bold"}><span className="font-bold">Module 5</span> - Materials</span>
                              </div>
                              <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Module 5 - Materials progress">
                                <div className={"relative h-full w-full \x6frigin-left"}>
                                  <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                    <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                  </div>
                                  <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                    <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                  </div>
                                </div>
                              </div>
                            </button>
                          </div>
                          <div className={"grid transition-[grid-template-rows,opacity] duration-200 ease-out \x6dotion-reduce:\x74ransition-none " + (openPanels.includes("_R_5imh5fiv5ubt2ibatb_") ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")} id="_R_5imh5fiv5ubt2ibatb_" hidden={!openPanels.includes("_R_5imh5fiv5ubt2ibatb_")}>
                            <div className={"min-h-0 overflow-hidden transition-colors duration-500 ease-out \x67roup-hover/\x74opic:\x62g-overlay-black-subtle \x67roup-hover/\x74opic:\x64uration-150"}>
                              <div className="pb-4">
                                <div className={"flex overflow-hidden px-2 \x6cg:\x70l-9 \x6cg:\x70r-0"}>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/RklGY1lrUHE/5.1-density">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>5.1 - Density</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 3 completed" aria-label="Density progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/TFlWZnVhVGU/5.2-hooke-s-law">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>5.2 - Hooke's Law</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 5 completed" aria-label="Hooke's Law progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5 \x62order-l \x62order-border-paper-subtle"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/aXpkVHpJUmo/5.3-the-young-s-modulus">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>5.3 - The Young's Modulus</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 7 completed" aria-label="The Young's Modulus progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/QVZ6Y01NZ0o/5.4-deformation-of-solids">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>5.4 - Deformation Of Solids</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Deformation Of Solids progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5 \x62order-l \x62order-border-paper-subtle"} />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className="group/topic bg-surface-paper-raised" data-revision-motion-card="true">
                          <div className={"flex items-stretch \x62order-t \x62order-border-paper-subtle transition-colors duration-500 ease-out \x67roup-hover/\x74opic:\x62g-overlay-black-subtle \x67roup-hover/\x74opic:\x64uration-150"}>
                            <button className={"relative flex flex-1 min-w-0 cursor-pointer flex-col gap-2 py-4 pl-5 text-left \x6cg:\x66lex-row \x6cg:\x69tems-center \x6cg:\x67ap-4 \x6cg:\x70y-0 \x6cg:\x70l-6 \x6cg:\x68-17 pr-14 \x6cg:\x70r-6"} type="button" aria-expanded={openPanels.includes("_R_6imh5fiv5ubt2ibatb_")} onClick={() => togglePanel("_R_6imh5fiv5ubt2ibatb_")} aria-controls="_R_6imh5fiv5ubt2ibatb_" aria-label="Module 6 - Electricity">
                              <div className={"absolute top-1/2 \x2dtranslate-y-1/\x32 flex h-7 w-7 shrink-0 items-center justify-center right-5 \x6cg:\x73tatic \x6cg:\x72ight-auto \x6cg:\x74op-auto \x6cg:\x74ranslate-y-0"}>
                                <svg className="transition-transform duration-200 text-text-ink-tertiary" style={{ transitionTimingFunction: "cubic-bezier(0.87, 0, 0.13, 1)" }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="m9 18 6-6-6-6" />
                                </svg>
                              </div>
                              <div className={"flex w-full items-center gap-3 pr-2 \x6cg:\x63ontents"}>
                                <span className={"min-w-0 flex-1 text-left font-semibold transition-colors duration-200 ease-out text-1 \x6cg:\x74ext-2 text-text-brand-bold"}><span className="font-bold">Module 6</span> - Electricity</span>
                              </div>
                              <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 8 completed" aria-label="Module 6 - Electricity progress">
                                <div className={"relative h-full w-full \x6frigin-left"}>
                                  <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                    <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                  </div>
                                  <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                    <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                  </div>
                                </div>
                              </div>
                            </button>
                          </div>
                          <div className={"grid transition-[grid-template-rows,opacity] duration-200 ease-out \x6dotion-reduce:\x74ransition-none " + (openPanels.includes("_R_6imh5fiv5ubt2ibatb_") ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")} id="_R_6imh5fiv5ubt2ibatb_" hidden={!openPanels.includes("_R_6imh5fiv5ubt2ibatb_")}>
                            <div className={"min-h-0 overflow-hidden transition-colors duration-500 ease-out \x67roup-hover/\x74opic:\x62g-overlay-black-subtle \x67roup-hover/\x74opic:\x64uration-150"}>
                              <div className="pb-4">
                                <div className={"flex overflow-hidden px-2 \x6cg:\x70l-9 \x6cg:\x70r-0"}>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/dE5TQU55VFI/6.1-electric-current">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>6.1 - Electric Current</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 3 completed" aria-label="Electric Current progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/ekxQekhOREo/6.2-potential-difference-power">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>6.2 - Potential difference &amp; Power</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 8 completed" aria-label={"Potential difference & Power progress"}>
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/VmhYTGZhaEo/6.3-current-voltage-characteristics">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>6.3 - Current - Voltage Characteristics</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Current - Voltage Characteristics progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5 \x62order-l \x62order-border-paper-subtle"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/cXRRU3VOanE/6.4-resistivity">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>6.4 - Resistivity</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Resistivity progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/TUl1UmtFUm8/6.5-circuits">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>6.5 - Circuits</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 6 completed" aria-label="Circuits progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/b3dNbXBrZXo/6.6-potential-divider">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>6.6 - Potential divider</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 3 completed" aria-label="Potential divider progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5 \x62order-l \x62order-border-paper-subtle"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/UkRubVNZeGk/6.7-variable-components">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>6.7 - Variable Components</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Variable Components progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/aXRIU0FLaGw/6.8-electromotive-force-internal-resistance">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>6.8 - Electromotive Force &amp; Internal Resistance</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 5 completed" aria-label={"Electromotive Force & Internal Resistance progress"}>
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="relative">
                    <span className={"whitespace-nowrap rounded-[6px] \x62order-2 px-2.5 py-2 font-logo text-1 \x62order-border-paper-default bg-surface-paper-raised text-text-brand-bold \x72otate-[\x2d0.\x3858deg] absolute -top-3.5 left-4 z-10 max-w-[calc(100%_-_2rem)] truncate"}>Year 2</span>
                    <div className={"flex flex-col overflow-clip rounded-md \x62order-2 \x62order-border-paper-subtle bg-surface-paper-raised \x73hadow-paper [&>*:\x66irst-child>\x64iv>\x64iv:\x66irst-child]:\x62order-t-0 [&>*:\x66irst-child>\x64iv>\x64iv:\x66irst-child]:\x70t-5"}>
                      <div>
                        <div className="group/topic bg-surface-paper-raised" data-revision-motion-card="true">
                          <div className={"flex items-stretch \x62order-t \x62order-border-paper-subtle transition-colors duration-500 ease-out \x67roup-hover/\x74opic:\x62g-overlay-black-subtle \x67roup-hover/\x74opic:\x64uration-150"}>
                            <button className={"relative flex flex-1 min-w-0 cursor-pointer flex-col gap-2 py-4 pl-5 text-left \x6cg:\x66lex-row \x6cg:\x69tems-center \x6cg:\x67ap-4 \x6cg:\x70y-0 \x6cg:\x70l-6 \x6cg:\x68-17 pr-14 \x6cg:\x70r-6"} type="button" aria-expanded={openPanels.includes("_R_1kmh5fiv5ubt2ibatb_")} onClick={() => togglePanel("_R_1kmh5fiv5ubt2ibatb_")} aria-controls="_R_1kmh5fiv5ubt2ibatb_" aria-label="Module 7 - Further Mechanics">
                              <div className={"absolute top-1/2 \x2dtranslate-y-1/\x32 flex h-7 w-7 shrink-0 items-center justify-center right-5 \x6cg:\x73tatic \x6cg:\x72ight-auto \x6cg:\x74op-auto \x6cg:\x74ranslate-y-0"}>
                                <svg className="transition-transform duration-200 text-text-ink-tertiary" style={{ transitionTimingFunction: "cubic-bezier(0.87, 0, 0.13, 1)" }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="m9 18 6-6-6-6" />
                                </svg>
                              </div>
                              <div className={"flex w-full items-center gap-3 pr-2 \x6cg:\x63ontents"}>
                                <span className={"min-w-0 flex-1 text-left font-semibold transition-colors duration-200 ease-out text-1 \x6cg:\x74ext-2 text-text-brand-bold"}><span className="font-bold">Module 7</span> - Further Mechanics</span>
                              </div>
                              <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 7 completed" aria-label="Module 7 - Further Mechanics progress">
                                <div className={"relative h-full w-full \x6frigin-left"}>
                                  <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                    <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                  </div>
                                  <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                    <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                  </div>
                                </div>
                              </div>
                            </button>
                          </div>
                          <div className={"grid transition-[grid-template-rows,opacity] duration-200 ease-out \x6dotion-reduce:\x74ransition-none " + (openPanels.includes("_R_1kmh5fiv5ubt2ibatb_") ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")} id="_R_1kmh5fiv5ubt2ibatb_" hidden={!openPanels.includes("_R_1kmh5fiv5ubt2ibatb_")}>
                            <div className={"min-h-0 overflow-hidden transition-colors duration-500 ease-out \x67roup-hover/\x74opic:\x62g-overlay-black-subtle \x67roup-hover/\x74opic:\x64uration-150"}>
                              <div className="pb-4">
                                <div className={"flex overflow-hidden px-2 \x6cg:\x70l-9 \x6cg:\x70r-0"}>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/R0dhb2licXA/7.1-circular-motion">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>7.1 - Circular Motion</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 8 completed" aria-label="Circular Motion progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/cEJ1bnRibXY/7.2-centripetal-force-acceleration">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>7.2 - Centripetal Force &amp; Acceleration</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 5 completed" aria-label={"Centripetal Force & Acceleration progress"}>
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/emlRZ21WcWo/7.3-simple-harmonic-motion">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>7.3 - Simple Harmonic Motion</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 5 completed" aria-label="Simple Harmonic Motion progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5 \x62order-l \x62order-border-paper-subtle"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/TlNHclZtU2w/7.4-simple-harmonic-systems">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>7.4 - Simple Harmonic Systems</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 5 completed" aria-label="Simple Harmonic Systems progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/ZWx6YWhTeHM/7.5-energy-in-simple-harmonic-motion">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>7.5 - Energy In Simple Harmonic Motion</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 3 completed" aria-label="Energy In Simple Harmonic Motion progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/YW1TZVhLTFM/7.6-forced-vibrations-resonance">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>7.6 - Forced Vibrations &amp; Resonance</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label={"Forced Vibrations & Resonance progress"}>
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5 \x62order-l \x62order-border-paper-subtle"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/UVFJSm5EdXo/7.7-damped-oscillations">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>7.7 - Damped Oscillations</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 3 completed" aria-label="Damped Oscillations progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className="group/topic bg-surface-paper-raised" data-revision-motion-card="true">
                          <div className={"flex items-stretch \x62order-t \x62order-border-paper-subtle transition-colors duration-500 ease-out \x67roup-hover/\x74opic:\x62g-overlay-black-subtle \x67roup-hover/\x74opic:\x64uration-150"}>
                            <button className={"relative flex flex-1 min-w-0 cursor-pointer flex-col gap-2 py-4 pl-5 text-left \x6cg:\x66lex-row \x6cg:\x69tems-center \x6cg:\x67ap-4 \x6cg:\x70y-0 \x6cg:\x70l-6 \x6cg:\x68-17 pr-14 \x6cg:\x70r-6"} type="button" aria-expanded={openPanels.includes("_R_2kmh5fiv5ubt2ibatb_")} onClick={() => togglePanel("_R_2kmh5fiv5ubt2ibatb_")} aria-controls="_R_2kmh5fiv5ubt2ibatb_" aria-label="Module 8 - Thermal Physics">
                              <div className={"absolute top-1/2 \x2dtranslate-y-1/\x32 flex h-7 w-7 shrink-0 items-center justify-center right-5 \x6cg:\x73tatic \x6cg:\x72ight-auto \x6cg:\x74op-auto \x6cg:\x74ranslate-y-0"}>
                                <svg className="transition-transform duration-200 text-text-ink-tertiary" style={{ transitionTimingFunction: "cubic-bezier(0.87, 0, 0.13, 1)" }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="m9 18 6-6-6-6" />
                                </svg>
                              </div>
                              <div className={"flex w-full items-center gap-3 pr-2 \x6cg:\x63ontents"}>
                                <span className={"min-w-0 flex-1 text-left font-semibold transition-colors duration-200 ease-out text-1 \x6cg:\x74ext-2 text-text-brand-bold"}><span className="font-bold">Module 8</span> - Thermal Physics</span>
                              </div>
                              <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 7 completed" aria-label="Module 8 - Thermal Physics progress">
                                <div className={"relative h-full w-full \x6frigin-left"}>
                                  <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                    <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                  </div>
                                  <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                    <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                  </div>
                                </div>
                              </div>
                            </button>
                          </div>
                          <div className={"grid transition-[grid-template-rows,opacity] duration-200 ease-out \x6dotion-reduce:\x74ransition-none " + (openPanels.includes("_R_2kmh5fiv5ubt2ibatb_") ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")} id="_R_2kmh5fiv5ubt2ibatb_" hidden={!openPanels.includes("_R_2kmh5fiv5ubt2ibatb_")}>
                            <div className={"min-h-0 overflow-hidden transition-colors duration-500 ease-out \x67roup-hover/\x74opic:\x62g-overlay-black-subtle \x67roup-hover/\x74opic:\x64uration-150"}>
                              <div className="pb-4">
                                <div className={"flex overflow-hidden px-2 \x6cg:\x70l-9 \x6cg:\x70r-0"}>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/aHFtR01RT0M/8.1-the-temperature-scale">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>8.1 - The Temperature Scale</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 5 completed" aria-label="The Temperature Scale progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/S2hlQXFJUVg/8.2-changes-of-state">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>8.2 - Changes Of State</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 3 completed" aria-label="Changes Of State progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/c3BtYVVQWmo/8.3-specific-heat-capacity">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>8.3 - Specific Heat Capacity</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 7 completed" aria-label="Specific Heat Capacity progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5 \x62order-l \x62order-border-paper-subtle"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/a2hyS1ZCa1E/8.4-specific-latent-heat">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>8.4 - Specific Latent Heat</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 5 completed" aria-label="Specific Latent Heat progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/cllIZ3VlY0w/8.5-experimental-gas-laws">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>8.5 - Experimental Gas Laws</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 7 completed" aria-label="Experimental Gas Laws progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/V1lMcU1TZ1Q/8.6-ideal-gas-equation">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>8.6 - Ideal Gas Equation</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 3 completed" aria-label="Ideal Gas Equation progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5 \x62order-l \x62order-border-paper-subtle"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/REFkZ3NDbEk/8.7-kinetic-theory-of-gases">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>8.7 - Kinetic Theory Of Gases</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 7 completed" aria-label="Kinetic Theory Of Gases progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className="group/topic bg-surface-paper-raised" data-revision-motion-card="true">
                          <div className={"flex items-stretch \x62order-t \x62order-border-paper-subtle transition-colors duration-500 ease-out \x67roup-hover/\x74opic:\x62g-overlay-black-subtle \x67roup-hover/\x74opic:\x64uration-150"}>
                            <button className={"relative flex flex-1 min-w-0 cursor-pointer flex-col gap-2 py-4 pl-5 text-left \x6cg:\x66lex-row \x6cg:\x69tems-center \x6cg:\x67ap-4 \x6cg:\x70y-0 \x6cg:\x70l-6 \x6cg:\x68-17 pr-14 \x6cg:\x70r-6"} type="button" aria-expanded={openPanels.includes("_R_3kmh5fiv5ubt2ibatb_")} onClick={() => togglePanel("_R_3kmh5fiv5ubt2ibatb_")} aria-controls="_R_3kmh5fiv5ubt2ibatb_" aria-label="Module 9 - Gravitational Fields">
                              <div className={"absolute top-1/2 \x2dtranslate-y-1/\x32 flex h-7 w-7 shrink-0 items-center justify-center right-5 \x6cg:\x73tatic \x6cg:\x72ight-auto \x6cg:\x74op-auto \x6cg:\x74ranslate-y-0"}>
                                <svg className="transition-transform duration-200 text-text-ink-tertiary" style={{ transitionTimingFunction: "cubic-bezier(0.87, 0, 0.13, 1)" }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="m9 18 6-6-6-6" />
                                </svg>
                              </div>
                              <div className={"flex w-full items-center gap-3 pr-2 \x6cg:\x63ontents"}>
                                <span className={"min-w-0 flex-1 text-left font-semibold transition-colors duration-200 ease-out text-1 \x6cg:\x74ext-2 text-text-brand-bold"}><span className="font-bold">Module 9</span> - Gravitational Fields</span>
                              </div>
                              <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 5 completed" aria-label="Module 9 - Gravitational Fields progress">
                                <div className={"relative h-full w-full \x6frigin-left"}>
                                  <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                    <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                  </div>
                                  <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                    <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                  </div>
                                </div>
                              </div>
                            </button>
                          </div>
                          <div className={"grid transition-[grid-template-rows,opacity] duration-200 ease-out \x6dotion-reduce:\x74ransition-none " + (openPanels.includes("_R_3kmh5fiv5ubt2ibatb_") ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")} id="_R_3kmh5fiv5ubt2ibatb_" hidden={!openPanels.includes("_R_3kmh5fiv5ubt2ibatb_")}>
                            <div className={"min-h-0 overflow-hidden transition-colors duration-500 ease-out \x67roup-hover/\x74opic:\x62g-overlay-black-subtle \x67roup-hover/\x74opic:\x64uration-150"}>
                              <div className="pb-4">
                                <div className={"flex overflow-hidden px-2 \x6cg:\x70l-9 \x6cg:\x70r-0"}>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/UHlaakpUV3o/9.1-uniform-radial-fields">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>9.1 - Uniform &amp; Radial Fields</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 3 completed" aria-label={"Uniform & Radial Fields progress"}>
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/RWRYclVNV24/9.2-newton-s-law">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>9.2 - Newton's Law</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Newton's Law progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5 \x62order-l \x62order-border-paper-subtle"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/WHhTcFlGWmY/9.3-gravitational-field-strength">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>9.3 - Gravitational Field Strength</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Gravitational Field Strength progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/ck1HbFJDdkc/9.4-gravitational-potential">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>9.4 - Gravitational Potential</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 7 completed" aria-label="Gravitational Potential progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5 \x62order-l \x62order-border-paper-subtle"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/T293WE1oaXo/9.5-orbits-of-planets-satellites">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>9.5 - Orbits Of Planets &amp; Satellites</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 5 completed" aria-label={"Orbits Of Planets & Satellites progress"}>
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className="group/topic bg-surface-paper-raised" data-revision-motion-card="true">
                          <div className={"flex items-stretch \x62order-t \x62order-border-paper-subtle transition-colors duration-500 ease-out \x67roup-hover/\x74opic:\x62g-overlay-black-subtle \x67roup-hover/\x74opic:\x64uration-150"}>
                            <button className={"relative flex flex-1 min-w-0 cursor-pointer flex-col gap-2 py-4 pl-5 text-left \x6cg:\x66lex-row \x6cg:\x69tems-center \x6cg:\x67ap-4 \x6cg:\x70y-0 \x6cg:\x70l-6 \x6cg:\x68-17 pr-14 \x6cg:\x70r-6"} type="button" aria-expanded={openPanels.includes("_R_4kmh5fiv5ubt2ibatb_")} onClick={() => togglePanel("_R_4kmh5fiv5ubt2ibatb_")} aria-controls="_R_4kmh5fiv5ubt2ibatb_" aria-label="Module 10 - Electric Fields">
                              <div className={"absolute top-1/2 \x2dtranslate-y-1/\x32 flex h-7 w-7 shrink-0 items-center justify-center right-5 \x6cg:\x73tatic \x6cg:\x72ight-auto \x6cg:\x74op-auto \x6cg:\x74ranslate-y-0"}>
                                <svg className="transition-transform duration-200 text-text-ink-tertiary" style={{ transitionTimingFunction: "cubic-bezier(0.87, 0, 0.13, 1)" }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="m9 18 6-6-6-6" />
                                </svg>
                              </div>
                              <div className={"flex w-full items-center gap-3 pr-2 \x6cg:\x63ontents"}>
                                <span className={"min-w-0 flex-1 text-left font-semibold transition-colors duration-200 ease-out text-1 \x6cg:\x74ext-2 text-text-brand-bold"}><span className="font-bold">Module 10</span> - Electric Fields</span>
                              </div>
                              <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 6 completed" aria-label="Module 10 - Electric Fields progress">
                                <div className={"relative h-full w-full \x6frigin-left"}>
                                  <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                    <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                  </div>
                                  <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                    <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                  </div>
                                </div>
                              </div>
                            </button>
                          </div>
                          <div className={"grid transition-[grid-template-rows,opacity] duration-200 ease-out \x6dotion-reduce:\x74ransition-none " + (openPanels.includes("_R_4kmh5fiv5ubt2ibatb_") ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")} id="_R_4kmh5fiv5ubt2ibatb_" hidden={!openPanels.includes("_R_4kmh5fiv5ubt2ibatb_")}>
                            <div className={"min-h-0 overflow-hidden transition-colors duration-500 ease-out \x67roup-hover/\x74opic:\x62g-overlay-black-subtle \x67roup-hover/\x74opic:\x64uration-150"}>
                              <div className="pb-4">
                                <div className={"flex overflow-hidden px-2 \x6cg:\x70l-9 \x6cg:\x70r-0"}>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/aE1tamlWaW8/10.1-coulomb-s-law">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>10.1 - Coulomb's Law</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 5 completed" aria-label="Coulomb's Law progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/V1JqZW9aa1E/10.2-electric-field-strength">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>10.2 - Electric Field Strength</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 5 completed" aria-label="Electric Field Strength progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5 \x62order-l \x62order-border-paper-subtle"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/TnNTQ1VCcWQ/10.3-electric-potential">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>10.3 - Electric Potential</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 5 completed" aria-label="Electric Potential progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/akpPUEdqd20/10.4-capacitance">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>10.4 - Capacitance</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Capacitance progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5 \x62order-l \x62order-border-paper-subtle"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/dXZNUE16VXg/10.5-energy-stored-in-a-capacitor">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>10.5 - Energy Stored In A Capacitor</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Energy Stored In A Capacitor progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/RkhCd0RwUHQ/10.6-capacitor-charge-discharge">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>10.6 - Capacitor Charge &amp; Discharge</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 5 completed" aria-label={"Capacitor Charge & Discharge progress"}>
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className="group/topic bg-surface-paper-raised" data-revision-motion-card="true">
                          <div className={"flex items-stretch \x62order-t \x62order-border-paper-subtle transition-colors duration-500 ease-out \x67roup-hover/\x74opic:\x62g-overlay-black-subtle \x67roup-hover/\x74opic:\x64uration-150"}>
                            <button className={"relative flex flex-1 min-w-0 cursor-pointer flex-col gap-2 py-4 pl-5 text-left \x6cg:\x66lex-row \x6cg:\x69tems-center \x6cg:\x67ap-4 \x6cg:\x70y-0 \x6cg:\x70l-6 \x6cg:\x68-17 pr-14 \x6cg:\x70r-6"} type="button" aria-expanded={openPanels.includes("_R_5kmh5fiv5ubt2ibatb_")} onClick={() => togglePanel("_R_5kmh5fiv5ubt2ibatb_")} aria-controls="_R_5kmh5fiv5ubt2ibatb_" aria-label="Module 11 - Magnetic Fields">
                              <div className={"absolute top-1/2 \x2dtranslate-y-1/\x32 flex h-7 w-7 shrink-0 items-center justify-center right-5 \x6cg:\x73tatic \x6cg:\x72ight-auto \x6cg:\x74op-auto \x6cg:\x74ranslate-y-0"}>
                                <svg className="transition-transform duration-200 text-text-ink-tertiary" style={{ transitionTimingFunction: "cubic-bezier(0.87, 0, 0.13, 1)" }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="m9 18 6-6-6-6" />
                                </svg>
                              </div>
                              <div className={"flex w-full items-center gap-3 pr-2 \x6cg:\x63ontents"}>
                                <span className={"min-w-0 flex-1 text-left font-semibold transition-colors duration-200 ease-out text-1 \x6cg:\x74ext-2 text-text-brand-bold"}><span className="font-bold">Module 11</span> - Magnetic Fields</span>
                              </div>
                              <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 8 completed" aria-label="Module 11 - Magnetic Fields progress">
                                <div className={"relative h-full w-full \x6frigin-left"}>
                                  <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                    <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                  </div>
                                  <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                    <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                  </div>
                                </div>
                              </div>
                            </button>
                          </div>
                          <div className={"grid transition-[grid-template-rows,opacity] duration-200 ease-out \x6dotion-reduce:\x74ransition-none " + (openPanels.includes("_R_5kmh5fiv5ubt2ibatb_") ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")} id="_R_5kmh5fiv5ubt2ibatb_" hidden={!openPanels.includes("_R_5kmh5fiv5ubt2ibatb_")}>
                            <div className={"min-h-0 overflow-hidden transition-colors duration-500 ease-out \x67roup-hover/\x74opic:\x62g-overlay-black-subtle \x67roup-hover/\x74opic:\x64uration-150"}>
                              <div className="pb-4">
                                <div className={"flex overflow-hidden px-2 \x6cg:\x70l-9 \x6cg:\x70r-0"}>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/dHR0bXVyQWc/11.1-magnetic-fields">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>11.1 - Magnetic Fields</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 3 completed" aria-label="Magnetic Fields progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/Q1ViZWRIcnk/11.2-fleming-s-left-hand-rule">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>11.2 - Fleming's Left Hand rule</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Fleming's Left Hand rule progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/SmNaenlNaXg/11.3-moving-charges-in-a-magnetic-field">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>11.3 - Moving Charges In A Magnetic Field</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 7 completed" aria-label="Moving Charges In A Magnetic Field progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5 \x62order-l \x62order-border-paper-subtle"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/bEZkQXd6eUY/11.4-faraday-s-law">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>11.4 - Faraday's Law</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 5 completed" aria-label="Faraday's Law progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/cXNiY2ZBWG8/11.5-lenz-s-law">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>11.5 - Lenz's Law</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 3 completed" aria-label="Lenz's Law progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/dERkRktFcko/11.6-the-a.c.-generator">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>11.6 - The A.C. Generator</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 5 completed" aria-label="The A.C. Generator progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5 \x62order-l \x62order-border-paper-subtle"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/ZGJ3UUZkVEM/11.7-alternating-currents">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>11.7 - Alternating Currents</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 6 completed" aria-label="Alternating Currents progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/ZVJEa2tVc0U/11.8-the-operation-of-a-transformer">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>11.8 - The Operation Of A Transformer</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 5 completed" aria-label="The Operation Of A Transformer progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className="group/topic bg-surface-paper-raised" data-revision-motion-card="true">
                          <div className={"flex items-stretch \x62order-t \x62order-border-paper-subtle transition-colors duration-500 ease-out \x67roup-hover/\x74opic:\x62g-overlay-black-subtle \x67roup-hover/\x74opic:\x64uration-150"}>
                            <button className={"relative flex flex-1 min-w-0 cursor-pointer flex-col gap-2 py-4 pl-5 text-left \x6cg:\x66lex-row \x6cg:\x69tems-center \x6cg:\x67ap-4 \x6cg:\x70y-0 \x6cg:\x70l-6 \x6cg:\x68-17 pr-14 \x6cg:\x70r-6"} type="button" aria-expanded={openPanels.includes("_R_6kmh5fiv5ubt2ibatb_")} onClick={() => togglePanel("_R_6kmh5fiv5ubt2ibatb_")} aria-controls="_R_6kmh5fiv5ubt2ibatb_" aria-label="Module 12 - Nuclear Physics">
                              <div className={"absolute top-1/2 \x2dtranslate-y-1/\x32 flex h-7 w-7 shrink-0 items-center justify-center right-5 \x6cg:\x73tatic \x6cg:\x72ight-auto \x6cg:\x74op-auto \x6cg:\x74ranslate-y-0"}>
                                <svg className="transition-transform duration-200 text-text-ink-tertiary" style={{ transitionTimingFunction: "cubic-bezier(0.87, 0, 0.13, 1)" }} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <path d="m9 18 6-6-6-6" />
                                </svg>
                              </div>
                              <div className={"flex w-full items-center gap-3 pr-2 \x6cg:\x63ontents"}>
                                <span className={"min-w-0 flex-1 text-left font-semibold transition-colors duration-200 ease-out text-1 \x6cg:\x74ext-2 text-text-brand-bold"}><span className="font-bold">Module 12</span> - Nuclear Physics</span>
                              </div>
                              <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 11 completed" aria-label="Module 12 - Nuclear Physics progress">
                                <div className={"relative h-full w-full \x6frigin-left"}>
                                  <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                    <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                  </div>
                                  <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                    <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                  </div>
                                </div>
                              </div>
                            </button>
                          </div>
                          <div className={"grid transition-[grid-template-rows,opacity] duration-200 ease-out \x6dotion-reduce:\x74ransition-none " + (openPanels.includes("_R_6kmh5fiv5ubt2ibatb_") ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")} id="_R_6kmh5fiv5ubt2ibatb_" hidden={!openPanels.includes("_R_6kmh5fiv5ubt2ibatb_")}>
                            <div className={"min-h-0 overflow-hidden transition-colors duration-500 ease-out \x67roup-hover/\x74opic:\x62g-overlay-black-subtle \x67roup-hover/\x74opic:\x64uration-150"}>
                              <div className="pb-4">
                                <div className={"flex overflow-hidden px-2 \x6cg:\x70l-9 \x6cg:\x70r-0"}>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/U3lqak53RmY/12.1-rutherford-scattering">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>12.1 - Rutherford Scattering</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Rutherford Scattering progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/elNPV3lEaWU/12.2-alpha-beta-gamma-radiation">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>12.2 - Alpha, Beta &amp; Gamma Radiation</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 6 completed" aria-label={"Alpha, Beta & Gamma Radiation progress"}>
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/dG9kRVRrRkM/12.3-nuclear-radius">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>12.3 - Nuclear Radius</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Nuclear Radius progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/VWJrVklHc3I/12.4-radioactive-decay">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>12.4 - Radioactive Decay</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Radioactive Decay progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5 \x62order-l \x62order-border-paper-subtle"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/dUNHSG9lYW8/12.5-activity">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>12.5 - Activity</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Activity progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/eVZEZW1ES3o/12.6-exponential-decay-equations">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>12.6 - Exponential Decay Equations</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Exponential Decay Equations progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/Vm5YeEZRbVE/12.7-nuclear-instability">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>12.7 - Nuclear Instability</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 3 completed" aria-label="Nuclear Instability progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/UFNQSXpNTFA/12.8-binding-energy">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>12.8 - Binding Energy</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Binding Energy progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                  <div className={"flex min-w-0 flex-1 flex-col px-2 \x6cg:\x70x-5 \x62order-l \x62order-border-paper-subtle"}>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/Y0J5clVMckU/12.9-nuclear-fission">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>12.9 - Nuclear Fission</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 3 completed" aria-label="Nuclear Fission progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/clNsT1JBaFk/12.10-nuclear-fusion">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>12.10 - Nuclear Fusion</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 4 completed" aria-label="Nuclear Fusion progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                    <a className="flex w-full flex-col gap-2.5 rounded-md p-3 group cursor-pointer text-left transition-colors duration-500 ease-out hover:bg-overlay-black-default hover:duration-150" href="/courses/alevel/physics/aqa/notes/ekR2a1NaUm0/12.11-nuclear-reactor">
                                      <span className={"min-w-0 w-full flex-1 truncate text-1 font-semibold text-text-brand-bold transition-colors duration-500 ease-out \x67roup-hover:\x74ext-text-brand-primary \x67roup-hover:\x64uration-150"}>12.11 - Nuclear Reactor</span>
                                      <div className="shrink-0">
                                        <div className="isolate w-[120px] overflow-clip rounded-round bg-surface-paper-sunken" style={{ height: "9px" }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} aria-valuetext="0 of 6 completed" aria-label="Nuclear Reactor progress">
                                          <div className={"relative h-full w-full \x6frigin-left"}>
                                            <div className={"absolute \x69nset-y-0 left-0 z-20 overflow-clip rounded-round bg-surface-incorrect-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                            <div className={"absolute \x69nset-y-0 left-0 z-30 overflow-clip rounded-round bg-surface-brand-bold transition-[width,background-color] duration-300 ease-out \x6dotion-reduce:\x74ransition-none"} style={{ width: "0%" }}>
                                              <span className="pointer-events-none absolute rounded-round" style={{ top: "2.57143px", height: "2.57143px", left: "5.14286px", right: "5.14286px", backgroundColor: "rgba(255, 255, 255, 0.3)" }} aria-hidden="true" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </a>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={"mt-14 px-6 \x6dd:\x6dt-16 \x6dd:\x70x-0"} data-seo-extended="true">
              <svg className="h-0.5 w-full" aria-hidden="true">
                <line x1="0" y1="1" x2="100%" y2="1" stroke="var(--color-border-paper-default)" strokeWidth="1.5" strokeDasharray="8 8" />
              </svg>
              <div className={"mt-14 \x6dd:\x6dt-16"}>
                <ImportedSection />
              </div>
            </div>
          </div>
        </main>
      </div>
      <div className={"cog-cookie-banner pointer-events-auto fixed z-[10000] \x6futline-none bottom-[10px] left-[10px] right-[10px] \x74ablet:\x6ceft-auto \x74ablet:\x72ight-5 \x74ablet:\x62ottom-5 \x74ablet:\x77-[\x3380px]"} style={{ opacity: "1", transform: "none" }} role="dialog" aria-label="Cookie consent" aria-modal="false" tabIndex={-1}>
        <span className={"whitespace-nowrap rounded-[6px] \x62order-2 px-2.5 py-2 font-logo text-1 \x62order-border-paper-default bg-surface-paper-raised text-text-brand-bold \x72otate-[\x2d0.\x3858deg] absolute -top-3.5 left-4 z-10 max-w-[calc(100%_-_2rem)] truncate"}>Cookies</span>
        <div className={"flex w-full flex-col gap-4 rounded-md \x62order-2 \x62order-border-paper-default bg-surface-paper-raised px-5 pb-5 pt-8 \x73hadow-[\x36px_6px_0_0_var(\x2d-color-overlay-black-default)]"}>
          <p className="text-1 text-text-ink-secondary w-full">We use cookies to improve your experience. Learn more in our <a className="font-bold underline [text-decoration-skip-ink:none]" href="/privacy">privacy policy</a>.</p>
          <div className={"flex flex-col \x74ablet:\x66lex-row gap-2 w-full"}>
            <button className={"inline-flex items-center justify-center overflow-clip font-semibold cursor-pointer \x73elect-none transition-colors duration-150 \x64isabled:\x63ursor-not-allowed \x66ocus-visible:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-state-focus-ring \x66ocus-visible:\x72ing-offset-2 rounded-xs \x62order \x62order-action-outline-line text-action-outline-text hover:bg-overlay-black-default \x64isabled:\x62order-disabled-border disabled:text-text-ink-placeholder \x64isabled:\x62g-transparent \x68-input-xs px-5 gap-2 text-1 \x74ablet:\x66lex-1 whitespace-nowrap"} type="button" data-variant="outline">Reject non-essential</button>
            <button className={"inline-flex items-center justify-center overflow-clip font-semibold cursor-pointer \x73elect-none transition-colors duration-150 \x64isabled:\x63ursor-not-allowed \x66ocus-visible:\x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-state-focus-ring \x66ocus-visible:\x72ing-offset-2 rounded-xs bg-action-secondary-bg text-action-secondary-text hover:bg-action-secondary-bg-hover disabled:bg-disabled-surface disabled:text-text-ink-placeholder \x68-input-xs px-5 gap-2 text-1 \x74ablet:\x66lex-1 whitespace-nowrap"} type="button" data-variant="secondary">Accept all cookies</button>
          </div>
        </div>
      </div>
      <button className={"fixed right-5 z-30 flex h-11 w-11 cursor-pointer items-center justify-center rounded-round \x62order \x62order-border-paper-default bg-surface-paper-raised \x73hadow-md transition-all hover:bg-surface-paper-sunken \x68over:\x73hadow-lg \x61ctive:\x73cale-95 \x64ark:\x68over:\x62g-surface-paper-emphasis bottom-5 \x6dax-md:\x68idden"} type="button" aria-label="Send feedback" data-screenshot-ignore="true" data-state="closed">
        <svg className="text-text-ink-secondary" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
          <path d="m21.854 2.147-10.94 10.939" />
        </svg>
      </button>
      <output className={"pointer-events-none fixed bottom-[max(24px,env(safe-area-inset-bottom))] right-4 left-4 z-[110] flex justify-end \x6dd:\x6ceft-auto \x6dd:\x72ight-6"} aria-live="polite" aria-atomic="false">
        <div className={"flex max-w-full flex-col items-end gap-3 \x6dd:\x67ap-4"} />
      </output>
      <div className={"pointer-events-none fixed \x69nset-x-4 bottom-4 z-[110] flex flex-col gap-2 \x74ablet:\x69nset-x-auto \x74ablet:\x62ottom-6 \x74ablet:\x72ight-6"} aria-live="polite" />
      <div className={"w-[418px] max-h-[calc(100vh-100px)] overflow-y-auto z-50 rounded-lg \x73hadow-xl \x62order-[\x30.\x35px] \x62order-border-paper-default bg-surface-paper-raised overflow-x-clip \x64ata-[\x73tate=\x6fpen]:\x61nimate-in \x64ata-[\x73tate=\x63losed]:\x61nimate-out \x64ata-[\x73tate=\x63losed]:\x66ade-out-0 \x64ata-[\x73tate=\x6fpen]:\x66ade-in-0 \x6frigin-center duration-150 ease-[ease] \x64ata-[\x73tate=\x6fpen]:\x7aoom-in-95 \x64ata-[\x73tate=\x63losed]:\x7aoom-out-95 \x6dotion-reduce:\x61nimate-none"} data-state={openMenu0 === "observed-0" ? "open" : ("open")} hidden={openMenu0 === "observed-0" ? undefined : (true)} ref={node => { menuRoot0.current = node; }} style={openMenu0 === "observed-0" ? { "--radix-popover-content-transform-origin": "var(--radix-popper-transform-origin)", "--radix-popover-content-available-width": "var(--radix-popper-available-width)", "--radix-popover-content-available-height": "var(--radix-popper-available-height)", "--radix-popover-trigger-width": "var(--radix-popper-anchor-width)", "--radix-popover-trigger-height": "var(--radix-popper-anchor-height)" } as CSSProperties : ({ "--radix-popover-content-transform-origin": "var(--radix-popper-transform-origin)", "--radix-popover-content-available-width": "var(--radix-popper-available-width)", "--radix-popover-content-available-height": "var(--radix-popper-available-height)", "--radix-popover-trigger-width": "var(--radix-popper-anchor-width)", "--radix-popover-trigger-height": "var(--radix-popper-anchor-height)", display: "none" } as CSSProperties)} data-side="bottom" data-align="start" role="dialog" id="radix-_r_3_" aria-label="Find my course" tabIndex={-1} data-site-import-observed-popup="">
        <div>
          <div className={"flex items-start gap-4 \x62order-b-[\x30.\x35px] \x62order-border-paper-default px-6 py-4 bg-surface-ink-sunken"}>
            <div className="flex flex-wrap items-start gap-[6px]">
              <div className="flex items-center gap-[6px]">
                <span className="text-1 text-text-ink-primary">Resources</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col px-3">
            <div className="flex flex-col py-2.5">
              <p className="px-3 py-2 text-1 font-semibold text-text-ink-tertiary">Select course</p>
              <button className="flex w-full items-center gap-3 px-3 py-2.5 rounded-sm text-left transition-colors duration-150 hover:bg-overlay-black-default" type="button">
                <span className="flex-1 text-2 font-semibold text-text-ink-primary">KS3</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-ink-secondary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
              <button className="flex w-full items-center gap-3 px-3 py-2.5 rounded-sm text-left transition-colors duration-150 hover:bg-overlay-black-default" type="button">
                <span className="flex-1 text-2 font-semibold text-text-ink-primary">GCSE</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-ink-secondary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
              <button className="flex w-full items-center gap-3 px-3 py-2.5 rounded-sm text-left transition-colors duration-150 hover:bg-overlay-black-default" type="button">
                <span className="flex-1 text-2 font-semibold text-text-ink-primary">A-Level</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-ink-secondary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
              <button className="flex w-full items-center gap-3 px-3 py-2.5 rounded-sm text-left transition-colors duration-150 hover:bg-overlay-black-default" type="button">
                <span className="flex-1 text-2 font-semibold text-text-ink-primary">IB</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-ink-secondary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
              <button className="flex w-full items-center gap-3 px-3 py-2.5 rounded-sm text-left transition-colors duration-150 hover:bg-overlay-black-default" type="button">
                <span className="flex-1 text-2 font-semibold text-text-ink-primary">Entrance Exams</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-ink-secondary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
              <button className="flex w-full items-center gap-3 px-3 py-2.5 rounded-sm text-left transition-colors duration-150 hover:bg-overlay-black-default" type="button">
                <span className="flex-1 text-2 font-semibold text-text-ink-primary">US Sciences</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-ink-secondary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
              <button className="flex w-full items-center gap-3 px-3 py-2.5 rounded-sm text-left transition-colors duration-150 hover:bg-overlay-black-default" type="button">
                <span className="flex-1 text-2 font-semibold text-text-ink-primary">US AP</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-ink-secondary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function ImportedSection() {
  const [openPanels, setOpenPanels] = useState<string[]>([]);
  const togglePanel = (id: string) => setOpenPanels(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);
  return (
    <section className="relative">
      <span className={"whitespace-nowrap rounded-[6px] \x62order-2 px-2.5 py-2 font-logo text-1 \x62order-border-paper-default bg-surface-paper-raised text-text-brand-bold \x72otate-[\x2d0.\x3858deg] absolute -top-3.5 left-4 z-10 max-w-[calc(100%_-_2rem)] truncate"}>FAQs</span>
      <div className={"overflow-clip rounded-md \x62order-2 \x62order-border-paper-default bg-surface-paper-raised \x73hadow-paper"} data-accordion-root="" data-orientation="vertical">
        <div className={"group/item transition-colors hover:bg-surface-paper-canvas \x64ata-[\x73tate=\x6fpen]:\x62g-surface-paper-canvas \x69n-[.\x64ark]:\x68over:\x62g-surface-paper-emphasis \x69n-[.\x64ark]:\x64ata-[\x73tate=\x6fpen]:\x62g-surface-paper-emphasis cognito-accordion-item \x62order-b \x62order-border-paper-subtle [contain-intrinsic-size:auto_88px]"} data-state="closed" id="aqa-physics-notes-overview">
          <h3 className="m-0" data-state="closed">
            <button className={"group flex w-full cursor-pointer items-center justify-between gap-4 text-left \x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-inset px-6 py-6 \x66ocus-visible:\x72ing-action-primary-bg"} style={{ paddingTop: "42px" }} type="button" id="_R_57h5fiv5ubt2ibatb_-trigger-0" data-accordion-trigger="" data-state="closed" aria-expanded={openPanels.includes("_R_57h5fiv5ubt2ibatb_-panel-0")} onClick={() => togglePanel("_R_57h5fiv5ubt2ibatb_-panel-0")} aria-controls="_R_57h5fiv5ubt2ibatb_-panel-0">
              <span className={"text-left transition-colors text-2 leading-[1.4] font-semibold text-text-ink-primary \x67roup-focus-visible:\x74ext-text-brand-primary"}>What does AQA A-Level Physics cover?</span>
              <svg className={"shrink-0 transition-[transform,color] duration-200 \x67roup-data-[\x73tate=\x6fpen]/\x69tem:\x72otate-180 h-5 w-5 text-text-ink-primary \x67roup-focus-visible:\x74ext-text-brand-primary"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </h3>
          <div className={"grid transition-[grid-template-rows,opacity] duration-200 ease-out \x6dotion-reduce:\x74ransition-none " + (openPanels.includes("_R_57h5fiv5ubt2ibatb_-panel-0") ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")} id="_R_57h5fiv5ubt2ibatb_-panel-0" role="region" aria-labelledby="_R_57h5fiv5ubt2ibatb_-trigger-0" hidden={!openPanels.includes("_R_57h5fiv5ubt2ibatb_-panel-0")}>
            <div className="min-h-0 overflow-hidden">
              <div className="bg-transparent px-6 pb-6">
                <div className="text-2 leading-[1.6] font-medium text-text-ink-secondary">
                  <div className="text-2 font-normal leading-[1.6] text-text-ink-secondary">
                    <p className="mb-3 last:mb-0">AQA A-Level Physics (7408) covers eight core topic areas, spread across papers 1 and 2, plus one optional topic that you choose for paper 3.</p>
                    <div className="mb-3 overflow-x-auto last:mb-0">
                      <table className={"w-full border-collapse \x62order \x62order-border-paper-default text-left"}>
                        <thead>
                          <tr>
                            <th className={"\x62order \x62order-border-paper-subtle bg-surface-paper-sunken px-3 py-2 text-left text-1 font-semibold"}>Core topics</th>
                            <th className={"\x62order \x62order-border-paper-subtle bg-surface-paper-sunken px-3 py-2 text-left text-1 font-semibold"}>Optional topics (choose one)</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className={"\x62order \x62order-border-paper-subtle px-3 py-2 text-2"}>Measurements and their errors</td>
                            <td className={"\x62order \x62order-border-paper-subtle px-3 py-2 text-2"}>Astrophysics</td>
                          </tr>
                          <tr>
                            <td className={"\x62order \x62order-border-paper-subtle px-3 py-2 text-2"}>Particles and radiation</td>
                            <td className={"\x62order \x62order-border-paper-subtle px-3 py-2 text-2"}>Medical physics</td>
                          </tr>
                          <tr>
                            <td className={"\x62order \x62order-border-paper-subtle px-3 py-2 text-2"}>Waves</td>
                            <td className={"\x62order \x62order-border-paper-subtle px-3 py-2 text-2"}>Engineering physics</td>
                          </tr>
                          <tr>
                            <td className={"\x62order \x62order-border-paper-subtle px-3 py-2 text-2"}>Mechanics and materials</td>
                            <td className={"\x62order \x62order-border-paper-subtle px-3 py-2 text-2"}>Turning points in physics</td>
                          </tr>
                          <tr>
                            <td className={"\x62order \x62order-border-paper-subtle px-3 py-2 text-2"}>Electricity</td>
                            <td className={"\x62order \x62order-border-paper-subtle px-3 py-2 text-2"}>Electronics</td>
                          </tr>
                          <tr>
                            <td className={"\x62order \x62order-border-paper-subtle px-3 py-2 text-2"}>Further mechanics and thermal physics</td>
                            <td className={"\x62order \x62order-border-paper-subtle px-3 py-2 text-2"} />
                          </tr>
                          <tr>
                            <td className={"\x62order \x62order-border-paper-subtle px-3 py-2 text-2"}>Fields and their consequences</td>
                            <td className={"\x62order \x62order-border-paper-subtle px-3 py-2 text-2"} />
                          </tr>
                          <tr>
                            <td className={"\x62order \x62order-border-paper-subtle px-3 py-2 text-2"}>Nuclear physics</td>
                            <td className={"\x62order \x62order-border-paper-subtle px-3 py-2 text-2"} />
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <p className="mb-3 last:mb-0">The course also includes 12 required practicals and a Practical Endorsement, which earns a separate Pass/Fail grade on your certificate alongside your A*–E grade. Our notes cover all the core content in depth, so we'd suggest working through them alongside your school teaching to build a solid understanding of each section.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={"group/item transition-colors hover:bg-surface-paper-canvas \x64ata-[\x73tate=\x6fpen]:\x62g-surface-paper-canvas \x69n-[.\x64ark]:\x68over:\x62g-surface-paper-emphasis \x69n-[.\x64ark]:\x64ata-[\x73tate=\x6fpen]:\x62g-surface-paper-emphasis cognito-accordion-item \x62order-b \x62order-border-paper-subtle [contain-intrinsic-size:auto_88px]"} data-state="closed" id="aqa-physics-notes-practical-assessment">
          <h3 className="m-0" data-state="closed">
            <button className={"group flex w-full cursor-pointer items-center justify-between gap-4 text-left \x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-inset px-6 py-6 \x66ocus-visible:\x72ing-action-primary-bg"} type="button" id="_R_57h5fiv5ubt2ibatb_-trigger-1" data-accordion-trigger="" data-state="closed" aria-expanded={openPanels.includes("_R_57h5fiv5ubt2ibatb_-panel-1")} onClick={() => togglePanel("_R_57h5fiv5ubt2ibatb_-panel-1")} aria-controls="_R_57h5fiv5ubt2ibatb_-panel-1">
              <span className={"text-left transition-colors text-2 leading-[1.4] font-semibold text-text-ink-primary \x67roup-focus-visible:\x74ext-text-brand-primary"}>How is practical work assessed in AQA A-Level Physics?</span>
              <svg className={"shrink-0 transition-[transform,color] duration-200 \x67roup-data-[\x73tate=\x6fpen]/\x69tem:\x72otate-180 h-5 w-5 text-text-ink-primary \x67roup-focus-visible:\x74ext-text-brand-primary"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </h3>
          <div className={"grid transition-[grid-template-rows,opacity] duration-200 ease-out \x6dotion-reduce:\x74ransition-none " + (openPanels.includes("_R_57h5fiv5ubt2ibatb_-panel-1") ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")} id="_R_57h5fiv5ubt2ibatb_-panel-1" role="region" aria-labelledby="_R_57h5fiv5ubt2ibatb_-trigger-1" hidden={!openPanels.includes("_R_57h5fiv5ubt2ibatb_-panel-1")}>
            <div className="min-h-0 overflow-hidden">
              <div className="bg-transparent px-6 pb-6">
                <div className="text-2 leading-[1.6] font-medium text-text-ink-secondary">
                  <div className="text-2 font-normal leading-[1.6] text-text-ink-secondary">
                    <p className="mb-3 last:mb-0">AQA A-Level Physics assesses practical work in two ways: through the Practical Endorsement and through written exam questions across all three papers.</p>
                    <p className="mb-3 last:mb-0">During your course, you will complete 12 required practicals in the lab, building the hands-on skills AQA expects you to develop over two years. The Practical Endorsement is a separate Pass/Fail that appears alongside your A*–E grade on your certificate, assessed by your teacher based on your lab work rather than in the final exams.</p>
                    <p className="mb-3 last:mb-0">In the written exams, practical skills are tested across papers 1, 2 and 3. Paper 3 is worth paying close attention to here, as it includes a compulsory section of 45 marks on practical skills and data analysis. Being confident with experimental design, variables, uncertainty, and evaluating results is worth investing time in. Our notes and our exam practice are a great place to work through the kinds of practical questions you will see on the day.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={"group/item transition-colors hover:bg-surface-paper-canvas \x64ata-[\x73tate=\x6fpen]:\x62g-surface-paper-canvas \x69n-[.\x64ark]:\x68over:\x62g-surface-paper-emphasis \x69n-[.\x64ark]:\x64ata-[\x73tate=\x6fpen]:\x62g-surface-paper-emphasis cognito-accordion-item \x62order-b \x62order-border-paper-subtle [contain-intrinsic-size:auto_88px]"} data-state="closed" id="aqa-physics-notes-where-to-start">
          <h3 className="m-0" data-state="closed">
            <button className={"group flex w-full cursor-pointer items-center justify-between gap-4 text-left \x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-inset px-6 py-6 \x66ocus-visible:\x72ing-action-primary-bg"} type="button" id="_R_57h5fiv5ubt2ibatb_-trigger-2" data-accordion-trigger="" data-state="closed" aria-expanded={openPanels.includes("_R_57h5fiv5ubt2ibatb_-panel-2")} onClick={() => togglePanel("_R_57h5fiv5ubt2ibatb_-panel-2")} aria-controls="_R_57h5fiv5ubt2ibatb_-panel-2">
              <span className={"text-left transition-colors text-2 leading-[1.4] font-semibold text-text-ink-primary \x67roup-focus-visible:\x74ext-text-brand-primary"}>Where should I start with A-Level Physics revision?</span>
              <svg className={"shrink-0 transition-[transform,color] duration-200 \x67roup-data-[\x73tate=\x6fpen]/\x69tem:\x72otate-180 h-5 w-5 text-text-ink-primary \x67roup-focus-visible:\x74ext-text-brand-primary"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </h3>
          <div className={"grid transition-[grid-template-rows,opacity] duration-200 ease-out \x6dotion-reduce:\x74ransition-none " + (openPanels.includes("_R_57h5fiv5ubt2ibatb_-panel-2") ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")} id="_R_57h5fiv5ubt2ibatb_-panel-2" role="region" aria-labelledby="_R_57h5fiv5ubt2ibatb_-trigger-2" hidden={!openPanels.includes("_R_57h5fiv5ubt2ibatb_-panel-2")}>
            <div className="min-h-0 overflow-hidden">
              <div className="bg-transparent px-6 pb-6">
                <div className="text-2 leading-[1.6] font-medium text-text-ink-secondary">
                  <div className="text-2 font-normal leading-[1.6] text-text-ink-secondary">
                    <p className="mb-3 last:mb-0">Starting with Sections 1–5 (Measurements and their errors, Particles and radiation, Waves, Mechanics and materials, and Electricity) is a natural first move, since these underpin the whole course and are directly assessed in paper 1. Our notes cover each of these sections in detail, so you can work through the content systematically and spot any gaps before they become a problem.</p>
                    <p className="mb-3 last:mb-0">We'd suggest using active recall as you go: read through a topic in our notes, close them, and write down everything you can remember, then check what you missed. Once you feel confident on Sections 1–5, you can move into the Year 2 content covering Further mechanics and thermal physics, Fields and their consequences, and Nuclear physics, and then add your chosen optional topic for paper 3.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={"group/item transition-colors hover:bg-surface-paper-canvas \x64ata-[\x73tate=\x6fpen]:\x62g-surface-paper-canvas \x69n-[.\x64ark]:\x68over:\x62g-surface-paper-emphasis \x69n-[.\x64ark]:\x64ata-[\x73tate=\x6fpen]:\x62g-surface-paper-emphasis cognito-accordion-item \x62order-b \x62order-border-paper-subtle [contain-intrinsic-size:auto_88px]"} data-state="closed" id="aqa-physics-notes-papers">
          <h3 className="m-0" data-state="closed">
            <button className={"group flex w-full cursor-pointer items-center justify-between gap-4 text-left \x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-inset px-6 py-6 \x66ocus-visible:\x72ing-action-primary-bg"} type="button" id="_R_57h5fiv5ubt2ibatb_-trigger-3" data-accordion-trigger="" data-state="closed" aria-expanded={openPanels.includes("_R_57h5fiv5ubt2ibatb_-panel-3")} onClick={() => togglePanel("_R_57h5fiv5ubt2ibatb_-panel-3")} aria-controls="_R_57h5fiv5ubt2ibatb_-panel-3">
              <span className={"text-left transition-colors text-2 leading-[1.4] font-semibold text-text-ink-primary \x67roup-focus-visible:\x74ext-text-brand-primary"}>What's on AQA A-Level Physics?</span>
              <svg className={"shrink-0 transition-[transform,color] duration-200 \x67roup-data-[\x73tate=\x6fpen]/\x69tem:\x72otate-180 h-5 w-5 text-text-ink-primary \x67roup-focus-visible:\x74ext-text-brand-primary"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </h3>
          <div className={"grid transition-[grid-template-rows,opacity] duration-200 ease-out \x6dotion-reduce:\x74ransition-none " + (openPanels.includes("_R_57h5fiv5ubt2ibatb_-panel-3") ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")} id="_R_57h5fiv5ubt2ibatb_-panel-3" role="region" aria-labelledby="_R_57h5fiv5ubt2ibatb_-trigger-3" hidden={!openPanels.includes("_R_57h5fiv5ubt2ibatb_-panel-3")}>
            <div className="min-h-0 overflow-hidden">
              <div className="bg-transparent px-6 pb-6">
                <div className="text-2 leading-[1.6] font-medium text-text-ink-secondary">
                  <div className="text-2 font-normal leading-[1.6] text-text-ink-secondary">
                    <p className="mb-3 last:mb-0">AQA A-Level Physics (7408) covers eight core sections of physics plus one optional topic, all assessed across three written papers taken at the end of the two-year course.</p>
                    <div className="mb-3 overflow-x-auto last:mb-0">
                      <table className={"w-full border-collapse \x62order \x62order-border-paper-default text-left"}>
                        <thead>
                          <tr>
                            <th className={"\x62order \x62order-border-paper-subtle bg-surface-paper-sunken px-3 py-2 text-left text-1 font-semibold"}>Paper</th>
                            <th className={"\x62order \x62order-border-paper-subtle bg-surface-paper-sunken px-3 py-2 text-left text-1 font-semibold"}>Topics covered</th>
                            <th className={"\x62order \x62order-border-paper-subtle bg-surface-paper-sunken px-3 py-2 text-left text-1 font-semibold"}>Length</th>
                            <th className={"\x62order \x62order-border-paper-subtle bg-surface-paper-sunken px-3 py-2 text-left text-1 font-semibold"}>Weighting</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className={"\x62order \x62order-border-paper-subtle px-3 py-2 text-2"}>Paper 1</td>
                            <td className={"\x62order \x62order-border-paper-subtle px-3 py-2 text-2"}>Sections 1–5 (Measurements and their errors, Particles and radiation, Waves, Mechanics and materials, Electricity) + Section 6.1 (Periodic motion)</td>
                            <td className={"\x62order \x62order-border-paper-subtle px-3 py-2 text-2"}>2 hours</td>
                            <td className={"\x62order \x62order-border-paper-subtle px-3 py-2 text-2"}>34%</td>
                          </tr>
                          <tr>
                            <td className={"\x62order \x62order-border-paper-subtle px-3 py-2 text-2"}>Paper 2</td>
                            <td className={"\x62order \x62order-border-paper-subtle px-3 py-2 text-2"}>Section 6.2 (Thermal physics), Section 7 (Fields and their consequences), Section 8 (Nuclear physics)</td>
                            <td className={"\x62order \x62order-border-paper-subtle px-3 py-2 text-2"}>2 hours</td>
                            <td className={"\x62order \x62order-border-paper-subtle px-3 py-2 text-2"}>34%</td>
                          </tr>
                          <tr>
                            <td className={"\x62order \x62order-border-paper-subtle px-3 py-2 text-2"}>Paper 3</td>
                            <td className={"\x62order \x62order-border-paper-subtle px-3 py-2 text-2"}>Practical skills and data analysis + one optional topic: Astrophysics, Medical physics, Engineering physics, Turning points in physics, or Electronics</td>
                            <td className={"\x62order \x62order-border-paper-subtle px-3 py-2 text-2"}>2 hours</td>
                            <td className={"\x62order \x62order-border-paper-subtle px-3 py-2 text-2"}>32%</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <p className="mb-3 last:mb-0">Alongside the papers, you'll also complete 12 required practicals during the course, and your practical skills are assessed both through paper 3's written questions and through the Practical Endorsement, which appears as a separate Pass/Fail on your certificate. Our notes cover all eight core sections and each optional topic, so we'd suggest working through them alongside your lessons as you build up the content.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={"group/item transition-colors hover:bg-surface-paper-canvas \x64ata-[\x73tate=\x6fpen]:\x62g-surface-paper-canvas \x69n-[.\x64ark]:\x68over:\x62g-surface-paper-emphasis \x69n-[.\x64ark]:\x64ata-[\x73tate=\x6fpen]:\x62g-surface-paper-emphasis cognito-accordion-item \x62order-b \x62order-border-paper-subtle [contain-intrinsic-size:auto_88px]"} data-state="closed" id="aqa-physics-notes-textbook">
          <h3 className="m-0" data-state="closed">
            <button className={"group flex w-full cursor-pointer items-center justify-between gap-4 text-left \x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-inset px-6 py-6 \x66ocus-visible:\x72ing-action-primary-bg"} type="button" id="_R_57h5fiv5ubt2ibatb_-trigger-4" data-accordion-trigger="" data-state="closed" aria-expanded={openPanels.includes("_R_57h5fiv5ubt2ibatb_-panel-4")} onClick={() => togglePanel("_R_57h5fiv5ubt2ibatb_-panel-4")} aria-controls="_R_57h5fiv5ubt2ibatb_-panel-4">
              <span className={"text-left transition-colors text-2 leading-[1.4] font-semibold text-text-ink-primary \x67roup-focus-visible:\x74ext-text-brand-primary"}>Can I use these notes as my AQA A-Level Physics textbook?</span>
              <svg className={"shrink-0 transition-[transform,color] duration-200 \x67roup-data-[\x73tate=\x6fpen]/\x69tem:\x72otate-180 h-5 w-5 text-text-ink-primary \x67roup-focus-visible:\x74ext-text-brand-primary"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </h3>
          <div className={"grid transition-[grid-template-rows,opacity] duration-200 ease-out \x6dotion-reduce:\x74ransition-none " + (openPanels.includes("_R_57h5fiv5ubt2ibatb_-panel-4") ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")} id="_R_57h5fiv5ubt2ibatb_-panel-4" role="region" aria-labelledby="_R_57h5fiv5ubt2ibatb_-trigger-4" hidden={!openPanels.includes("_R_57h5fiv5ubt2ibatb_-panel-4")}>
            <div className="min-h-0 overflow-hidden">
              <div className="bg-transparent px-6 pb-6">
                <div className="text-2 leading-[1.6] font-medium text-text-ink-secondary">
                  <div className="text-2 font-normal leading-[1.6] text-text-ink-secondary">
                    <p className="mb-3 last:mb-0">Yes! Our notes are written directly against the AQA A-Level Physics specification (7408), so every topic you need for your exams is covered in the right depth and using AQA's own terminology.</p>
                    <p className="mb-3 last:mb-0">We'd suggest using them as your primary revision companion, pairing each topic with our exam practice to build active recall as you go. If you'd also like a traditional textbook with lots of worked examples in one place, an AQA-approved physics textbook can sit alongside our notes nicely, but many students find our notes, flashcards and exam practice give them everything they need.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={"group/item transition-colors hover:bg-surface-paper-canvas \x64ata-[\x73tate=\x6fpen]:\x62g-surface-paper-canvas \x69n-[.\x64ark]:\x68over:\x62g-surface-paper-emphasis \x69n-[.\x64ark]:\x64ata-[\x73tate=\x6fpen]:\x62g-surface-paper-emphasis cognito-accordion-item [contain-intrinsic-size:auto_88px]"} data-state="closed" id="aqa-physics-notes-grade-astar">
          <h3 className="m-0" data-state="closed">
            <button className={"group flex w-full cursor-pointer items-center justify-between gap-4 text-left \x6futline-none \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-inset px-6 py-6 \x66ocus-visible:\x72ing-action-primary-bg"} type="button" id="_R_57h5fiv5ubt2ibatb_-trigger-5" data-accordion-trigger="" data-state="closed" aria-expanded={openPanels.includes("_R_57h5fiv5ubt2ibatb_-panel-5")} onClick={() => togglePanel("_R_57h5fiv5ubt2ibatb_-panel-5")} aria-controls="_R_57h5fiv5ubt2ibatb_-panel-5">
              <span className={"text-left transition-colors text-2 leading-[1.4] font-semibold text-text-ink-primary \x67roup-focus-visible:\x74ext-text-brand-primary"}>How do I get a grade A* in AQA A-Level Physics?</span>
              <svg className={"shrink-0 transition-[transform,color] duration-200 \x67roup-data-[\x73tate=\x6fpen]/\x69tem:\x72otate-180 h-5 w-5 text-text-ink-primary \x67roup-focus-visible:\x74ext-text-brand-primary"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </h3>
          <div className={"grid transition-[grid-template-rows,opacity] duration-200 ease-out \x6dotion-reduce:\x74ransition-none " + (openPanels.includes("_R_57h5fiv5ubt2ibatb_-panel-5") ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")} id="_R_57h5fiv5ubt2ibatb_-panel-5" role="region" aria-labelledby="_R_57h5fiv5ubt2ibatb_-trigger-5" hidden={!openPanels.includes("_R_57h5fiv5ubt2ibatb_-panel-5")}>
            <div className="min-h-0 overflow-hidden">
              <div className="bg-transparent px-6 pb-6">
                <div className="text-2 leading-[1.6] font-medium text-text-ink-secondary">
                  <div className="text-2 font-normal leading-[1.6] text-text-ink-secondary">
                    <p className="mb-3 last:mb-0">An A* in AQA A-Level Physics (7408) is a challenging target, and it's worth planning for it from the very start of the two-year course. Because the qualification is linear, everything is examined across three papers at the end, so building deep understanding topic by topic, rather than cramming late on, is how the highest grades tend to be earned.</p>
                    <p className="mb-3 last:mb-0">Our notes cover all three papers' content, from the core physics in papers 1 and 2 through to the practical skills and your optional topic on paper 3, so working through them systematically gives you a strong foundation. Returning to topics at spaced intervals throughout the year, a technique known as spaced retrieval, is one of the most effective ways to consolidate the formulas and concepts that appear across all three papers.</p>
                    <p className="mb-3 last:mb-0">Practical skills are also important to get right: Paper 3's compulsory Section A focuses entirely on practical experiments and data analysis, and the 12 required practicals completed during the course are central to that section. Our exam practice is a great way to stretch into the longer, higher-tariff questions where A* marks are typically found. For the precise grade thresholds that define an A*, we'd suggest checking AQA's grade boundary documents alongside your revision.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
