import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function App() {
  return (
    <main className="page">
      <nav className="nav">
        <a className="brand" href="#">آریستا<span>.</span></a>
        <div className="nav-links">
          <a href="#services">خدمات</a>
          <a href="#about">درباره ما</a>
          <a href="#contact">ارتباط با ما</a>
        </div>
        <a className="login" href="#login">ورود / ثبت‌نام</a>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span></span> مسیرت رو هوشمندانه انتخاب کن</div>
          <h1>برای رسیدن به هدفت،<br /><em>تنها نیستی.</em></h1>
          <p>با برنامه‌ریزی اصولی، پیگیری مستمر و همراهی مشاورهای آریستا، مسیر کنکورت رو با اطمینان بیشتری پیش ببر.</p>
          <div className="actions">
            <a className="primary" href="#register">شروع مشاوره <b>←</b></a>
            <a className="secondary" href="#services">آشنایی با خدمات</a>
          </div>
          <div className="trust"><div className="avatars"><i>آ</i><i>م</i><i>ر</i></div><span>همراه قدم‌به‌قدم تا روز موفقیت</span></div>
        </div>
        <div className="hero-art" aria-label="تصویر تزئینی">
          <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
          <div className="glass-card">
            <div className="card-top"><span>ARISTA / YOUR NEXT STEP</span><span>✦</span></div>
            <div className="big-number">۰۱</div>
            <div className="card-title">از همین امروز<br/>شروع کن.</div>
            <div className="progress"><span></span></div>
            <div className="card-bottom"><span>برنامه‌ریزی</span><span>هدف‌گذاری</span><span>پیشرفت</span></div>
          </div>
          <div className="floating-note">✦ هر روز، یک قدم نزدیک‌تر</div>
        </div>
      </section>

      <section className="stats" id="about">
        <div><strong>۱۰۰٪</strong><span>تمرکز روی مسیر تو</span></div>
        <div><strong>۱ به ۱</strong><span>همراهی و پیگیری</span></div>
        <div><strong>هر هفته</strong><span>بررسی روند پیشرفت</span></div>
      </section>
      <section className="services" id="services">
        <div><small>WHAT WE DO</small><h2>مسیر موفقیت، با برنامه شروع می‌شه.</h2></div>
        <p>این بخش در نسخه بعدی با خدمات واقعی مجموعه، پلن‌های مشاوره و معرفی مشاورها تکمیل می‌شه.</p>
      </section>
      <footer id="contact"><span className="brand">آریستا<span>.</span></span><span>با تو، تا رسیدن به هدف.</span></footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
