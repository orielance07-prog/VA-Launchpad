import type { LucideIcon } from "lucide-react"
import { Mail, FolderKanban, ShoppingBag, Table2 } from "lucide-react"

/* ─────────────────────────  Shared types  ───────────────────────── */

export type Persona = {
  name: string
  business: string
  role: string
  avatar: string // initials
  personality: string
  mood: "warm" | "stressed" | "demanding" | "upbeat"
  traits: string[]
}

export type Email = {
  id: string
  from: string
  fromEmail: string
  subject: string
  preview: string
  body: string
  time: string
  unread: boolean
  flagged?: boolean // the email the mission wants answered
}

export type Order = {
  id: string
  customer: string
  item: string
  qty: number
  total: number
  status: "Unfulfilled" | "Fulfilled" | "Refunded"
  flagged?: boolean
}

export type TrelloCard = { id: string; title: string; label: string; tone: "emerald" | "violet" | "amber" }
export type TrelloColumn = { id: string; title: string; cards: TrelloCard[] }

export type SheetData = {
  filename: string
  columns: string[]
  rows: string[][]
  flagRow?: number // row to highlight
  actionLabel?: string // when set, a button appears on the flagged row → fires 'sheet'
}

export type ReplyOption = {
  id: string
  text: string
  reaction: string
  quality: "great" | "ok" | "poor"
}
export type ChatBeat = { client: string[]; prompt: string; options: ReplyOption[] }

export type ToolKey = "gmail" | "shopify" | "trello" | "sheet"
export type ToolAction = "reply" | "fulfill" | "board" | "sheet"

export type Objective = {
  id: string
  label: string
  via: "chat" | { tool: ToolKey; action: ToolAction }
}

export type Mission = {
  id: string
  niche: string
  title: string
  client: Persona
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  durationMin: number
  xpReward: number
  brief: string
  /** One-line situation used to ground the AI client roleplay. */
  situation: string
  deliverables: string[]
  deadline: string
  objectives: Objective[]
  tools: ToolKey[]
  data: {
    inbox?: Email[]
    orders?: Order[]
    board?: TrelloColumn[]
    sheet?: SheetData
  }
  /** Fallback scripted roleplay (used when no AI key is configured). */
  roleplay: ChatBeat[]
}

export const toolMeta: Record<ToolKey, { name: string; icon: LucideIcon }> = {
  gmail: { name: "Gmail", icon: Mail },
  shopify: { name: "Shopify", icon: ShoppingBag },
  trello: { name: "Trello", icon: FolderKanban },
  sheet: { name: "Sheet", icon: Table2 },
}

/* ════════════════════════════════════════════════════════════════
   MISSION 1 — E-commerce rescue
════════════════════════════════════════════════════════════════ */

const ecomRescue: Mission = {
  id: "ecom-rescue",
  niche: "E-commerce VA",
  title: "The Monday Morning Rescue",
  client: {
    name: "Bella Navarro",
    business: "Bella & Co. — boutique fashion",
    role: "Founder",
    avatar: "BN",
    personality: "Warm but overwhelmed",
    mood: "stressed",
    traits: ["Kind", "Busy", "Detail-light", "Grateful for initiative"],
  },
  difficulty: "Intermediate",
  durationMin: 5,
  xpReward: 320,
  brief:
    "Bella runs a small boutique and is drowning. An angry customer is threatening a chargeback, an order never shipped, and the board is a mess. Step in, calm the client, fix the order, and close out the day like a pro.",
  situation:
    "It's Monday morning. A customer named Karen is furious that order #1042 (a Linen Wrap Dress) never shipped after 6 days and is threatening a chargeback. The dress was just restocked. You are Bella's new VA, jumping in to help.",
  deliverables: [
    "Reply to Karen's complaint (Order #1042)",
    "Fulfill the unshipped order",
    "Update the Trello board",
    "Send Bella an end-of-day report",
  ],
  deadline: "Today, 9:00 AM",
  objectives: [
    { id: "chat", label: "Brief the client & agree on a plan", via: "chat" },
    { id: "email", label: "Reply to Karen's complaint", via: { tool: "gmail", action: "reply" } },
    { id: "fulfill", label: "Fulfill order #1042 in Shopify", via: { tool: "shopify", action: "fulfill" } },
    { id: "board", label: "Move 2 cards to Done in Trello", via: { tool: "trello", action: "board" } },
  ],
  tools: ["gmail", "shopify", "trello", "sheet"],
  data: {
    inbox: [
      {
        id: "e1",
        from: "Karen M.",
        fromEmail: "karen.m@email.com",
        subject: "Where is my order?! Order #1042",
        preview: "I ordered 6 days ago and NOTHING. This is unacceptable...",
        body: "I ordered the Linen Wrap Dress 6 days ago (Order #1042) and I've heard NOTHING. No tracking, no update, nothing. I needed this for an event this weekend. This is completely unacceptable. I want an answer NOW or I'm disputing the charge.",
        time: "8:02 AM",
        unread: true,
        flagged: true,
      },
      {
        id: "e2",
        from: "Shopify",
        fromEmail: "no-reply@shopify.com",
        subject: "Order #1042 is ready to fulfill",
        preview: "1 item is paid and awaiting fulfillment.",
        body: "Order #1042 from Karen M. has been paid and is awaiting fulfillment. Item: Linen Wrap Dress (M) ×1. Ship to: 14 Mabini St, Cebu City.",
        time: "7:40 AM",
        unread: true,
      },
      {
        id: "e3",
        from: "Supplier — ThreadHouse",
        fromEmail: "orders@threadhouse.ph",
        subject: "Restock confirmed: Linen Wrap Dress",
        preview: "Your restock of 40 units shipped this morning.",
        body: "Good news — your restock of the Linen Wrap Dress (40 units, sizes S–L) shipped this morning and arrives within 24 hours.",
        time: "Yesterday",
        unread: false,
      },
    ],
    orders: [
      { id: "#1042", customer: "Karen M.", item: "Linen Wrap Dress (M)", qty: 1, total: 2480, status: "Unfulfilled", flagged: true },
      { id: "#1041", customer: "Jen R.", item: "Silk Scrunchie ×3", qty: 3, total: 540, status: "Unfulfilled" },
      { id: "#1040", customer: "Mike D.", item: "Canvas Tote", qty: 1, total: 890, status: "Fulfilled" },
      { id: "#1039", customer: "Ana P.", item: "Linen Wrap Dress (S)", qty: 1, total: 2480, status: "Fulfilled" },
    ],
    board: [
      {
        id: "todo",
        title: "To do",
        cards: [
          { id: "c1", title: "Reply to Karen (#1042)", label: "Support", tone: "amber" },
          { id: "c2", title: "Fulfill order #1042", label: "Orders", tone: "emerald" },
          { id: "c3", title: "Restock listing live", label: "Catalog", tone: "violet" },
        ],
      },
      { id: "doing", title: "In progress", cards: [{ id: "c4", title: "Weekly sales recap", label: "Reporting", tone: "violet" }] },
      { id: "done", title: "Done", cards: [{ id: "c5", title: "Schedule IG posts", label: "Social", tone: "emerald" }] },
    ],
    sheet: {
      filename: "inventory.xlsx",
      columns: ["Product", "SKU", "Stock", "Price ₱"],
      rows: [
        ["Linen Wrap Dress (S)", "LWD-S", "12", "2480"],
        ["Linen Wrap Dress (M)", "LWD-M", "0", "2480"],
        ["Linen Wrap Dress (L)", "LWD-L", "8", "2480"],
        ["Silk Scrunchie", "SSC-1", "54", "180"],
        ["Canvas Tote", "CVT-1", "23", "890"],
      ],
      flagRow: 1,
    },
  },
  roleplay: [
    {
      client: [
        "Hi! Thank you so much for jumping in today 🙏",
        "I'm completely swamped. There's an angry customer — Karen — and I honestly haven't even looked. Can you handle it?",
      ],
      prompt: "How do you open with Bella?",
      options: [
        { id: "a", text: "On it. I'll read Karen's email, check the order status, and get back to you with a plan in 5 minutes.", reaction: "Oh thank goodness. Yes please — you're a lifesaver. 💚", quality: "great" },
        { id: "b", text: "Sure, what do you want me to say to her?", reaction: "Umm… I'm not sure, that's kind of why I need help? Just use your judgment I guess.", quality: "ok" },
        { id: "c", text: "That's really a manager's job, not mine.", reaction: "Oh. I thought this was exactly what I hired a VA for…", quality: "poor" },
      ],
    },
    {
      client: ["So what's the actual situation with Karen's order?"],
      prompt: "You've opened Gmail and Shopify. What do you report back?",
      options: [
        { id: "a", text: "Order #1042 was paid but never fulfilled — it sat unshipped. The restock landed though, so we can ship today and offer her express delivery + an apology.", reaction: "Ahh that makes sense. Yes — ship it today and let's make it right. Perfect.", quality: "great" },
        { id: "b", text: "She's just angry, I'll tell her to be patient.", reaction: "Please don't say that 😅 she's already upset. Let's actually fix it.", quality: "poor" },
        { id: "c", text: "It's unfulfilled. I'll ship it.", reaction: "Okay — can you also reassure her? Tone matters with this one.", quality: "ok" },
      ],
    },
    {
      client: ["Last thing before my call — how should we reply to Karen so she stays a customer?"],
      prompt: "Pick the reply approach for Karen.",
      options: [
        { id: "a", text: "Apologize sincerely, take ownership, confirm it ships today with free express, and add a small discount on her next order.", reaction: "That's exactly the brand I want. Send it. You've completely saved my morning. ⭐⭐⭐⭐⭐", quality: "great" },
        { id: "b", text: "Tell her it was a system glitch and it's not our fault.", reaction: "Mmm, let's not blame the system. Owning it lands better.", quality: "ok" },
        { id: "c", text: "Offer a full refund and cancel the order.", reaction: "That loses the sale though — she still wants the dress. Let's keep her happy AND keep the order.", quality: "poor" },
      ],
    },
  ],
}

/* ════════════════════════════════════════════════════════════════
   MISSION 2 — Executive inbox triage
════════════════════════════════════════════════════════════════ */

const inboxZero: Mission = {
  id: "inbox-zero",
  niche: "Executive Support",
  title: "Inbox Zero by Noon",
  client: {
    name: "Marcus Webb",
    business: "Northwind Ventures",
    role: "Managing Partner",
    avatar: "MW",
    personality: "Direct & time-poor",
    mood: "demanding",
    traits: ["Blunt", "High standards", "Hates fluff", "Rewards speed"],
  },
  difficulty: "Advanced",
  durationMin: 6,
  xpReward: 380,
  brief:
    "Marcus is between back-to-back meetings and his inbox is on fire. A key investor wants a meeting confirmed, and his task board is a graveyard. Protect his time: confirm the meeting, clear the board, keep it crisp.",
  situation:
    "Marcus Webb is a blunt, time-poor managing partner. An investor (Dana Cole) emailed asking to confirm a Thursday 2pm call. Marcus's calendar is free Thursday afternoon. He wants concise, no-fluff handling and hates being asked obvious questions.",
  deliverables: [
    "Confirm the investor meeting by email",
    "Triage 2 tasks to Done on the board",
    "Keep Marcus's time protected",
  ],
  deadline: "Today, 12:00 PM",
  objectives: [
    { id: "chat", label: "Align with Marcus on priorities", via: "chat" },
    { id: "email", label: "Confirm Dana Cole's meeting request", via: { tool: "gmail", action: "reply" } },
    { id: "board", label: "Move 2 tasks to Done", via: { tool: "trello", action: "board" } },
  ],
  tools: ["gmail", "trello", "sheet"],
  data: {
    inbox: [
      {
        id: "m1",
        from: "Dana Cole",
        fromEmail: "dana@coastalcap.vc",
        subject: "Confirming Thursday call?",
        preview: "Marcus — can we lock in Thursday 2pm for the follow-up?",
        body: "Hi Marcus,\n\nFollowing up from last week — can we lock in Thursday at 2:00 PM for the partnership follow-up call? I'll send a deck beforehand. Let me know and I'll calendar it.\n\nBest,\nDana Cole · Coastal Capital",
        time: "9:14 AM",
        unread: true,
        flagged: true,
      },
      {
        id: "m2",
        from: "Calendar",
        fromEmail: "calendar@northwind.co",
        subject: "Thursday: afternoon is open",
        preview: "No events scheduled Thu 1pm–5pm.",
        body: "Heads up: Marcus's Thursday afternoon (1:00 PM – 5:00 PM) is currently open. Morning is fully booked with the LP sync.",
        time: "8:50 AM",
        unread: true,
      },
      {
        id: "m3",
        from: "Travel — Skylark",
        fromEmail: "trips@skylark.com",
        subject: "Your Singapore itinerary (next week)",
        preview: "E-tickets attached. Check-in opens 48h prior.",
        body: "Your Singapore trip itinerary is confirmed. Departure next Tuesday 7:40 AM. E-tickets attached; online check-in opens 48 hours before departure.",
        time: "Yesterday",
        unread: false,
      },
    ],
    board: [
      {
        id: "todo",
        title: "To do",
        cards: [
          { id: "t1", title: "Confirm Dana's Thu 2pm call", label: "Calendar", tone: "amber" },
          { id: "t2", title: "Draft LP update intro", label: "Comms", tone: "violet" },
          { id: "t3", title: "Book Q3 board dinner", label: "Events", tone: "emerald" },
        ],
      },
      { id: "doing", title: "In progress", cards: [{ id: "t4", title: "Expense report — Sep", label: "Finance", tone: "emerald" }] },
      { id: "done", title: "Done", cards: [{ id: "t5", title: "Reschedule dentist", label: "Personal", tone: "violet" }] },
    ],
    sheet: {
      filename: "priorities.xlsx",
      columns: ["Task", "Owner", "Due", "Status"],
      rows: [
        ["Confirm Dana call", "VA", "Today", "Open"],
        ["LP quarterly update", "Marcus", "Fri", "Open"],
        ["Board dinner venue", "VA", "Next wk", "Open"],
        ["Singapore check-in", "VA", "Mon", "Open"],
      ],
    },
  },
  roleplay: [
    {
      client: ["Two minutes between meetings. What's on fire in my inbox?"],
      prompt: "How do you brief Marcus?",
      options: [
        { id: "a", text: "Dana Cole wants Thursday 2pm — your afternoon's open, so I'll confirm it now. Everything else can wait. Anything you'd reprioritize?", reaction: "Good. Confirm it. That's the one that matters. Go.", quality: "great" },
        { id: "b", text: "You have a few emails. Which one do you want to start with?", reaction: "That's your job to figure out, not mine. Read them and tell me what matters.", quality: "poor" },
        { id: "c", text: "There's an investor email and some travel stuff. Want me to handle the investor one?", reaction: "Yes, obviously the investor one. Be faster next time.", quality: "ok" },
      ],
    },
    {
      client: ["How are you replying to Dana? Keep it short."],
      prompt: "Pick the reply approach.",
      options: [
        { id: "a", text: "Confirm Thursday 2pm, say you'll send a calendar invite, and note he looks forward to the deck. Two sentences, professional.", reaction: "Perfect. That's how I'd write it. Send.", quality: "great" },
        { id: "b", text: "Write a warm three-paragraph reply thanking her for her patience.", reaction: "Too long. She's busy, I'm busy. Trim it to two lines.", quality: "ok" },
        { id: "c", text: "Ask Dana what the meeting is about first.", reaction: "We KNOW what it's about. Don't make me look disorganized. Just confirm.", quality: "poor" },
      ],
    },
    {
      client: ["Last thing — my board. Make it reflect reality before my 12pm."],
      prompt: "What do you tell Marcus about the board?",
      options: [
        { id: "a", text: "I'll move 'Confirm Dana's call' and the finished items to Done so it reflects what's actually handled, and flag what still needs you.", reaction: "That's what I like. A board I can trust at a glance. Do it.", quality: "great" },
        { id: "b", text: "I'll leave it as is so we have a record.", reaction: "A stale board is useless to me. Update it.", quality: "poor" },
        { id: "c", text: "I'll move the call task to Done once it's confirmed.", reaction: "Fine — and clean up the rest while you're there.", quality: "ok" },
      ],
    },
  ],
}

/* ════════════════════════════════════════════════════════════════
   MISSION 3 — Social media launch week
════════════════════════════════════════════════════════════════ */

const launchWeek: Mission = {
  id: "launch-week",
  niche: "Social Media VA",
  title: "Product Launch Week",
  client: {
    name: "Priya Sharma",
    business: "Glow Theory skincare",
    role: "Founder & Creative Lead",
    avatar: "PS",
    personality: "Energetic & on-brand",
    mood: "upbeat",
    traits: ["Creative", "Fast-moving", "Brand-obsessed", "Loves initiative"],
  },
  difficulty: "Intermediate",
  durationMin: 6,
  xpReward: 360,
  brief:
    "Priya's serum launches Thursday and the content calendar is half-built. Get the launch posts moving on the board, lock the calendar, and keep the brand voice glowing.",
  situation:
    "Priya Sharma runs Glow Theory, a skincare brand launching a new Vitamin C serum on Thursday. She's energetic, brand-obsessed, and loves a VA who takes initiative. The content calendar is half-built and launch posts need to be scheduled and marked ready.",
  deliverables: [
    "Reply to the influencer collab email",
    "Move 2 content cards to Scheduled",
    "Mark the launch post 'Ready' in the calendar",
  ],
  deadline: "Today, 5:00 PM",
  objectives: [
    { id: "chat", label: "Sync with Priya on the launch plan", via: "chat" },
    { id: "email", label: "Reply to the collab request", via: { tool: "gmail", action: "reply" } },
    { id: "board", label: "Move 2 posts to Scheduled", via: { tool: "trello", action: "board" } },
    { id: "sheet", label: "Mark the launch post Ready", via: { tool: "sheet", action: "sheet" } },
  ],
  tools: ["gmail", "trello", "sheet"],
  data: {
    inbox: [
      {
        id: "p1",
        from: "Lia Reyes (creator)",
        fromEmail: "lia@liacreates.co",
        subject: "Collab for your serum launch? ✨",
        preview: "Obsessed with Glow Theory — would love to feature the launch...",
        body: "Hi Priya! I'm Lia — I make skincare content for ~80k followers and I'm obsessed with Glow Theory's aesthetic. I'd love to feature your Vitamin C serum launch this week. I can post a reel Thursday if you can send a PR unit. Interested?",
        time: "10:21 AM",
        unread: true,
        flagged: true,
      },
      {
        id: "p2",
        from: "Canva",
        fromEmail: "team@canva.com",
        subject: "Your launch templates are ready",
        preview: "3 designs exported to your brand kit.",
        body: "Your 3 launch post designs have been exported to the Glow Theory brand kit and are ready to schedule.",
        time: "9:05 AM",
        unread: true,
      },
    ],
    board: [
      {
        id: "todo",
        title: "Backlog",
        cards: [
          { id: "g1", title: "Teaser reel — 'something's coming'", label: "Reel", tone: "violet" },
          { id: "g2", title: "Launch carousel — serum benefits", label: "Carousel", tone: "emerald" },
          { id: "g3", title: "Founder story — why Vitamin C", label: "Story", tone: "amber" },
        ],
      },
      { id: "doing", title: "Drafted", cards: [{ id: "g4", title: "Before/after UGC repost", label: "UGC", tone: "emerald" }] },
      { id: "done", title: "Scheduled", cards: [{ id: "g5", title: "Monday motivation quote", label: "Quote", tone: "violet" }] },
    ],
    sheet: {
      filename: "content-calendar.xlsx",
      columns: ["Date", "Post", "Channel", "Status"],
      rows: [
        ["Mon", "Teaser reel", "IG Reels", "Draft"],
        ["Tue", "Founder story", "IG Story", "Draft"],
        ["Thu", "LAUNCH carousel", "IG Feed", "Needs review"],
        ["Fri", "UGC repost", "IG Feed", "Draft"],
      ],
      flagRow: 2,
      actionLabel: "Mark Ready",
    },
  },
  roleplay: [
    {
      client: [
        "Hii! Launch week, I'm so excited 🎉",
        "The calendar's a mess though. Can you help me get the launch posts moving?",
      ],
      prompt: "How do you sync with Priya?",
      options: [
        { id: "a", text: "Yes! I'll schedule the launch posts on the board, mark Thursday's carousel ready, and reply to that creator who wants to collab. Sound good?", reaction: "YES. You get it. Go go go ✨", quality: "great" },
        { id: "b", text: "Sure — which posts are the priority?", reaction: "The launch ones obviously! But okay, the carousel for Thursday is #1.", quality: "ok" },
        { id: "c", text: "I'll just post whatever's in the backlog.", reaction: "Wait no — it has to be on-brand and in order. Let's be intentional.", quality: "poor" },
      ],
    },
    {
      client: ["There's a creator, Lia, who wants to collab. What do we do?"],
      prompt: "How do you handle the collab request?",
      options: [
        { id: "a", text: "She's a strong fit and her timing is perfect for Thursday. I'll reply warmly, say yes, and arrange a PR unit so her reel goes live on launch day.", reaction: "Perfect — that reel on launch day is gold. Reply and lock it in! 💛", quality: "great" },
        { id: "b", text: "I'll tell her we'll think about it after launch.", reaction: "Noo, launch day is exactly when we want her! Let's say yes.", quality: "poor" },
        { id: "c", text: "I'll reply yes and ask for her rates.", reaction: "It's a PR-unit gift collab, not paid — but yes, reply and confirm the unit.", quality: "ok" },
      ],
    },
    {
      client: ["Before you go — is Thursday's launch post actually ready?"],
      prompt: "What do you do with the calendar?",
      options: [
        { id: "a", text: "The carousel's designs are exported and on-brand — I'll mark Thursday's launch post 'Ready' in the calendar and move the launch cards to Scheduled.", reaction: "Amazing. Now I can actually sleep tonight 😅 Thank you!! ⭐⭐⭐⭐⭐", quality: "great" },
        { id: "b", text: "I'll leave it as 'needs review' to be safe.", reaction: "But it IS reviewed now — mark it ready so it goes out on time!", quality: "ok" },
        { id: "c", text: "I'll push the launch to next week to be safe.", reaction: "No no, Thursday is the date — we're ready, let's go!", quality: "poor" },
      ],
    },
  ],
}

/* ─────────────────────────  Registry  ───────────────────────── */

export const missions: Record<string, Mission> = {
  [ecomRescue.id]: ecomRescue,
  [inboxZero.id]: inboxZero,
  [launchWeek.id]: launchWeek,
}

export const missionList: Mission[] = [ecomRescue, inboxZero, launchWeek]

export function getMission(id?: string | null): Mission {
  return (id && missions[id]) || ecomRescue
}

/** Default export used by the hero HUD preview. */
export const mission = ecomRescue
