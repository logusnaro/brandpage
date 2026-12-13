import type { Metadata } from "next";
import Link from "next/link";
import "./mini-game.css";

export const metadata: Metadata = {
  title: "로구의 물수제비 | logUs Studio",
  description: "호수에 닿는 순간에 맞춰 톡. PC에서도 바로 즐기는 logUs 미니게임.",
  alternates: { canonical: "/mini-game" },
  openGraph: {
    title: "로구의 물수제비 | logUs Studio",
    description: "호수에 닿는 순간에 맞춰 톡.",
    type: "website",
    locale: "ko_KR",
    siteName: "logUs Studio",
    url: "/mini-game",
  },
};

export default async function MiniGamePage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string | string[] }>;
}) {
  const { lang } = await searchParams;
  const english = lang === "en";
  const locale = english ? "en" : "ko";

  return (
    <main className="mini-game-page" lang={locale}>
      <header className="mini-game-nav">
        <Link className="mini-game-wordmark" href="/#product" aria-label="logUs Studio · Apps">
          logUs <span>Studio</span>
        </Link>
        <Link className="mini-game-back" href="/#product">
          {english ? "Apps" : "모든 앱 보기"} <span aria-hidden="true">↗</span>
        </Link>
      </header>

      <section className="mini-game-hero" aria-labelledby="mini-game-title">
        <div className="mini-game-kicker"><span aria-hidden="true">✳</span> LOGUS MINI GAME</div>
        <h1 id="mini-game-title">{english ? "LogU’s Stone Skipping" : "로구의 물수제비"}</h1>
        <p className="mini-game-deck">
          {english
            ? "One little pebble, one quiet lake. Tap just before LogU touches the water."
            : "로구가 물에 닿기 직전, 한 번 톡. 기억의 호수를 함께 건너요."}
        </p>
        <div className="mini-game-actions">
          <a className="mini-game-start" href="#play">
            {english ? "Play now" : "지금 플레이"} <span aria-hidden="true">↓</span>
          </a>
          <span className="mini-game-keyboard">
            <kbd>Space</kbd><span aria-hidden="true">/</span><kbd>↑</kbd>
            <span>{english ? "Tap to skip" : "물에 닿을 때 눌러요"}</span>
          </span>
        </div>
      </section>

      <section className="mini-game-stage" id="play" aria-label={english ? "Play the game" : "게임 플레이"}>
        <div className="mini-game-stage-head">
          <span>{english ? "01 / PLAY" : "01 / PLAY"}</span>
          <span>{english ? "Desktop · Keyboard or mouse" : "PC · 스페이스바, ↑ 방향키 또는 클릭"}</span>
        </div>
        <div className="mini-game-screen">
          <iframe
            src="/games/skipping-stones/index.html"
            title={english ? "Play LogU’s Stone Skipping" : "로구의 물수제비 게임"}
            loading="eager"
            allow="autoplay"
          />
        </div>
      </section>

      <footer className="mini-game-footer">
        <span>{english ? "A small game from logUs Studio." : "작은 순간을 만드는 logUs Studio."}</span>
        <Link href="/#product">{english ? "Meet our apps" : "logUs 앱 둘러보기"} ↗</Link>
      </footer>
    </main>
  );
}
