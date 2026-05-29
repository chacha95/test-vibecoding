import Link from 'next/link';
import { ArrowUpRight, Building2, LineChart, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const stats = [
  { label: '스킬샵 주간 매출', value: '2,000만원' },
  { label: '대표 고객사', value: '에듀윌' },
  { label: '전문 분야', value: 'AX 컨설팅' },
];

const work = [
  {
    icon: Building2,
    title: 'VRL · AX 컨설팅',
    body: 'VRL을 운영하며 기업의 AI 전환(AX)을 설계하고 실행합니다. 에듀윌을 비롯한 고객사와 대규모 컨설팅을 진행해 왔습니다.',
    meta: '에듀윌 외 대규모 컨설팅',
  },
  {
    icon: LineChart,
    title: '스킬샵',
    body: 'AI 스킬을 사고파는 마켓플레이스 스킬샵을 직접 운영합니다. 주 2천만원의 매출을 내며 빠르게 성장하고 있습니다.',
    meta: '주간 매출 2,000만원',
  },
  {
    icon: Sparkles,
    title: '크리에이터 모집',
    body: '스킬샵에 합류할 크리에이터를 상시 모집합니다. 본인의 스킬을 등록하고 매출을 만들 수 있습니다.',
    meta: '지금 지원 가능',
  },
];

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="border-b">
        <div className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-24 sm:py-32">
          <Badge variant="outline" className="w-fit text-muted-foreground">
            VRL 대표 · AX 컨설턴트
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            에반(Evan)
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            기업의 AI 전환을 설계하는 VRL을 운영하고, AI 스킬 마켓 스킬샵을 키우고 있습니다.
            컨설팅부터 제품까지, AI로 실제 매출을 만드는 일을 합니다.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/signup">
              <Button size="lg">
                크리에이터 지원하기
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="#work">
              <Button size="lg" variant="outline">
                하는 일 보기
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b bg-muted/40">
        <div className="mx-auto grid max-w-3xl grid-cols-1 divide-y px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col gap-1 py-8 sm:px-6 sm:py-10 sm:first:pl-0">
              <span className="text-2xl font-semibold tracking-tight sm:text-3xl">
                {s.value}
              </span>
              <span className="text-sm text-muted-foreground">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Work */}
      <section id="work" className="mx-auto w-full max-w-3xl px-6 py-20 sm:py-24">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">하는 일</h2>
        <div className="mt-10 flex flex-col gap-6">
          {work.map((w) => {
            const Icon = w.icon;
            return (
              <div
                key={w.title}
                className="flex flex-col gap-3 rounded-lg border bg-card p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-md border bg-muted">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-xl font-medium tracking-tight">{w.title}</h3>
                </div>
                <p className="text-muted-foreground">{w.body}</p>
                <span className="text-sm font-medium">{w.meta}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t bg-muted/40">
        <div className="mx-auto flex max-w-3xl flex-col items-start gap-6 px-6 py-20 sm:py-24">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            스킬샵 크리에이터를 모집합니다
          </h2>
          <p className="max-w-2xl text-lg text-muted-foreground">
            본인의 AI 스킬을 등록하고 매출을 만들어보세요. 지금 상시 모집 중입니다.
          </p>
          <Link href="/signup">
            <Button size="lg">
              지원하기
              <ArrowUpRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-8 text-sm text-muted-foreground">
          <span>VRL · 에반</span>
          <span>AX 컨설팅 · 스킬샵</span>
        </div>
      </footer>
    </main>
  );
}
