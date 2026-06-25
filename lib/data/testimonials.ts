export type Testimonial = {
  name: string
  role: string
  location: string
  quote: string
  avatar: string
  photo: string
  tone: "emerald" | "violet" | "amber"
}

export const testimonials: Testimonial[] = [
  {
    name: "Mariane dela Cruz",
    role: "E-commerce VA",
    location: "Cebu City",
    quote:
      "The Shopify missions felt exactly like my first real client. I walked into the interview already knowing the workflow — got hired in 3 weeks. My client said I was the most prepared VA she'd ever onboarded.",
    avatar: "MD",
    photo: "https://i.pravatar.cc/100?img=47",
    tone: "emerald",
  },
  {
    name: "Joshua Ramirez",
    role: "Executive Support VA",
    location: "Davao City",
    quote:
      "The angry-client roleplay broke me the first time. By the fifth run I could de-escalate in my sleep. Landed a $1,200/mo retainer with a US startup — they specifically asked if I had experience handling difficult clients.",
    avatar: "JR",
    photo: "https://i.pravatar.cc/100?img=12",
    tone: "violet",
  },
  {
    name: "Aira Bautista",
    role: "Social Media VA",
    location: "Manila",
    quote:
      "I came for the badges, I stayed for the portfolio. Every mission I finished became something I could actually show clients. Within 6 weeks I had 4 offers on Upwork. Now I'm fully booked at ₱85,000/mo.",
    avatar: "AB",
    photo: "https://i.pravatar.cc/100?img=44",
    tone: "amber",
  },
  {
    name: "Kevin Tan",
    role: "Bookkeeping VA",
    location: "Iloilo City",
    quote:
      "The timed challenges gave me real deadline pressure on purpose. Now actual client deadlines don't faze me. I finished my first 3-month contract without a single late deliverable — client renewed for 12 months.",
    avatar: "KT",
    photo: "https://i.pravatar.cc/100?img=68",
    tone: "emerald",
  },
  {
    name: "Patricia Lim",
    role: "Real Estate VA",
    location: "Quezon City",
    quote:
      "The niche assessment pointed me to real estate when I was sure I wanted social media. It was right. Six months in, I manage listings for 3 US-based realtors. I love this work more than anything I've done before.",
    avatar: "PL",
    photo: "https://i.pravatar.cc/100?img=48",
    tone: "violet",
  },
  {
    name: "Daniel Reyes",
    role: "Healthcare VA",
    location: "Baguio City",
    quote:
      "It's the closest thing to on-the-job training without the job. My streak hit 64 days and I landed a healthcare admin role the same week. The simulation prepared me for HIPAA workflows better than any YouTube course.",
    avatar: "DR",
    photo: "https://i.pravatar.cc/100?img=33",
    tone: "amber",
  },
]
