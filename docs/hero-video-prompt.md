# Hero film prompt: "Full colour"

The hero stage currently runs a live 3D rainbow. This is the prompt for the film that can replace it. It is written for Veo 3, Runway Gen-4, Kling or Higgsfield, and it works as a brief for a 3D artist too.

## Why this concept

- It tells the brand line in eight seconds with no words: things start grey, then arrive in full colour.
- It uses objects, not people. AI video of disabled or queer people tends to come out as stereotype, and your own team photos already do that job honestly. The film sets the mood and the photos show the humans.
- It matches your photography: white studio, balloons, the rainbow silk.
- A wordless loop with no faces has no captions, no lip sync and no consent questions to manage.

## Master prompt (16:9, 8 seconds, seamless loop)

```
A playful 3D stop-motion style product film on a seamless white studio cyclorama,
soft even daylight, gentle contact shadows, shallow depth of field, 35mm lens,
slow continuous dolly from left to right at table height.

On the white floor sits a small arrangement of everyday objects modelled in matte
clay and soft-touch plastic: a kettle with two mugs, a weekly pill organiser, a set
of house keys on a bus card lanyard, a pair of over-ear headphones, a tablet showing
a simple grid of picture symbols, a plush toy shark, and a cluster of round balloons
on ribbons. At the start every object is pale matte grey, like an unpainted model.

A long ribbon of translucent rainbow silk drifts through the frame from left to
right, as if carried by a slow breeze. Each object it passes over blooms into
saturated colour: bubblegum pink, warm peach, sunshine yellow, soft mint green,
sky blue, lilac. Colour spreads across each surface like ink soaking into paper.
The objects give a tiny happy bounce as they turn to colour, squash and stretch,
tactile and handmade.

In the final two seconds the silk settles into a thick, rounded rainbow arch at the
centre of frame, the balloons rise gently around it, and the camera holds.

Mood: warm, joyful, safe, a little cheeky. Pastel palette on white with deep plum
(#632565) as the only dark accent. No people, no hands, no faces, no text, no
logos, no flags.

The last frame matches the first frame composition so the clip loops cleanly.
```

## Negative prompt

```
people, faces, hands, wheelchairs, medical equipment, hospital, text, captions,
letters, logos, watermarks, flags, photorealistic skin, dark moody lighting, neon,
glitter overload, lens flare, fast cuts, camera shake, flicker, strobing,
glossy chrome, horror, clutter, low resolution, morphing artefacts
```

## Shot timing

| Time | What happens |
| --- | --- |
| 0.0 to 1.0s | Wide hold. Everything pale grey on white. Camera starts its slow dolly. |
| 1.0 to 5.5s | Silk ribbon travels left to right. Objects bloom into colour one by one, each with a small bounce. |
| 5.5 to 7.0s | Silk curls into the rainbow arch at centre. Balloons lift. |
| 7.0 to 8.0s | Hold on the arch, then colour eases back toward the opening frame for the loop. |

## Variants to generate

1. Desktop hero, 16:9, 8 seconds. This is the main one.
2. Mobile hero, 4:5, 6 seconds. Same prompt, add "vertical composition, objects stacked in depth, arch fills the top third".
3. Social cut, 9:16, 8 seconds, for Reels, TikTok and Shorts. End on a held frame so you can overlay "We see you in full colour" in the app.
4. Still poster. Export the final arch frame as the poster image and as a 1200x630 social card.

## Safety rules for the edit

- No flashing. Keep it under three flashes a second and avoid hard cuts between light and dark (WCAG 2.3.1).
- The clip is decoration, so it stays muted and has no audio track. Do not put any message in it that is not also in the page text.
- The page already gives visitors a "Pause motion" button in the dock and honours the reduced-motion system setting. When either is on, the video shows its poster frame and does not play.

## Export settings

Target under 2.5 MB for the MP4 so the hero does not hurt page speed.

```bash
ffmpeg -i master.mov -an -vf "scale=1920:-2,fps=30" -c:v libx264 -crf 24 -preset slow -pix_fmt yuv420p -movflags +faststart public/video/rc-hero.mp4
```

```bash
ffmpeg -i master.mov -an -vf "scale=1920:-2,fps=30" -c:v libvpx-vp9 -crf 34 -b:v 0 -row-mt 1 public/video/rc-hero.webm
```

```bash
ffmpeg -i master.mov -vf "select=eq(n\,0),scale=1920:-2" -frames:v 1 -q:v 3 public/video/rc-hero.jpg
```

## Turning it on

In `src/content.js`, replace `HERO_VIDEO = null` with:

```js
export const HERO_VIDEO = {
  mp4: "/video/rc-hero.mp4",
  webm: "/video/rc-hero.webm",
  poster: "/video/rc-hero.jpg",
};
```

The stage then plays the film in place of the 3D scene. Nothing else changes.

## Making the film findable (video SEO and AEO)

A background loop on its own earns no search traffic. To make it work harder:

1. Upload the social cut to YouTube with the title "Rainbow Connections: NDIS support that sees you in full colour" and a description that repeats the facts on the page (who, where, which supports, phone number).
2. Add this to the structured data in `src/content.js` once the file is live. Fill in the real upload date.

```json
{
  "@type": "VideoObject",
  "name": "Rainbow Connections: support that sees you in full colour",
  "description": "Everyday objects turn from grey to full colour as a rainbow ribbon passes over them. A short film from Rainbow Connections Disability Services, a registered NDIS provider on the Central Coast and in Newcastle.",
  "thumbnailUrl": "https://rainbowconnections.com.au/video/rc-hero.jpg",
  "contentUrl": "https://rainbowconnections.com.au/video/rc-hero.mp4",
  "uploadDate": "YYYY-MM-DD",
  "duration": "PT8S"
}
```

3. The higher-value video for search and AI answers is a real one: a 60 to 90 second piece with a team member answering "How do I get started with Rainbow Connections?" on camera, with captions and a transcript on the page. Answer engines quote transcripts. They cannot quote a wordless loop.
