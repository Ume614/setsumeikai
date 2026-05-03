import { Hero } from "@/components/hero";
import { SectionHeading } from "@/components/section-heading";
import { SchoolTable } from "@/components/school-table";
import { EventTimeline } from "@/components/event-timeline";
import { DownloadsSection } from "@/components/downloads-section";
import { ApplicationCards } from "@/components/application-cards";
import { RecommendationSection } from "@/components/recommendation-section";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl space-y-10 px-4 py-8 md:px-8">
      <Hero />
      <section id="compare"><SectionHeading title="学校比較" subtitle="四谷大塚80偏差値が高い順" /><SchoolTable /></section>
      <section id="timeline"><SectionHeading title="日付順見学カレンダー" subtitle="5月〜8月｜月別タイムライン + カードUI" /><EventTimeline /></section>
      <section id="apply"><SectionHeading title="申込導線" subtitle="学校ごとに申込先を整理" /><ApplicationCards /></section>
      <section id="downloads"><SectionHeading title="ICSダウンロード" subtitle="まとめ・参考・ZIP・CSV・サマリー・個別ICS" /><DownloadsSection /></section>
      <section id="recommend"><SectionHeading title="おすすめ回り方" /><RecommendationSection /></section>
    </main>
  );
}
