import { useEffect } from "react";
import { Check, Brain, HeartPulse, Moon, Sparkles, Activity, ArrowRight, LucideIcon } from "lucide-react";

export default function DP02LandingPage() {
  useEffect(() => {
    const handler = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute('href');
      if (id.length > 1) {
        e.preventDefault();
        document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
    document.addEventListener('click', handler);
    return () => document.removeEventListener('click', handler);
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-sky-100 selection:text-sky-900">
      {/* Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b border-slate-200/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-2xl bg-gradient-to-br from-sky-400 to-indigo-500 shadow-sm" />
            <div className="leading-tight">
              <p className="font-semibold tracking-tight">PureNutri®</p>
              <p className="text-[11px] text-slate-500 -mt-0.5">EVA DP-02™ · CalmBiome™</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#science" className="text-slate-600 hover:text-slate-900">科学原理</a>
            <a href="#benefits" className="text-slate-600 hover:text-slate-900">核心功效</a>
            <a href="#formula" className="text-slate-600 hover:text-slate-900">配方与剂量</a>
            <a href="#timeline" className="text-slate-600 hover:text-slate-900">体感时间线</a>
            <a href="#faq" className="text-slate-600 hover:text-slate-900">Q&A</a>
          </nav>
          <div className="flex items-center gap-3">
            <a href="#buy" className="inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-sm font-medium text-white bg-sky-600 hover:bg-sky-700 shadow-sm transition">
              立即了解 <ArrowRight className="h-4 w-4"/>
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-sky-50 via-white to-white"/>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-20 grid lg:grid-cols-2 gap-10 items-center relative">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-3 py-1 text-xs text-sky-700 shadow-sm">
              <Sparkles className="h-3.5 w-3.5"/> 情绪 × 胃肠（肠-脑轴）
            </div>
            <h1 className="mt-4 text-4xl/tight sm:text-5xl/tight font-semibold tracking-tight">
              Balance Inside, Glow Outside.
            </h1>
            <p className="mt-4 text-slate-600 text-base sm:text-lg">
              当压力把心越拽越紧，肠胃就先开始喊疼。<br className="hidden sm:block"/>
              <span className="font-medium text-slate-800">DP-02</span>：先稳情绪，再稳肠胃。
            </p>
            <ul className="mt-6 grid sm:grid-cols-3 gap-3 text-sm">
              {[
                {icon: Brain, text: 'Stabilizes Mood'},
                {icon: Moon, text: 'Supports Sleep & Focus'},
                {icon: Activity, text: 'Relieves Stress-Related Gut Discomfort'},
              ].map((i, idx) => (
                <li key={idx} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm">
                  <i.icon className="h-4 w-4 text-sky-600"/> {i.text}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-slate-500">“When stress pulls your mind too tight, your gut speaks first. DP-02 helps you loosen the mind and calm the gut.”</p>
          </div>
        </div>
      </section>

      {/* Science Section */}
      <section id="science" className="py-16 bg-gradient-to-b from-white to-sky-50/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold tracking-tight text-center">科学原理：心肠双通路稳态</h2>
          <div className="mt-10 grid md:grid-cols-2 gap-6">
            <Card icon={Brain} title="Mind→Gut 主路径" bullets={['R0052 + R0175 心理益生菌','L-theanine 快速放松','Ashwagandha 适应原抗压']}/>
            <Card icon={HeartPulse} title="Gut→Mind 次路径" bullets={['R0011 胃肠舒适打底','减少腹胀/反酸等牵扯情绪的二次伤害','P5P 神经递质辅因子']}/>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold tracking-tight text-center">三大核心功效</h2>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <Benefit icon={Activity} title="压力相关胃肠不适缓解" desc="当心松一点，肠更听话：从源头降低应激阈值，收敛腹胀/窜息等不适。"/>
            <Benefit icon={Brain} title="情绪稳定 · 焦虑下降" desc="心理益生菌协同 L-theanine 与 Ashwagandha，帮助心绪回到稳态。"/>
            <Benefit icon={Moon} title="睡更顺 · 白天更专注" desc="夜晚入睡更顺滑，白天专注力更在线，提升整体状态循环。"/>
          </div>
        </div>
      </section>

      {/* Formula */}
      <section id="formula" className="py-16 bg-gradient-to-b from-sky-50/60 to-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold tracking-tight text-center">配方与剂量</h2>
          <ul className="mt-6 space-y-3 text-sm max-w-2xl mx-auto">
            {['Lactobacillus helveticus R0052 · 2.7×10⁹ CFU','Bifidobacterium longum R0175 · 0.3×10⁹ CFU','Lactobacillus rhamnosus R0011 · 1.0×10⁹ CFU','L-theanine · 200 mg','Ashwagandha · 300 mg','P5P（磷酸吡哆醛）· 3 mg'].map((t, i)=>(<li key={i} className="flex items-start gap-2"><Check className="h-4 w-4 mt-1 text-sky-600"/>{t}</li>))}
          </ul>
        </div>
      </section>

      {/* Timeline */}
      <section id="timeline" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold tracking-tight text-center">体感时间线</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            <Step n="第 1–3 天" title="紧张‘降噪’" desc="部分人开始感觉心理‘紧’松一点，睡前更平稳。"/>
            <Step n="第 7–10 天" title="睡更顺 / 肠更稳" desc="入睡更顺滑，会议/通勤等场景下胃肠不适频率下降。"/>
            <Step n="第 30 天" title="稳态重建" desc="压力相关胃肠不适强度与频率更可控，白天专注度更在线。"/>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 bg-gradient-to-b from-white to-sky-50/60">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-semibold tracking-tight text-center">常见问题</h2>
          <div className="mt-8 divide-y divide-slate-200 border border-slate-200 rounded-2xl overflow-hidden">
            <FAQ q="为什么只有 4.0 Billion CFU？" a="DP-02 强调‘特定临床株系 × 有效剂量’，而非盲目堆叠数字。关键是被身体‘用得上’，实现协同与体感。"/>
            <FAQ q="多久能感受到变化？" a="许多人 7–10 天感觉紧张下降、入睡更顺；建议连续 30–60 天观察更清晰。"/>
            <FAQ q="与普通益生菌有何不同？" a="不是‘肠道清单’，而是‘情绪 × 胃肠’双通路：Mind→Gut 主路径协同，Gut→Mind 次路径打底，P5P 做神经递质辅因子。"/>
            <FAQ q="如何服用更友好？" a="每日 2 粒，餐后服用更友好。可与良好作息与放松训练（如 90 秒呼吸法）搭配。"/>
          </div>
        </div>
      </section>

      <footer className="py-10 border-t border-slate-200 text-center text-sm text-slate-500">© {new Date().getFullYear()} PureNutri®. All rights reserved.</footer>
    </div>
  );
}

function Card({ icon: Icon, title, bullets }:{icon:LucideIcon, title:string, bullets:string[]}){
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2">
        <Icon className="h-4 w-4 text-sky-600"/>
        <h3 className="font-medium text-slate-800">{title}</h3>
      </div>
      <ul className="mt-3 space-y-2 text-sm text-slate-700">
        {bullets.map((b,i)=> (<li key={i} className="flex items-start gap-2"><Check className="h-4 w-4 mt-1 text-sky-600"/>{b}</li>))}
      </ul>
    </div>
  );
}

function Benefit({ icon: Icon, title, desc }:{icon:LucideIcon, title:string, desc:string}){
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2">
        <Icon className="h-5 w-5 text-sky-600"/>
        <h3 className="font-medium text-slate-800">{title}</h3>
      </div>
      <p className="mt-2 text-sm text-slate-600">{desc}</p>
    </div>
  );
}

function Step({ n, title, desc }:{n:string, title:string, desc:string}){
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="text-xs font-medium text-sky-700">{n}</div>
      <h3 className="mt-1 font-medium text-slate-800">{title}</h3>
      <p className="mt-1 text-sm text-slate-600">{desc}</p>
    </div>
  );
}

function FAQ({ q, a }:{q:string, a:string}){
  return (
    <div className="p-6 hover:bg-slate-50 transition">
      <h3 className="font-medium text-slate-800">{q}</h3>
      <p className="mt-1 text-sm text-slate-600">{a}</p>
    </div>
  );
}
