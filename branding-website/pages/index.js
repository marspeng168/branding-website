import '@/styles/globals.css'

export default function Home() {
  return (
    <main className="bg-[#002FA7] min-h-screen text-white">
      {/* 顶部导航 */}
      <header className="flex justify-between items-center px-8 py-4">
        <div className="text-2xl font-bold">LOGO</div>
        <nav className="space-x-6">
          <a href="#" className="hover:underline">首页</a>
          <a href="#cases" className="hover:underline">案例</a>
          <a href="#shop" className="hover:underline">商城</a>
          <a href="#contact" className="hover:underline">联系</a>
        </nav>
      </header>

      {/* 品牌介绍 Banner */}
      <section className="flex flex-col items-center text-center py-20 px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">品牌策划 · 咨询设计</h1>
        <p className="text-lg md:text-xl max-w-xl mb-6">
          为企业提供品牌策略与创意设计，让您的品牌更有价值。
        </p>
        <a href="#cases" className="bg-white text-[#002FA7] px-6 py-3 rounded-2xl font-semibold shadow hover:scale-105 transition">
          了解更多
        </a>
      </section>

      {/* 案例展示 */}
      <section id="cases" className="bg-white text-[#002FA7] py-16 px-8 rounded-t-3xl">
        <h2 className="text-3xl font-bold text-center mb-10">案例展示</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#F0F4FF] rounded-2xl p-6 shadow">案例一</div>
          <div className="bg-[#F0F4FF] rounded-2xl p-6 shadow">案例二</div>
          <div className="bg-[#F0F4FF] rounded-2xl p-6 shadow">案例三</div>
          <div className="bg-[#F0F4FF] rounded-2xl p-6 shadow">案例四</div>
        </div>
      </section>

      {/* 联系我们 */}
      <footer id="contact" className="text-center py-10 text-sm opacity-80">
        <p>📞 123-456-7880 | ✉️ info@example.com</p>
        <p>© 2025 品牌策划公司. 保留所有权利</p>
      </footer>
    </main>
  );
}
