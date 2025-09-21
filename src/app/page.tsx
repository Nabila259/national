 // src/app/page.tsx
export default function Home() {
  return (
    <main className="bg-[#fdf6e3] text-[#4b2e2e] relative overflow-hidden">
      {/* Floating Icons */}
      <div className="fixed top-1/3 left-4 animate-bounce z-50">
        <a href="#home" className="bg-[#4b2e2e] text-[#fdf6e3] p-3 rounded-full shadow-lg hover:opacity-80">🏠</a>
      </div>
      <div className="fixed top-1/2 right-4 animate-pulse z-50">
        <a href="#contact" className="bg-[#4b2e2e] text-[#fdf6e3] p-3 rounded-full shadow-lg hover:opacity-80">📞</a>
      </div>
      <div className="fixed bottom-1/3 right-4 animate-bounce z-50">
        <a href="#about" className="bg-[#4b2e2e] text-[#fdf6e3] p-3 rounded-full shadow-lg hover:opacity-80">ℹ️</a>
      </div>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-r from-[#fdf6e3] to-[#e8d9c4]"
      >
        <h1 className="text-5xl font-extrabold mb-4">National Income Statistics 📊</h1>
        <p className="text-lg max-w-2xl mb-6 text-[#5c4033]">
          Explore data, insights, and growth trends of our nation’s income and economy.
        </p>
        <a
          href="#data"
          className="bg-[#4b2e2e] text-[#fdf6e3] px-6 py-3 rounded-full font-semibold shadow hover:opacity-90 transition"
        >
          Explore Data
        </a>
      </section>

      {/* Key Features Section */}
      <section id="features" className="py-20 px-6 bg-[#fdf6e3]">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Key Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-[#e8d9c4] rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">📈 GDP Trends</h3>
              <p>Track yearly Gross Domestic Product statistics with clarity.</p>
            </div>
            <div className="p-6 bg-[#e8d9c4] rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">💰 Income Sources</h3>
              <p>Understand agriculture, industry, and service sector contributions.</p>
            </div>
            <div className="p-6 bg-[#e8d9c4] rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🌍 Global Comparison</h3>
              <p>Compare national income with other countries worldwide.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Data Insights */}
      <section id="data" className="py-20 px-6 bg-[#e8d9c4]">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Data Insights</h2>
          <p className="mb-10 text-[#5c4033]">Recent statistics showing income growth and development trends.</p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-6 bg-[#fdf6e3] rounded-xl shadow hover:shadow-lg">
              <h3 className="font-semibold text-lg mb-2">📊 GDP Growth</h3>
              <p>Average GDP growth rate: <b>4.5%</b> in the last 5 years.</p>
            </div>
            <div className="p-6 bg-[#fdf6e3] rounded-xl shadow hover:shadow-lg">
              <h3 className="font-semibold text-lg mb-2">🏭 Sector Contribution</h3>
              <p>Agriculture: 20% | Industry: 30% | Services: 50%</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-[#fdf6e3]">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">About This Platform</h2>
          <p className="text-[#5c4033] max-w-2xl mx-auto mb-8">
            This website provides reliable and up-to-date information about our national income, GDP, and overall economy, helping policymakers, students, and researchers.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-[#e8d9c4]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
          <p className="mb-8 text-[#5c4033]">Have questions about national income? Reach out to us.</p>

          {/* Contact Info */}
          <div className="mb-10 space-y-2">
            <p className="text-lg">📧 Email: <a href="mailto:info@nationalincome.com" className="text-[#4b2e2e]">info@nationalincome.com</a></p>
            <p className="text-lg">📱 Phone: <a href="tel:+1234567890" className="text-[#4b2e2e]">+1 234 567 890</a></p>
          </div>

          {/* Contact Form */}
          <form className="grid gap-4 max-w-xl mx-auto">
            <input type="text" placeholder="Your Name" className="border border-[#4b2e2e] bg-[#fdf6e3] text-[#4b2e2e] p-3 rounded-lg w-full" />
            <input type="email" placeholder="Your Email" className="border border-[#4b2e2e] bg-[#fdf6e3] text-[#4b2e2e] p-3 rounded-lg w-full" />
            <textarea placeholder="Your Message" rows={4} className="border border-[#4b2e2e] bg-[#fdf6e3] text-[#4b2e2e] p-3 rounded-lg w-full"></textarea>
            <button type="submit" className="bg-[#4b2e2e] text-[#fdf6e3] py-3 px-6 rounded-full hover:opacity-90 transition">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#4b2e2e] text-[#fdf6e3] py-6 text-center space-y-2">
        <p>© {new Date().getFullYear()} National Income Portal. All rights reserved.</p>
        <p>📧 info@nationalincome.com | 📱 +1 234 567 890</p>
      </footer>
    </main>
  );
}
