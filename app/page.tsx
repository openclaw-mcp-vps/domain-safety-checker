export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Domain Security
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Do Registrars Steal<br />Your Domain Searches?
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Domain Safety Checker generates decoy domain names, searches them across major registrars, then monitors WHOIS data over 24–48 hours to catch front-running in the act.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Monitoring — $19/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. Results in your dashboard within 48 hours.</p>
        <div className="mt-14 grid grid-cols-3 gap-6 text-center">
          {[
            ["Decoy Domains", "Auto-generated fake names no one would register organically"],
            ["Multi-Registrar", "Tests GoDaddy, Namecheap, Google Domains & more simultaneously"],
            ["WHOIS Monitoring", "Automated checks every few hours to catch registrations fast"]
          ].map(([title, desc]) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-[#58a6ff] font-bold text-sm mb-2">{title}</div>
              <div className="text-[#8b949e] text-xs leading-relaxed">{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <div className="text-[#58a6ff] text-xs font-semibold uppercase tracking-widest mb-3">Pro Plan</div>
          <div className="text-5xl font-extrabold text-white mb-1">$19</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited decoy domain tests",
              "5 registrars monitored per test",
              "WHOIS checks every 6 hours",
              "Email alerts on detection",
              "Full results dashboard",
              "48-hour monitoring window"
            ].map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            [
              "Is domain front-running actually real?",
              "Yes. Several registrars have been caught or accused of registering domains that users searched for but didn't purchase. Network Solutions faced a major controversy in 2008. The practice is hard to prove without systematic testing — which is exactly what this tool does."
            ],
            [
              "How does the decoy domain method work?",
              "We generate plausible-sounding domain names that have no prior search history and no organic reason to be registered. After searching them through a registrar's interface, we monitor WHOIS records. If a decoy gets registered shortly after the search, it's a strong signal of front-running."
            ],
            [
              "What do I do if a registrar is caught stealing searches?",
              "Your dashboard will show timestamped evidence: the search event, the WHOIS registration date, and the registrar involved. You can export this data and report it to ICANN or use it to warn the domain investor community."
            ]
          ].map(([q, a]) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-8 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} Domain Safety Checker. All rights reserved.
      </footer>
    </main>
  );
}
