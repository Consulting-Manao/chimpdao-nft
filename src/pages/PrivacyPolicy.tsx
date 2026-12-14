import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Footer } from "@/components/Footer";

const BackgroundPattern = () => (
  <div 
    className="absolute inset-0 opacity-[0.08] pointer-events-none"
    style={{
      backgroundImage: 'url(token-bg-pattern.png)',
      backgroundSize: '600px',
      backgroundRepeat: 'repeat'
    }}
    aria-hidden="true"
  />
);

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen flex flex-col relative bg-[hsl(30_25%_32%)]">
      <BackgroundPattern />
      <main className="flex-1 relative z-10">
        <div className="max-w-3xl mx-auto px-4 py-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <article className="space-y-8">
            <header className="space-y-2 mb-12">
              <h1 className="text-3xl font-bold text-white">Privacy Policy - ChimpDAO</h1>
            </header>

            <section className="space-y-4">
              <p className="text-white/70 leading-relaxed">
                One privacy policy covers this website (nft.chimpdao.xyz), chimpdao.xyz, the ChimpDAO app and the card
                pre-order. It says what each of them keeps, what they send and to whom, and your rights.
              </p>
              <p className="text-white/70 leading-relaxed">
                <a href="https://chimpdao.xyz/privacy" className="text-chimp-purple hover:underline">
                  Read the privacy policy on chimpdao.xyz
                </a>
              </p>
              <p className="text-white/70 leading-relaxed">
                The{" "}
                <a href="https://chimpdao.xyz/terms/" className="text-chimp-purple hover:underline">
                  terms of use
                </a>{" "}
                of the app and the cards are on chimpdao.xyz too.
              </p>
              <p className="text-white/70 leading-relaxed">
                In short, this website shows each card's collectible from public data, sets no cookies and loads no analytics.
              </p>
            </section>
          </article>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
