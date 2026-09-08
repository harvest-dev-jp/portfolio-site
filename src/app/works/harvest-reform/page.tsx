import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const features = [
  "WordPressオリジナルテーマ制作",
  "カスタム投稿タイプ works",
  "施工事例一覧・詳細ページ",
  "Before / After画像管理",
  "WordPressメディアライブラリ連携",
  "Contact Form 7連携",
  "Gutenbergブロック対応",
  "固定ページ本文の管理画面編集対応",
  "レスポンシブ対応",
  "アクセシブルなモバイルメニュー",
  "WebP画像・lazy load・async decoding",
  "title-tagなどSEO基本対応",
] as const;

const technologies = [
  "WordPress",
  "PHP",
  "HTML",
  "CSS",
  "JavaScript",
  "Contact Form 7",
  "Gutenberg",
  "Custom Post Type",
] as const;

const pages = ["TOP", "サービス", "施工事例", "会社案内", "お知らせ", "お問い合わせ"] as const;

const gallery = [
  {
    src: "/works/harvest-reform/hero.webp",
    alt: "Harvest ReformのTOP Heroイメージ",
    label: "TOP / Hero",
  },
  {
    src: "/works/harvest-reform/service-water.webp",
    alt: "水回りリフォームのサービスカード",
    label: "サービス / 水回りリフォーム",
  },
  {
    src: "/works/harvest-reform/service-interior.webp",
    alt: "内装リフォームのサービスカード",
    label: "サービス / 内装リフォーム",
  },
  {
    src: "/works/harvest-reform/service-exterior.webp",
    alt: "外装リフォームのサービスカード",
    label: "サービス / 外装リフォーム",
  },
] as const;

export const metadata: Metadata = {
  title: "Harvest Reform｜WordPress企業サイト制作",
  description:
    "WordPressオリジナルテーマで制作した地域密着型リフォーム会社の企業サイト。カスタム投稿、Before / After画像管理、Contact Form 7、Gutenberg、レスポンシブ対応を実装。",
  openGraph: {
    title: "Harvest Reform｜WordPress企業サイト制作",
    description:
      "WordPressオリジナルテーマで制作した、地域密着型リフォーム会社を想定した企業サイトです。",
    type: "article",
    images: [
      {
        url: "/works/harvest-reform/hero.webp",
        width: 1672,
        height: 941,
        alt: "Harvest Reformの企業サイトHeroイメージ",
      },
    ],
  },
};

export default function HarvestReformWorkPage() {
  return (
    <article className="overflow-x-clip bg-white text-stone-800">
      <header className="border-b border-harvest-100 bg-harvest-50/70 px-6 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <Link
            href="/#works"
            className="text-sm font-semibold text-harvest-800 underline decoration-harvest-300 underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-harvest-700"
          >
            ← 制作事例一覧へ戻る
          </Link>
          <div className="mt-10 max-w-4xl">
            <p className="text-sm font-bold tracking-[0.16em] text-harvest-700">
              WORDPRESS / CORPORATE WEBSITE
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-tight text-harvest-900 sm:text-5xl md:text-6xl">
              Harvest Reform
            </h1>
            <p className="mt-5 text-xl leading-8 text-stone-700">
              地域密着型リフォーム会社のWordPress企業サイト
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {technologies.slice(0, 4).map((technology) => (
                <span
                  key={technology}
                  className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-harvest-800 ring-1 ring-harvest-200"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
        </div>
      </header>

      <div>
        <section className="px-6 py-12 md:py-20">
          <div className="mx-auto max-w-6xl">
            <figure className="overflow-hidden rounded-3xl border border-harvest-200 bg-harvest-50 shadow-sm">
              <Image
                src="/works/harvest-reform/hero.webp"
                alt="Harvest ReformのTOP Heroイメージ"
                width={1672}
                height={941}
                priority
                sizes="(min-width: 1280px) 1152px, calc(100vw - 48px)"
                className="h-auto w-full object-cover"
              />
              <figcaption className="px-5 py-3 text-sm text-stone-600">
                WordPressオリジナルテーマで制作したTOPページの代表ビジュアル
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="border-y border-harvest-100 bg-harvest-50/60 px-6 py-14 md:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.2fr_.8fr]">
            <div>
              <p className="text-sm font-bold tracking-[0.16em] text-harvest-700">OVERVIEW</p>
              <h2 className="mt-3 text-3xl font-bold text-harvest-900">制作概要</h2>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-stone-700">
                地域密着型リフォーム会社を想定し、<strong>実案件での運用を意識したWordPress企業サイト</strong>を制作しました。
                デザインだけでなく、施工事例・お知らせ・お問い合わせなど、クライアント自身がWordPress管理画面から更新できる構成にしています。
                WordPressを使う意味が伝わるよう、静的な見た目だけではなく、更新性・運用性まで考慮して実装しています。
              </p>
            </div>
            <div className="rounded-2xl border border-harvest-200 bg-white p-6">
              <p className="text-sm font-bold text-harvest-700">CATEGORY</p>
              <p className="mt-2 text-lg font-bold text-harvest-900">WordPress / Corporate Website</p>
              <p className="mt-5 text-sm font-bold text-harvest-700">SCOPE</p>
              <p className="mt-2 leading-7 text-stone-700">設計 / デザイン / WordPressテーマ実装 / レスポンシブ対応</p>
            </div>
          </div>
        </section>

        <section className="px-6 py-14 md:py-20">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
            <InfoSection title="目的">
              <ul className="space-y-3 leading-8 text-stone-700">
                <li>・WordPress企業サイト制作の実績提示</li>
                <li>・管理画面から更新できるサイト構築</li>
                <li>・レスポンシブ対応</li>
                <li>・実案件を想定した施工事例・問い合わせ導線の実装</li>
              </ul>
            </InfoSection>
            <InfoSection title="デザインコンセプト">
              <p className="leading-8 text-stone-700">
                地域密着・安心感・清潔感を重視し、深いグリーン、ベージュ、白を基調にした落ち着いた企業サイトデザイン。
                Hero、サービス、信頼情報、施工事例、CTAまで一貫したトーンで構成しています。
              </p>
            </InfoSection>
          </div>
        </section>

        <section className="border-y border-harvest-100 bg-harvest-50/60 px-6 py-14 md:py-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-bold tracking-[0.16em] text-harvest-700">PROJECT POINTS</p>
            <h2 className="mt-3 text-3xl font-bold text-harvest-900">制作のポイント</h2>
            <p className="mt-5 max-w-4xl leading-8 text-stone-700">
              WordPressオリジナルテーマとして構築し、施工事例にはカスタム投稿タイプを採用しました。
              管理画面からアイキャッチ画像、地域、施工内容、施工期間、Before画像、After画像を登録できる構成にしています。
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                "アイキャッチ画像・施工情報の更新",
                "Before / After画像のメディア管理",
                "Contact Form 7による問い合わせフォーム",
                "Gutenbergによる固定ページ編集",
                "お知らせ投稿の管理画面更新",
                "レスポンシブ・アクセシブル対応",
                "WebP / lazy load / async decoding",
              ].map((item) => (
                <li key={item} className="rounded-xl border border-harvest-200 bg-white px-4 py-3 leading-7 text-stone-700">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-harvest-900 px-6 py-14 text-white md:py-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-bold tracking-[0.16em] text-harvest-200">IMPLEMENTATION</p>
            <h2 className="mt-3 text-3xl font-bold">実装した主な機能</h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <li key={feature} className="rounded-xl border border-white/15 bg-white/10 px-4 py-3 leading-7 text-white/90">
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="px-6 py-14 md:py-20">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[.85fr_1.15fr]">
            <InfoSection title="WordPressならではのポイント">
              <ul className="space-y-3 leading-8 text-stone-700">
                <li>・施工事例を管理画面から追加可能</li>
                <li>・アイキャッチ画像を変更すると一覧・詳細へ自動反映</li>
                <li>・Before / After画像をメディアライブラリから管理</li>
                <li>・お知らせ投稿を管理画面から更新可能</li>
                <li>・Contact Form 7で問い合わせフォームを管理</li>
                <li>・固定ページ本文をGutenbergで編集可能</li>
              </ul>
              <p className="mt-6 rounded-xl bg-harvest-50 p-4 font-semibold leading-7 text-harvest-900">
                単なる静的HTMLではなく、クライアント自身が更新できるWordPressサイトとして設計しています。
              </p>
            </InfoSection>
            <InfoSection title="ページ構成">
              <div className="grid gap-3 sm:grid-cols-2">
                {pages.map((page) => (
                  <div key={page} className="rounded-xl border border-harvest-200 bg-white px-4 py-4 font-semibold text-harvest-900">
                    {page}
                  </div>
                ))}
              </div>
            </InfoSection>
          </div>
        </section>

        <section className="bg-harvest-900 px-6 py-14 text-white md:py-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-bold tracking-[0.16em] text-harvest-200">WHAT I CAN SUPPORT</p>
            <h2 className="mt-3 text-3xl font-bold">この制作経験を活かして対応できること</h2>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                "中小企業・店舗向けコーポレートサイト制作",
                "WordPressオリジナルテーマ制作",
                "固定ページ・投稿ページ構築",
                "カスタム投稿タイプ実装",
                "施工事例・制作実績・商品情報の更新機能",
                "Contact Form 7によるお問い合わせフォーム",
                "Gutenberg対応",
                "レスポンシブ対応",
                "WordPress既存サイトの改修・機能追加",
              ].map((item) => (
                <div key={item} className="rounded-xl border border-white/15 bg-white/10 px-4 py-3 leading-7 text-white/90">
                  {item}
                </div>
              ))}
            </div>
            <p className="mt-8 max-w-3xl leading-8 text-white/80">
              事業内容や更新方法を整理しながら、発注者自身が運用しやすいサイト構成をご提案します。
            </p>
          </div>
        </section>

        <section className="border-y border-harvest-100 bg-harvest-50/60 px-6 py-14 md:py-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-bold tracking-[0.16em] text-harvest-700">SCREENSHOTS</p>
            <h2 className="mt-3 text-3xl font-bold text-harvest-900">サイトビジュアル</h2>
            <p className="mt-4 max-w-2xl leading-7 text-stone-700">
              テーマ内の代表ビジュアルを使い、TOP、サービス、施工事例のトーンを確認できるギャラリーにしています。
            </p>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {gallery.map((item) => (
                <figure key={item.src} className="overflow-hidden rounded-2xl border border-harvest-200 bg-white shadow-sm">
                  <Image src={item.src} alt={item.alt} width={1448} height={1086} loading="lazy" sizes="(min-width: 768px) 560px, calc(100vw - 48px)" className="aspect-[16/10] h-auto w-full object-cover" />
                  <figcaption className="px-4 py-3 text-sm font-semibold text-stone-700">{item.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-14 md:py-20">
          <div className="mx-auto max-w-4xl rounded-3xl border border-harvest-200 bg-white p-7 text-center shadow-sm md:p-10">
            <p className="text-sm font-bold tracking-[0.16em] text-harvest-700">NOTICE</p>
            <p className="mt-4 leading-8 text-stone-700">
              本サイトはPortfolio掲載用に制作した架空の企業サイトです。実在企業の制作実績ではありません。
            </p>
            <Link href="/#works" className="mt-7 inline-flex min-h-12 items-center rounded-xl border border-harvest-800 px-6 py-3 font-semibold text-harvest-900 hover:bg-harvest-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-harvest-700">
              制作事例一覧へ戻る
            </Link>
          </div>
        </section>
      </div>
    </article>
  );
}

function InfoSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-3xl font-bold text-harvest-900">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}
