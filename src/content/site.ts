/**
 * Page copy and offer data. Prices, figures, quotes and answers come from the current
 * sales page (contentcreator.com/prompt-edit); nothing here is estimated or invented.
 */

/**
 * Where the two buy buttons in the pricing section send the visitor.
 * This demo has no payment flow, so they open the live PromptEdit site, like a "Claim Deal" button on the current page.
 */
export const CHECKOUT_URL = "https://promptedit.com/";

export const makes = [
  { title: "Images", text: "AI clones, social posts, graphic design, image editing, thumbnails and online ads." },
  { title: "Video", text: "Clone videos, visual effects, cinematic films, ads, Reels, TikToks and YouTube videos." },
  { title: "Audio", text: "Voiceovers, voice clones, voice swaps, sound effects and music." },
  { title: "Plugins", text: "Use AI tools inside your editing software and add what you make straight to your project." },
] as const;

/** Monthly prices as shown in the "Before PromptEdit" picture on the current page. No total, because one plan can cover more than one tool. */
export const subscriptions = [
  { name: "Nano Banana Pro", price: "$19.99" },
  { name: "Veo 3", price: "$19.99" },
  { name: "Kling", price: "$25.99" },
  { name: "ElevenLabs", price: "$22" },
  { name: "ChatGPT", price: "$20" },
  { name: "Grok", price: "$30" },
  { name: "HeyGen", price: "$99" },
  { name: "Suno", price: "$10" },
] as const;

export const steps = [
  { title: "Buy credits", body: "Pay once for a credit pack, like putting gas in a car. You don’t need a subscription." },
  { title: "Use any tool", body: "Spend the same credits on image, video and audio tools across the whole site." },
  { title: "Top up when you run out", body: "Buy more only when you need more. There is no monthly bill unless you choose one." },
] as const;

export const library = [
  { name: "Sound effects", count: 60000 },
  { name: "Backgrounds", count: 5000 },
  { name: "LUTs", count: 4000 },
  { name: "Text animations", count: 3000 },
  { name: "Overlays", count: 2000 },
] as const;

export const testimonials = [
  { quote: "My daughter and I got more editing work done today in 3 hours than we normally do in 3 days!", name: "Hilda Schlueter", role: "Online course creator" },
  { quote: "My videos wouldn’t look HALF as good as they do if it wasn’t for the Content Creator Templates Library.", name: "Matt Lilley", role: "ContentCreator.com student" },
  { quote: "I don’t need any other digital asset subscriptions.", name: "Brady Hales", role: "ContentCreator.com student" },
] as const;

export const faqs = [
  { q: "What is PromptEdit?", a: "A grocery store for AI tools. You reach your favorite tools in one place and pay with credits instead of subscribing to each one. New tools are added as they come out." },
  { q: "Is the quality the same as on each tool’s own site?", a: "Yes. You are using the same tool, paid for per use instead of through that tool’s subscription." },
  { q: "Can I use what I create commercially?", a: "Yes. Everything you create or download during your active membership is cleared for commercial projects, with no extra licensing fee." },
  { q: "What is the Content Creator Templates Library?", a: "More than 100,000 royalty-free editing templates: LUTs, titles, visual effects, project templates, sound effects, motion backgrounds and more. It is included with the monthly plan, with unlimited downloads for one person." },
  { q: "Will the templates work in my editing software?", a: "Yes. The templates work across video editing platforms. Some custom templates are made for a specific editor." },
  { q: "Can I cancel or get a refund?", a: "You can cancel at any time. Within 30 days of purchase you can get a full refund on unused credits. Credits you have already spent can’t be refunded." },
  { q: "What happens to my templates if I cancel?", a: "Videos you made during your membership stay cleared for life. You can’t use the templates in new projects after you cancel." },
] as const;
