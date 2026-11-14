# TikTok blockquote fallback

The Music page currently uses TikTok's official player iframe for the three selected posts. If the player iframe has an issue, this document contains the standard TikTok blockquote alternative. Use one embed method at a time; do not show the blockquotes alongside the active players.

TikTok has indicated that its blockquote embed method is being deprecated, so keep the official player as the default and use this only as a fallback. See [TikTok's video embed documentation](https://developers.tiktok.com/docs/en/embed-videos).

## Posts

Replace the corresponding player iframe inside each video card with its blockquote:

### Video 1

```tsx
<blockquote
  className="tiktok-embed"
  cite="https://www.tiktok.com/@worship.unplugged/video/7646482757291576599"
  data-video-id="7646482757291576599"
  style={{ maxWidth: "605px", minWidth: "325px" }}
>
  <section>
    <a
      target="_blank"
      rel="noopener noreferrer"
      title="@worship.unplugged"
      href="https://www.tiktok.com/@worship.unplugged?refer=embed"
    >
      @worship.unplugged
    </a>
  </section>
</blockquote>
```

### Video 2

```tsx
<blockquote
  className="tiktok-embed"
  cite="https://www.tiktok.com/@worship.unplugged/video/7511755606022196502"
  data-video-id="7511755606022196502"
  style={{ maxWidth: "605px", minWidth: "325px" }}
>
  <section>
    <a
      target="_blank"
      rel="noopener noreferrer"
      title="@worship.unplugged"
      href="https://www.tiktok.com/@worship.unplugged?refer=embed"
    >
      @worship.unplugged
    </a>
  </section>
</blockquote>
```

### Video 3

```tsx
<blockquote
  className="tiktok-embed"
  cite="https://www.tiktok.com/@worship.unplugged/video/7549704789144112407"
  data-video-id="7549704789144112407"
  style={{ maxWidth: "605px", minWidth: "325px" }}
>
  <section>
    <a
      target="_blank"
      rel="noopener noreferrer"
      title="@worship.unplugged"
      href="https://www.tiktok.com/@worship.unplugged?refer=embed"
    >
      @worship.unplugged
    </a>
  </section>
</blockquote>
```

After the blockquotes render, load TikTok's embed script once (for example, in a `useEffect` in the fallback component):

```tsx
useEffect(() => {
  const script = document.createElement("script");
  script.src = "https://www.tiktok.com/embed.js";
  script.async = true;
  document.body.appendChild(script);
  return () => script.remove();
}, []);
```

Keep the original TikTok post links available as links beneath the embeds, and retain the iframe `autoplay=0` behavior when switching back to the official player.
