export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6">
          Discord Server Analytics
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Track which Discord bots<br />actually provide value
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Stop guessing which bots your community uses. Get real analytics on bot interactions, engagement, and ROI — so you can optimize your server's bot stack.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Start Tracking — $15/mo
        </a>
        <div className="mt-6 flex justify-center gap-8 text-sm text-[#8b949e]">
          <span>✓ Real-time webhooks</span>
          <span>✓ Interactive charts</span>
          <span>✓ Multi-server support</span>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto bg-[#161b22]">
          <div className="text-[#58a6ff] font-semibold text-sm mb-2">Pro Plan</div>
          <div className="text-4xl font-bold text-white mb-1">$15<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to optimize your Discord server</p>
          <ul className="space-y-3 mb-8 text-sm">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Unlimited bot tracking</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Real-time usage analytics</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Engagement & ROI reports</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Webhook data collection</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Up to 10 servers</li>
          </ul>
          <a
            href={checkoutUrl}
            className="block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          <div className="border border-[#30363d] rounded-lg p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">How does bot tracking work?</h3>
            <p className="text-[#8b949e] text-sm">We use Discord webhooks to capture bot interactions in real time. Once you add our webhook to your server, data flows automatically into your analytics dashboard — no coding required.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">Which bots are supported?</h3>
            <p className="text-[#8b949e] text-sm">Any bot that sends messages or responds to commands in your Discord server is tracked automatically. This includes MEE6, Carl-bot, Dyno, custom bots, and more.</p>
          </div>
          <div className="border border-[#30363d] rounded-lg p-6 bg-[#161b22]">
            <h3 className="font-semibold text-white mb-2">Can I cancel anytime?</h3>
            <p className="text-[#8b949e] text-sm">Yes. Cancel your subscription at any time from your billing portal. You'll retain access until the end of your current billing period with no questions asked.</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm">
        &copy; {new Date().getFullYear()} Discord Bot Analytics Tracker. All rights reserved.
      </footer>
    </main>
  );
}
