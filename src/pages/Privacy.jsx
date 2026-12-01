import { useEffect } from "react";
import Footer from "../components/Footer";
import { CookieSettingsButton } from "../components/CookieConsent";
import { COOKIES, PRIVACY_CONTACT_EMAIL, PRIVACY_LAST_UPDATED } from "../privacy/cookiePolicy";

// The website's privacy notice: Sections 1-11 and Annex A of the AIESEC in Lebanon Privacy &
// Cookie Policy (M2), written for visitors of aieseclb.org. Change both together.

const H2 = "mt-12 scroll-mt-6 text-2xl md:text-3xl font-bold text-[#0b63ff]";
const P = "mt-4 text-base md:text-lg leading-relaxed text-[#3c4a60]";
const LIST = "mt-4 list-disc space-y-2 pl-6 text-base md:text-lg leading-relaxed text-[#3c4a60]";
const LINK =
  "font-bold text-[#0b63ff] underline underline-offset-2 hover:text-[#037ef3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b63ff]";
const STRONG = "font-bold text-[#1f2b3d]";

const EMAIL = (
  <a href={`mailto:${PRIVACY_CONTACT_EMAIL}`} className={LINK}>
    {PRIVACY_CONTACT_EMAIL}
  </a>
);

export default function Privacy() {
  useEffect(() => {
    document.title = "Privacy & Cookie Policy | AIESEC in Lebanon";
    // The page is drawn after the browser looked for the #section, so go there now
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView();
  }, []);

  return (
    <div className="bg-[#edf6ff] w-full min-h-screen font-lato text-left">
      <header className="w-full bg-[#037ef3]">
        <div className="mx-auto max-w-[1440px] h-[72px] md:h-[80px] px-4 md:px-8 flex items-center justify-between">
          <a href="/" className="text-white text-xl md:text-2xl font-bold">
            AIESEC in Lebanon
          </a>
          <a href="/" className="text-white text-base md:text-[20px] underline-offset-4 hover:underline">
            Back to the website
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 md:px-8 pt-10 md:pt-16 pb-24">
        <h1 className="font-handwriting text-black text-6xl md:text-8xl leading-[1.1] drop-shadow">
          Privacy &amp; Cookie Policy
        </h1>
        <p className={`${P} md:mt-6`}>
          How the AIESEC in Lebanon website, <strong className={STRONG}>aieseclb.org</strong>, handles
          personal data. Last updated {PRIVACY_LAST_UPDATED}.
        </p>

        <div className="mt-8 rounded-[22px] md:rounded-[28px] border border-[#cfe3fb] bg-white p-6 md:p-8 shadow-[0_8px_24px_rgba(3,126,243,0.10)]">
          <h2 className="text-xl md:text-2xl font-bold text-[#1f2b3d]">In short</h2>
          <ul className={LIST}>
            <li>No forms, no accounts, no analytics, no advertising and no tracking.</li>
            <li>We store nothing about you. Our hosting provider keeps short-lived technical logs to deliver the site and keep it secure.</li>
            <li>One cookie, set only when you answer the cookie banner, to remember your answer.</li>
            <li>Fonts and images come from our own server: browsing this site sends nothing to Google or other third parties.</li>
          </ul>
        </div>

        <h2 className={H2}>Who is responsible</h2>
        <p className={P}>
          <strong className={STRONG}>AIESEC in Lebanon</strong> runs this website and is the controller of
          any personal data processed through it. AIESEC in Lebanon is a non-profit association registered
          under the Lebanese Law of Associations of 3 August 1909 (Notification No. 1973 of the Ministry of
          Interior and Municipalities, 5 December 2011), with its registered office at Souhmarani Building,
          First Floor, Michel Sheha Street, Al Qantari, Beirut, Lebanon.
        </p>
        <p className={P}>
          Questions or requests about this policy or your data: write to {EMAIL}, for the attention of our
          Data Protection Officer.
        </p>

        <h2 className={H2}>What we collect</h2>
        <p className={P}>
          This website has no forms, accounts or analytics, and we do not keep anything about you. When you
          open a page, our hosting provider receives the technical data that every website receives: your IP
          address, the time, the page requested, and your browser and device type. It uses this data to
          deliver the page and to protect the website against attacks.
        </p>
        <p className={P}>
          All text, images and fonts are served from aieseclb.org itself. No request is made to Google or
          any other third party while you browse.
        </p>

        <h2 className={H2}>Why we use it, and our legal basis</h2>
        <p className={P}>
          We process these technical data in our legitimate interest in running the website and keeping it
          secure (Art. 6(1)(f) GDPR). We do not sell personal data, use it for advertising, or make any
          automated decisions about you.
        </p>

        <h2 className={H2}>Who receives it, and where</h2>
        <p className={P}>
          <strong className={STRONG}>Vercel Inc.</strong> (USA) hosts the website and processes the
          technical logs on our behalf, as our processor. Vercel serves the site from its global network,
          so your request may be handled outside your country, including in the United States. Where a
          country has no adequacy decision from the European Commission, the transfer relies on the EU
          Standard Contractual Clauses in Vercel&apos;s data processing agreement. You can ask us for a copy
          of these safeguards.
        </p>

        <h2 className={H2}>How long it is kept</h2>
        <p className={P}>
          We keep nothing ourselves. Vercel deletes its technical logs automatically, at the latest after 30
          days. The cookie that remembers your cookie choice stays on your device for 6 months.
        </p>

        <h2 id="cookies" className={H2}>
          Cookies and browser storage
        </h2>
        <p className={P}>
          This website uses only one <strong className={STRONG}>strictly necessary</strong> cookie, and only
          after you answer the cookie banner. We use no performance (analytics) or marketing cookies, and
          no social media plug-ins or tracking pixels.
        </p>
        <div className="mt-6 overflow-x-auto rounded-[18px] border border-[#cfe3fb] bg-white">
          <table className="w-full border-collapse text-left text-sm md:text-base">
            <caption className="sr-only">Cookies and browser storage used by aieseclb.org</caption>
            <thead>
              <tr className="border-b border-[#dbe7f5] text-[#1f2b3d]">
                <th scope="col" className="px-4 py-3">Name</th>
                <th scope="col" className="px-4 py-3">Purpose</th>
                <th scope="col" className="px-4 py-3">Lifetime</th>
                <th scope="col" className="px-4 py-3">Category</th>
              </tr>
            </thead>
            <tbody className="text-[#3c4a60]">
              {COOKIES.map((c) => (
                <tr key={c.name} className="border-b border-[#dbe7f5] last:border-b-0 align-top">
                  <th scope="row" className="px-4 py-3 font-mono text-[0.9em] font-normal text-[#1f2b3d]">
                    {c.name}
                  </th>
                  <td className="px-4 py-3">{c.purpose}</td>
                  <td className="px-4 py-3">{c.lifetime}</td>
                  <td className="px-4 py-3">{c.category}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={P}>
          You can change your choice at any time with the <CookieSettingsButton className={LINK} /> button
          at the bottom of every page. You can also delete or block cookies in your browser settings; the
          banner will then ask again on your next visit.
        </p>

        <h2 className={H2}>Links to other websites</h2>
        <p className={P}>
          This website links to Instagram, LinkedIn, YouTube and the AIESEC sign-up platform
          (signup.aieseclb.org). These are plain links: nothing from those sites is loaded until you click.
          Once you follow a link, that site&apos;s own privacy policy applies. Each AIESEC in Lebanon platform
          publishes its own privacy notice at <span className="font-mono text-[0.95em]">/privacy</span>.
          EXPA and aiesec.org are run by AIESEC International, which is the controller of the data held there.
        </p>

        <h2 className={H2}>Your rights</h2>
        <p className={P}>Under the GDPR you have the right to:</p>
        <ul className={LIST}>
          <li>access your personal data and receive a copy;</li>
          <li>have inaccurate data corrected;</li>
          <li>have your data erased, or its processing restricted;</li>
          <li>object to processing based on our legitimate interests;</li>
          <li>receive data you gave us in a machine-readable format;</li>
          <li>withdraw consent at any time, where we rely on consent;</li>
          <li>lodge a complaint with a data protection supervisory authority.</li>
        </ul>
        <p className={P}>
          Because this website keeps nothing about you, there is usually nothing for us to hand over or
          delete, and the host&apos;s logs are deleted automatically. You can still write to us at {EMAIL} with
          any request or question. We answer within one month; for complex requests this can be extended by
          two further months, and we will tell you within the first month. We may ask you to confirm who you
          are.
        </p>
        <p className={P}>
          You can complain to the supervisory authority where you live or work. In the EU this can also be
          the Dutch Autoriteit Persoonsgegevens, through our EU representative; in the UK, the Information
          Commissioner&apos;s Office.
        </p>

        <h2 className={H2}>Our representatives in the EU and UK</h2>
        <p className={P}>
          Under Article 27 GDPR, our representative in the EU is{" "}
          <strong className={STRONG}>Stichting AIESEC International</strong> (The Netherlands), and our
          representative in the UK is <strong className={STRONG}>A.I.E.S.E.C. (U.K.) Limited</strong>.
        </p>

        <h2 className={H2}>Security</h2>
        <p className={P}>
          The website is served only over HTTPS. It has no database or server-side code of its own, and it
          sends security headers that stop other sites from framing it and block scripts from anywhere
          other than aieseclb.org.
        </p>

        <h2 className={H2}>Changes to this policy</h2>
        <p className={P}>
          We review this policy at least once a year and whenever the website changes what it collects. The
          date at the top shows the latest change. If we ever add analytics, they will stay off until you
          allow them in the cookie banner.
        </p>
      </main>

      <Footer />
    </div>
  );
}
