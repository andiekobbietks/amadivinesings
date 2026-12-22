import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUp, AudioLines, Camera, Loader2, Mic, Pause, Play, Plus, ShieldCheck, Square, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Wordmark from '@/components/Wordmark';

export default function PracticeLab() {
  const [state, setState] = useState<'idle' | 'loading' | 'ready' | 'generating'>('idle');
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [prompt, setPrompt] = useState('');
  const [answer, setAnswer] = useState('');
  const [camera, setCamera] = useState(false);
  const [recording, setRecording] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [clip, setClip] = useState<{ url: string; name: string; samples: Float32Array } | null>(null);
  const [bars, setBars] = useState<number[]>(Array(32).fill(4));
  const worker = useRef<Worker>();
  const video = useRef<HTMLVideoElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const stream = useRef<MediaStream>();
  const micStream = useRef<MediaStream>();
  const recorder = useRef<MediaRecorder>();
  const input = useRef<HTMLInputElement>(null);
  const url = useRef<string>();
  const audioContext = useRef<AudioContext>();
  const analyser = useRef<AnalyserNode>();
  const frame = useRef<number>();
  const mounted = useRef(true);
  useEffect(() => () => {
    mounted.current = false; worker.current?.terminate();
    stream.current?.getTracks().forEach(t => t.stop()); micStream.current?.getTracks().forEach(t => t.stop());
    if (url.current) URL.revokeObjectURL(url.current);
    if (frame.current) cancelAnimationFrame(frame.current);
    void audioContext.current?.close();
  }, []);
  function load() {
    setError('');
    if (!('gpu' in navigator)) { setError('This browser does not support WebGPU. You can still try local audio playback; use a WebGPU-capable browser for the model.'); return; }
    setState('loading'); worker.current?.terminate();
    const next = new Worker(new URL('../lib/practice-model.worker.ts', import.meta.url), { type: 'module' }); worker.current = next;
    next.onmessage = ({ data }) => {
      if (data.type === 'progress') setProgress(data.progress);
      if (data.type === 'ready') setState('ready');
      if (data.type === 'token') setAnswer(a => a + data.text);
      if (data.type === 'done') setState('ready');
      if (data.type === 'error') { setError(data.message); setState('idle'); }
    };
    next.onerror = () => { setError('The model worker stopped. Try a device with more available memory.'); setState('idle'); };
    next.postMessage({ type: 'load' });
  }
  async function attach(file: Blob, name: string) {
    try {
      setError('');
      if (file.size > 20 * 1024 * 1024) throw new Error('Choose an audio clip under 20 MB.');
      const context = new AudioContext({ sampleRate: 16000 });
      let buffer: AudioBuffer;
      try { buffer = await context.decodeAudioData(await file.arrayBuffer()); } finally { await context.close(); }
      if (buffer.duration > 30) throw new Error('Choose a short practice clip of 30 seconds or less.');
      const samples = new Float32Array(buffer.length);
      for (let c = 0; c < buffer.numberOfChannels; c++) {
        const channel = buffer.getChannelData(c);
        for (let i = 0; i < samples.length; i++) samples[i] += channel[i] / buffer.numberOfChannels;
      }
      if (!mounted.current) return;
      audio.current?.pause(); setPlaying(false);
      if (url.current) URL.revokeObjectURL(url.current);
      url.current = URL.createObjectURL(file); setClip({ url: url.current, name, samples });
    } catch (e) { if (mounted.current) setError(e instanceof Error ? e.message : 'This audio format could not be opened.'); }
  }
  async function toggleCamera() {
    if (camera) { stream.current?.getTracks().forEach(t => t.stop()); setCamera(false); return; }
    try {
      const next = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
      if (!mounted.current) { next.getTracks().forEach(t => t.stop()); return; }
      stream.current = next;
      if (video.current) { video.current.srcObject = next; await video.current.play(); }
      setCamera(true);
    } catch { stream.current?.getTracks().forEach(t => t.stop()); setError('Camera access was not granted. Continue with text or audio.'); }
  }
  async function toggleRecording() {
    if (recording) { recorder.current?.stop(); return; }
    try {
      const next = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      if (!mounted.current) { next.getTracks().forEach(t => t.stop()); return; }
      micStream.current = next;
      const rec = new MediaRecorder(next); recorder.current = rec;
      const chunks: Blob[] = []; rec.ondataavailable = e => { if (e.data.size) chunks.push(e.data); };
      const timer = window.setTimeout(() => { if (rec.state === 'recording') rec.stop(); }, 30000);
      rec.onstop = () => { window.clearTimeout(timer); next.getTracks().forEach(t => t.stop()); if (mounted.current) { setRecording(false); void attach(new Blob(chunks, { type: rec.mimeType }), 'My practice take'); } };
      rec.start(); setRecording(true);
    } catch { micStream.current?.getTracks().forEach(t => t.stop()); setError('Microphone access or recording is unavailable. Choose an audio file instead.'); }
  }
  async function playback() {
    if (!audio.current) return;
    if (playing) { audio.current.pause(); return; }
    try {
      if (!audioContext.current) {
        audioContext.current = new AudioContext(); analyser.current = audioContext.current.createAnalyser(); analyser.current.fftSize = 128;
        audioContext.current.createMediaElementSource(audio.current).connect(analyser.current); analyser.current.connect(audioContext.current.destination);
      }
      await audioContext.current.resume(); await audio.current.play();
      const draw = () => { const data = new Uint8Array(analyser.current!.frequencyBinCount); analyser.current!.getByteFrequencyData(data); setBars(Array.from(data.slice(0,32), n => 4 + n/5)); frame.current = requestAnimationFrame(draw); }; draw();
    } catch { setError('Playback could not start. Try another supported audio format.'); }
  }
  function submit() {
    if (state !== 'ready' || !prompt.trim()) return;
    let image: string | undefined;
    if (camera && video.current?.videoWidth) {
      const canvas = document.createElement('canvas'); canvas.width = 640; canvas.height = Math.round(640 * video.current.videoHeight / video.current.videoWidth);
      canvas.getContext('2d')?.drawImage(video.current,0,0,canvas.width,canvas.height); image = canvas.toDataURL('image/jpeg',.8);
    }
    setAnswer(''); setState('generating'); setError('');
    worker.current?.postMessage({ type: 'generate', prompt: prompt.trim(), image, audio: clip?.samples });
  }
  return <main className="practice-lab">
    <video ref={video} muted playsInline className={`lab-camera ${camera ? '' : 'hidden'}`}/><div className="lab-vignette"/>
    <header className="relative z-10 flex items-center justify-between gap-4 p-5 md:p-8"><Link to="/studio" className="flex items-center gap-2 text-xs"><ArrowLeft size={16}/> Back to Studio</Link><Wordmark className="text-2xl"/><span className="hidden text-xs text-muted-foreground sm:block">EXPERIMENTAL / LOCAL AI</span></header>
    <section className="lab-center">
      {!answer && <><span className="lab-emblem"><AudioLines size={40}/></span><p className="label-mono text-sun">A little space to explore</p><h1 className="mt-5 text-[clamp(3rem,7vw,6rem)]">Your voice.<br/><span className="text-sun">In the moment.</span></h1><p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">A camera, a short take, a thoughtful question.<br/>Explore with Gemma 4, running in your browser.</p></>}
      {answer && <div aria-live="polite" className="lab-answer"><p className="mb-4 label-mono text-sun">Experimental practice suggestions</p><p className="whitespace-pre-wrap text-sm leading-7">{answer}</p></div>}
      {state === 'idle' && <div className="mt-7"><Button onClick={load} className="rounded-full px-8">Load local model</Button><p className="mx-auto mt-3 max-w-md text-[10px] leading-relaxed text-muted-foreground">Downloads large model files from Hugging Face. Requires WebGPU and substantial memory. Audio and camera frames are not sent for inference.</p></div>}
      {state === 'loading' && <div role="status" className="mx-auto mt-7 max-w-xs"><Loader2 className="mx-auto mb-3 animate-spin text-sun"/><p className="text-xs">Downloading model files · {Math.round(progress)}%</p><Button variant="ghost" className="mt-2" onClick={() => { worker.current?.terminate(); setState('idle'); setProgress(0); }}>Cancel download</Button></div>}
    </section>
    <div className="lab-dock">
      {error && <div role="alert" className="mb-3 rounded-2xl border border-sun/40 bg-card p-4 text-xs leading-relaxed">{error}</div>}
      {clip && <div className="mb-3 rounded-2xl border border-border bg-card/90 px-4 py-3"><div className="flex items-center gap-3"><Button size="icon" variant="ghost" aria-label={playing ? 'Pause audio' : 'Play audio'} onClick={playback}>{playing ? <Pause/> : <Play/>}</Button><span className="min-w-0 flex-1 truncate text-xs">{clip.name}</span><div className="lab-wave" aria-label={playing ? 'Live playback waveform' : 'Playback paused'}>{bars.map((h,i) => <span key={i} style={{ height: playing ? h : 4 }}/>)}</div><Button size="icon" variant="ghost" aria-label="Remove audio" onClick={() => { audio.current?.pause(); setClip(null); if (url.current) URL.revokeObjectURL(url.current); }}><X/></Button></div></div>}
      <div className="mb-3 flex flex-wrap justify-center gap-2">{['Suggest a gentle warm-up','Help me practise diction','Describe this practice clip'].map(text => <button key={text} onClick={() => setPrompt(text)} className="rounded-full border border-border bg-card/60 px-3 py-2 text-[10px] hover:border-sun">{text}</button>)}</div>
      <form onSubmit={e => { e.preventDefault(); submit(); }} className="lab-input"><Button type="button" variant="ghost" size="icon" aria-label={recording ? 'Stop recording' : 'Record practice audio'} onClick={toggleRecording} disabled={state === 'generating'} className={recording ? 'text-sun' : ''}>{recording ? <Square/> : <Mic/>}</Button><input aria-label="Ask the practice companion" placeholder="Ask about your practice…" value={prompt} onChange={e => setPrompt(e.target.value)} maxLength={2000}/><Button type="button" variant="ghost" size="icon" aria-label={camera ? 'Stop camera' : 'Start camera'} onClick={toggleCamera}><Camera/></Button><Button type="button" variant="ghost" size="icon" aria-label="Choose audio file" onClick={() => input.current?.click()}><Plus/></Button><Button type="submit" size="icon" className="rounded-xl" disabled={state !== 'ready' || !prompt.trim() || recording} aria-label="Send practice question">{state === 'generating' ? <Loader2 className="animate-spin"/> : <ArrowUp/>}</Button></form>
      <p role="status" className="mt-3 text-center text-[10px] text-muted-foreground">{recording ? 'Recording · stops at 30 seconds' : state === 'ready' ? 'Local model ready · experimental feedback, not an assessment' : 'Audio stays in this tab · 30 seconds maximum'}</p><p className="mt-2 flex items-center justify-center gap-1 text-[9px] text-muted-foreground"><ShieldCheck size={12}/> Not a vocal-health or technique diagnosis.</p>
    </div>
    <input ref={input} type="file" accept="audio/*" className="hidden" aria-label="Practice audio file" onChange={e => { const file = e.target.files?.[0]; if (file) void attach(file,file.name); e.target.value = ''; }}/>
    <audio ref={audio} src={clip?.url} onPlay={() => setPlaying(true)} onPause={() => { setPlaying(false); if (frame.current) cancelAnimationFrame(frame.current); }} onEnded={() => { setPlaying(false); if (frame.current) cancelAnimationFrame(frame.current); }}/>
  </main>;
}
