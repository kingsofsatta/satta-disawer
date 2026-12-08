import Navbar from "@/components/common/Navbar";
import TopProgressBar from "@/components/TopProgressBar";
import { getSettingsFromDB } from "@/services/settingsServer";
import Image from "next/image";
import Link from "next/link";
import "../globals.css";

// Metadata is inherited from root layout.js
// This layout focuses on structure and components

export default async function RootLayout({ children }) {
  // Avoid a server-side HTTP round trip to this application's own API route.
  const setting = await getSettingsFromDB();
  const currentYear = new Date().getFullYear();
  const whatsappDigits = String(
    setting?.khaiwalSection1?.whatsappNumber || setting?.site2_whatsappNumber || "",
  ).replace(/\D/g, "");
  const whatsappNumber =
    whatsappDigits.length === 10 ? `91${whatsappDigits}` : whatsappDigits;

  return (
    <div className="min-h-screen bg-[#0f0c29] pb-32">
      <TopProgressBar />
      <Navbar />
      <main>{children}</main>

      {whatsappNumber && (
        <a
          className="sticky-whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          href={`https://wa.me/${whatsappNumber}`}
          aria-label="Game खेलने के लिए WhatsApp पर संपर्क करें"
        >
          <svg
            viewBox="0 0 24 24"
            width="40"
            height="40"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M20.52 3.48A11.9 11.9 0 0 0 12.05 0C5.46 0 .1 5.36.1 11.95c0 2.1.55 4.15 1.6 5.95L0 24l6.26-1.64a11.94 11.94 0 0 0 5.79 1.47h.01c6.58 0 11.94-5.36 11.94-11.95 0-3.19-1.24-6.19-3.48-8.4ZM12.05 21.8a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.97.99-3.63-.24-.38a9.87 9.87 0 0 1-1.51-5.22c0-5.45 4.44-9.89 9.89-9.89a9.82 9.82 0 0 1 7 2.9 9.82 9.82 0 0 1 2.89 7c0 5.45-4.44 9.89-9.9 9.89Zm5.42-7.4c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.09 4.49.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
          </svg>
          <span lang="hi" className="hindi-text">
            Game खेलने के लिए संपर्क करें
          </span>
        </a>
      )}

      {/* Footer */}
      <footer className="mt-8 relative overflow-hidden">
        {/* Decorative Top Border */}
        <div className="h-1 bg-gradient-to-r from-transparent via-violet-500 to-transparent"></div>

        <div className="bg-gradient-to-r from-violet-700 to-violet-600 py-4">
          <p className="text-base sm:text-lg text-center font-bold text-white">
            @{currentYear} Satta King Result 1 Satta :: All Rights Reserved
          </p>
        </div>

        <div className="bg-slate-900 py-6 relative">
          <div className="max-w-4xl mx-auto px-4">
            {/* Contact Section */}
            <div className="mb-6 pb-6 border-b border-violet-600/50">
              <p className="text-center text-amber-400 font-bold text-base mb-4">
                📞 Get In Touch
              </p>
              <div className="flex flex-wrap gap-4 justify-center items-center">
                {setting?.khaiwalSection1?.whatsappNumber && (
                  <Link
                    href={`https://wa.me/+91${setting?.khaiwalSection1?.whatsappNumber}`}
                    target="_blank"
                    className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-500 rounded-lg text-white transition-colors"
                  >
                    <Image
                      src="https://i.ibb.co/x8fsyXVj/Whats-App-svg.webp"
                      width={20}
                      height={20}
                      alt="whatsapp"
                    />
                    <span className="text-sm font-semibold">WhatsApp</span>
                  </Link>
                )}
                {setting?.khaiwalSection1?.telegramNumber && (
                  <Link
                    href={`https://t.me/${setting?.khaiwalSection1?.telegramNumber}`}
                    target="_blank"
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-white transition-colors"
                  >
                    <Image
                      src="/telegram-icon.webp"
                      width={20}
                      height={20}
                      alt="telegram"
                    />
                    <span className="text-sm font-semibold">Telegram</span>
                  </Link>
                )}
              </div>
            </div>

            {/* English Disclaimer */}
            <p className="text-center text-amber-500 font-bold text-base mb-3">
              ⓘ Disclaimer:
            </p>
            <p className="text-center text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">
              This Is A News Publishing Website. All The Numbers Shown In The
              Website Are Based On Arithmetic And Artificial Intelligence And
              Are Displayed On The Basis Of Zodiac Sign. This Website Has No
              Connection Of Any Kind With Any Gambling Establishment. The
              Website Has No Connection Whatsoever With Any Illegal Activity
              Such As Gambling, Money Laundering Or Any Other Activity. This
              Website Is Completely Depends On Google Ad Revenue, All The
              Information Which Is Being Displayed On This Website Is Taken From
              Internet Sources.
            </p>

            <div className="h-px w-full bg-violet-600 my-4"></div>

            {/* Hindi Disclaimer */}
            <p className="text-center text-amber-500 font-bold text-base mb-3 hindi-text">
              ⓘ अस्वीकरण:
            </p>
            <p className="text-center text-slate-300 text-xs sm:text-sm leading-relaxed hindi-text">
              यह एक समाचार प्रकाशन वेबसाइट है। वेबसाइट में दिखाए गए सभी नंबर
              अंकगणित और आर्टिफिशियल इंटेलिजेंस (एआई) पर आधारित हैं और राशि चक्र
              के आधार पर प्रदर्शित किए गए हैं। इस वेबसाइट का किसी भी जुआ
              प्रतिष्ठान से किसी भी प्रकार का कोई संबंध नहीं है। वेबसाइट का किसी
              भी अवैध गतिविधि जैसे जुआ, मनी लॉन्ड्रिंग या किसी अन्य गतिविधि से
              कोई संबंध नहीं है। यह वेबसाइट पूरी तरह से गूगल ऐड रेवेन्यू पर
              आश्रित है, इस वेबसाइट पर प्रदर्शित होने वाली सभी जानकारी इंटरनेट
              स्रोतों से ली गई है।
            </p>

            {/* Footer Links */}
            <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm">
              <Link
                href="/terms"
                className="text-violet-400 hover:text-violet-300 transition-colors underline"
              >
                Terms of Service
              </Link>
              <span className="text-slate-600">|</span>
              <Link
                href="/contact"
                className="text-violet-400 hover:text-violet-300 transition-colors underline"
              >
                शिकायत
              </Link>
            </div>
          </div>

          {/* Bottom Decorative */}
          <div className="mt-6 flex justify-center">
            <div className="h-0.5 w-32 bg-gradient-to-r from-transparent via-violet-500 to-transparent rounded-full"></div>
          </div>
        </div>
      </footer>
    </div>
  );
}
