import { useEffect, useRef, useState } from "react";
import { ArrowLeft, AudioLines, BatteryFull, Check, ChevronRight, Flame, Home, Pause, Play, Signal, Sparkles, Star, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type CompanionScreen = "practice" | "pitch" | "capture";
const wave = Array.from({ length: 38 }, (_, i) => 12 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * .31)) * 58);
export default function CompanionPhone({ screen, className = "" }: { screen: CompanionScreen; className?: string }) {
  const [complete, setComplete] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [saved, setSaved] = useState(false);
  const tone = useRef<AudioContext>();
  const [previewPlaying, setPreviewPlaying] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<CompanionScreen>(screen);
  useEffect(() => () => { void tone.current?.close(); }, []);
  async function toggleTone() {
    if (previewPlaying) { await tone.current?.close(); tone.current = undefined; setPreviewPlaying(false); return; }
    const ctx = new AudioContext(); tone.current = ctx;
    const osc = ctx.createOscillator(); const gain = ctx.createGain();
    osc.frequency.value = 261.63; gain.gain.value = .025;
    osc.connect(gain); gain.connect(ctx.destination); osc.start(); await ctx.resume(); setPreviewPlaying(true);
  }
  const [key, setKey] = useState("C4");
  return <div className={cn("companion-phone", previewPlaying && "phone-playing", className)} data-testid={`phone-${screen}`}>
    <div className={cn("phone-island", previewPlaying && "island-active")} aria-label={previewPlaying ? "Sample tone playing" : "Activity island idle"}>{previewPlaying && <><AudioLines size={12}/><span className="island-wave">{[0,1,2,3,4,5].map(i=><i key={i} style={{animationDelay:`${i*.12}s`}}/>)}</span></>}</div>
    <div className="flex items-center justify-between px-6 pb-5 pt-5 text-[10px] font-semibold"><span>9:41</span><span className="flex gap-1"><Signal size={12}/><Wifi size={12}/><BatteryFull size={15}/></span></div>
    <div className="phone-preview-banner">Expo Go · SDK 52 Preview<span>Style simulation · Web prototype</span></div>
    <div className="px-5 phone-content" key={currentScreen}>
      <div className="mb-6 flex items-center justify-between"><span className="flex items-center gap-2 text-[11px] font-semibold"><AudioLines size={18} className="text-sun"/> Vocal companion</span><span className="rounded-full border border-border px-2 py-1 text-[8px] text-sun">DEMO</span></div>
      {currentScreen === "practice" && <>
        <p className="text-[10px] text-muted-foreground">A little practice. A little magic.</p><h3 className="mt-2 text-[34px]">Hello, singer.</h3>
        <div className="my-5 flex items-center gap-3 rounded-2xl bg-sun p-4 text-aubergine"><Flame size={33}/><div><strong className="text-2xl">{complete ? "8" : "7"} days</strong><p className="text-[9px]">Your voice is showing up.</p></div><Sparkles className="ml-auto" size={20}/></div>
        <div className="flex justify-between text-[9px] text-muted-foreground"><span>YOUR WEEK</span><span>Gentle consistency &gt; perfection</span></div>
        <div className="my-3 flex justify-between">{"MTWTFSS".split("").map((d,i)=><div key={i} className="text-center"><span className={cn("mb-2 flex h-7 w-7 items-center justify-center rounded-full", i<5 || complete ? "bg-orchid text-foreground" : "bg-muted text-muted-foreground")}>{i<5 || complete ? <Check size={12}/> : "·"}</span><span className="text-[8px]">{d}</span></div>)}</div>
        <div className="mt-5 rounded-2xl border border-border bg-card p-4"><p className="text-[8px] text-sun">TODAY’S LITTLE WIN · 5 MIN</p><h4 className="mt-3 text-xl">Wake up your voice</h4><p className="my-3 text-[10px] leading-relaxed text-muted-foreground">Easy hums. Gentle slides. Your own comfortable range.</p><Button className="w-full rounded-full text-[11px]" onClick={()=>setComplete(!complete)}>{complete ? <><Check/> Sample practice complete</> : <><Play/> Try sample warm-up</>}</Button></div>
        <p className="mt-4 flex items-center justify-center gap-1 text-[9px] text-muted-foreground"><Star size={11} className="text-sun"/> {complete ? "+20" : "120"} example XP · No pressure to keep a streak</p>
      </>}
      {currentScreen === "pitch" && <>
        <p className="flex items-center gap-2 text-[10px] text-muted-foreground"><ArrowLeft size={12}/> Find your note</p><h3 className="mt-3 text-[32px]">See your sound.</h3><p className="mt-2 text-[10px] text-muted-foreground">A visual guide, not a judgement.</p>
        <div className="pitch-orbit my-7"><div className="text-center"><span className="text-[9px] text-muted-foreground">EXAMPLE NOTE</span><div className="font-display text-6xl text-sun">{key}</div><span className="text-[10px]">{playing ? "+8" : "−12"} cents · sample</span></div></div>
        <div className="flex items-center gap-1">{["C4","D4","E4"].map(n=><Button key={n} size="sm" variant={key===n?"default":"outline"} aria-pressed={key===n} onClick={()=>setKey(n)} className="flex-1 rounded-full text-[10px]">{n}</Button>)}</div>
        <div className="my-5 rounded-2xl bg-card p-4"><div className="flex justify-between text-[9px]"><span>Pitch trace</span><span className="text-sun">Synthetic data</span></div><svg viewBox="0 0 220 60" className="mt-3 w-full text-orchid" aria-label="Illustrative pitch trace"><path d="M0 30H220" stroke="currentColor" strokeDasharray="3 5" opacity=".4"/><path d="M0 40 Q20 10 40 32 T80 27 T120 33 T160 27 T220 30" fill="none" stroke="currentColor" strokeWidth="3"/></svg><p className="text-[9px] leading-relaxed text-muted-foreground">Pitch feedback alone cannot tell you whether singing feels comfortable or healthy.</p></div>
        <Button className="w-full rounded-full text-[11px]" onClick={()=>setPlaying(!playing)}><Play/>{playing ? "Pause pitch simulation" : "Run pitch simulation"}</Button>
      </>}
      {currentScreen === "capture" && <>
        <p className="text-[10px] text-muted-foreground">For the melodies that find you.</p><h3 className="mt-2 text-[32px]">Keep that idea.</h3><p className="mt-3 text-[10px] leading-relaxed text-muted-foreground">A future scratchpad for the moments worth coming back to.</p>
        <div className="mt-6 rounded-2xl border border-border bg-card p-4"><div className="flex justify-between text-[9px]"><span className="text-sun">ROLLING BUFFER · CONCEPT</span><span>00:30</span></div><div className="my-6 flex h-20 items-center justify-between gap-1" aria-label="Example audio waveform">{wave.map((h,i)=><span key={i} className={cn("w-1 rounded-full bg-orchid", previewPlaying && "phone-wave-bar")} style={{height:h,animationDelay:`${i*.07}s`}}/>)}</div><p className="text-[9px] text-muted-foreground">Illustration only. No microphone is active.</p></div>
        <Button className="my-5 h-14 w-full rounded-full" onClick={()=>setSaved(!saved)}><Star/>{saved ? "Example melody saved" : "Flag sample melody"}</Button>
        <div className="rounded-2xl bg-cream p-4 text-aubergine"><p className="text-[8px] font-semibold">YOUR IDEA SHELF</p><div className="mt-3 flex items-center justify-between"><div><h4 className="text-lg">{saved ? "New little melody" : "Sunday morning hum"}</h4><p className="mt-1 text-[9px]">30 seconds · Example take</p></div><AudioLines size={25}/></div><p className="mt-3 text-[9px]">Future: listen back, add notes, export audio.</p></div>
      </>}
    </div>
    <Button variant="ghost" className="mx-5 mb-3 mt-3 rounded-full text-[10px]" onClick={toggleTone}>{previewPlaying ? <Pause/> : <Play/>}{previewPlaying ? "Pause sample tone" : "Play sample tone"}</Button>
    <div className="mt-auto flex items-center justify-around border-t border-border px-4 py-4 text-muted-foreground">{([{id:"practice",label:"Practice",icon:Home},{id:"pitch",label:"Pitch",icon:AudioLines},{id:"capture",label:"Ideas",icon:Star}] as const).map(({id,label,icon:Icon})=><button key={id} aria-label={`Open ${label} screen`} aria-pressed={currentScreen===id} onClick={()=>setCurrentScreen(id)} className={cn("flex min-h-10 min-w-12 flex-col items-center justify-center gap-1 text-[8px]",currentScreen===id && "text-sun")}><Icon size={17}/>{label}</button>)}</div><div className="mx-auto mb-2 h-1 w-20 rounded-full bg-foreground/60"/>
  </div>;
}
