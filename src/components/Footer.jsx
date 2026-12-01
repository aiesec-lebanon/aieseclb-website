import logoBlue from "../assets/images/aiesec_logo_blue.png";
import igLogo from "../assets/images/ig_logo.png";
import linkedinLogo from "../assets/images/linkedin_logo.png";
import ytLogo from "../assets/images/yt_logo.png";
import { CookieSettingsButton } from "./CookieConsent";

const SOCIAL_LINK =
  "rounded-full bg-white p-2 shadow-[0_6px_18px_rgba(0,0,0,0.08)] transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(0,0,0,0.12)]";

const LEGAL_LINK =
  "underline underline-offset-4 hover:text-[#0b63ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b63ff]";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-[#e9f4ff] via-white to-[#fff3d6] py-12">
      <div className="pointer-events-none absolute -left-20 -top-24 h-56 w-56 rounded-full bg-[#bfe0ff] opacity-40 blur-2xl" />
      <div className="pointer-events-none absolute -right-24 -bottom-20 h-64 w-64 rounded-full bg-[#ffe6a6] opacity-40 blur-2xl" />
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="flex flex-col gap-8 rounded-[28px] border border-white/70 bg-white/70 p-6 backdrop-blur md:flex-row md:items-center md:justify-between md:p-8">
          <div className="flex items-center gap-5">
            <div className="rounded-2xl bg-white/90 p-3 shadow-[0_8px_24px_rgba(3,126,243,0.18)]">
              <img src={logoBlue} alt="AIESEC logo" className="h-[70px] md:h-[84px] w-auto" />
            </div>
            <div>
              <div className="text-xl md:text-2xl font-semibold text-[#0b63ff]">AIESEC in Lebanon</div>
              <div className="text-sm md:text-base text-[#3c4a60]">Activate your potential. Create global impact.</div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://www.instagram.com/aiesecinleb?igsh=ZjV4aXY4cXg5ZnY=" className={SOCIAL_LINK}>
              <img src={igLogo} alt="Instagram" className="w-9 h-9 md:w-10 md:h-10 object-contain" />
            </a>
            <a href="https://www.linkedin.com/company/aiesec-in-lebanon/" className={SOCIAL_LINK}>
              <img src={linkedinLogo} alt="LinkedIn" className="w-9 h-9 md:w-10 md:h-10 object-contain" />
            </a>
            <a href="https://youtube.com/@aiesecinleb?si=tW57RuN_mlIxiVsi" className={SOCIAL_LINK}>
              <img src={ytLogo} alt="YouTube" className="w-9 h-9 md:w-10 md:h-10 object-contain" />
            </a>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs md:text-sm text-[#5b6b84]">
          <span>© 2026 AIESEC in Lebanon. All rights reserved.</span>
          <a href="/privacy" className={LEGAL_LINK}>
            Privacy &amp; Cookie Policy
          </a>
          <CookieSettingsButton className={LEGAL_LINK} />
        </div>
      </div>
    </footer>
  );
}
