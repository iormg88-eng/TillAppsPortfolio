import './App.css'
function App() {
  return (
    <>
      {/* Hero */}
      <section id="hero">
        <img src="/tillapps-logo-black-green 2.PNG" alt="Tillapps" className="hero-logo" />
        <h1>村木 伊織</h1>
        <p>WordPressサイト制作 / AIエンジニア</p>
      </section>

      {/* Works */}
      <section id="works">
        <h2>制作実績</h2>
        <div className="works-grid">
          <a href="https://nowledge-web-36jt.vercel.app/" target="_blank" rel="noopener noreferrer" className="work-card">
            <img src="/nowledge.png" alt="農レッジ" />
            <h3>農レッジ</h3>
          </a>
          <a href="https://hatake-web.vercel.app/" target="_blank" rel="noopener noreferrer" className="work-card">
            <img src="/hatake.png" alt="Hatake" />
            <h3>Hatake</h3>
          </a>
          <a href="https://prime-ins.jp/" target="_blank" rel="noopener noreferrer" className="work-card">
            <img src="/prime.png" alt="株式会社プライム様" />
            <h3>株式会社プライム様 Webサイト</h3>
          </a>
        </div>
      </section>

      {/* Articles */}
      <section id="articles">
        <h2>執筆記事</h2>
        <div className="articles-list">
          <a href="https://scoop-scoop.jp/recruit/meatland" target="_blank" rel="noopener noreferrer" className="article-card">
            <span className="article-media">鹿角求人＆ローカルメディア『スコップ』</span>
            <h3>鹿角の豚肉を世界へ！生産者と消費者をつなぐ食肉加工会社</h3>
          </a>
          <a href="https://scoop-scoop.jp/scoop/scoop_aratomai" target="_blank" rel="noopener noreferrer" className="article-card">
            <span className="article-media">鹿角求人＆ローカルメディア『スコップ』</span>
            <h3>しそ巻き大根は鹿角の味！あらとまい農場を取材してきました！</h3>
          </a>
          <a href="https://sotokoto-online.jp/sotokoto_pen_club/25604" target="_blank" rel="noopener noreferrer" className="article-card">
            <span className="article-media">ソトコトオンライン</span>
            <h3>鹿角市に子ども『だけ』のまち、あらわる</h3>
          </a>
        </div>
      </section>

      {/* Career */}
      <section id="career">
        <h2>経歴</h2>
        <ul>
          <li>都留文科大学文学部 卒業</li>
          <li>北海道大学大学院 観光社会学 修了</li>
          <li>青森県佐井村 地域おこし協力隊・カフェ経営（約6年）</li>
          <li>Web制作会社 営業・コンテンツ制作（約1年）</li>
          <li>農事組合法人 13haの長ネギ栽培管理（約6年）</li>
          
        </ul>
      </section>

      {/* Contact */}
      <section id="contact">
        <h2>お問い合わせ</h2>
        <div className="contact-links">
          <a href="https://github.com/iormg88-eng" target="_blank" rel="noopener noreferrer" className="contact-link">
            GitHub
          </a>
          <a href="https://forms.gle/vvnYWgnykLFkQQhPA" target="_blank" rel="noopener noreferrer" className="contact-link">
            お問い合わせフォーム
          </a>
        </div>
      </section>
    </>
  )
}

export default App