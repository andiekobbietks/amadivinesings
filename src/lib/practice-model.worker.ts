import { AutoProcessor, AutoModelForImageTextToText, TextStreamer, RawImage } from '@huggingface/transformers';
const modelId = 'onnx-community/gemma-4-E2B-it-ONNX';
let processor: Awaited<ReturnType<typeof AutoProcessor.from_pretrained>>;
let model: Awaited<ReturnType<typeof AutoModelForImageTextToText.from_pretrained>>;
let busy = false;
const send = (data: object) => self.postMessage(data);
self.onmessage = async ({ data }) => {
  if (busy) return;
  busy = true;
  try {
    if (data.type === 'load') {
      [processor, model] = await Promise.all([
        AutoProcessor.from_pretrained(modelId),
        AutoModelForImageTextToText.from_pretrained(modelId, {
          device: 'webgpu', dtype: { audio_encoder: 'fp16', vision_encoder: 'fp16', embed_tokens: 'q4f16', decoder_model_merged: 'q4f16' },
          progress_callback: event => { if ('progress' in event) send({ type: 'progress', progress: event.progress }); },
        }),
      ]);
      send({ type: 'ready' });
    } else if (data.type === 'generate') {
      if (!processor || !model) throw new Error('Load the model first.');
      const content = [...(data.image ? [{ type: 'image' }] : []), ...(data.audio ? [{ type: 'audio' }] : []), { type: 'text', text: data.prompt }];
      const prompt = processor.apply_chat_template([
        { role: 'system', content: 'You are an experimental vocal-practice companion. Give concise supportive suggestions. Audio/video cannot diagnose vocal health, strain, breath support or correct technique. Never claim validated assessments or medical advice. If discomfort is mentioned, advise stopping and seeking qualified guidance. Describe observable evidence and uncertainty. Never invent observations.' },
        { role: 'user', content },
      ], { add_generation_prompt: true, enable_thinking: false });
      const image = data.image ? await RawImage.fromURL(data.image) : null;
      const inputs = await processor(prompt, image, data.audio || null, { add_special_tokens: false });
      await model.generate({ ...inputs, max_new_tokens: 384, do_sample: false,
        streamer: new TextStreamer(processor.tokenizer, { skip_prompt: true, skip_special_tokens: true, callback_function: text => send({ type: 'token', text }) }),
      });
      send({ type: 'done' });
    }
  } catch (error) { send({ type: 'error', message: error instanceof Error ? error.message : 'The local model could not run on this device.' }); }
  finally { busy = false; }
};
