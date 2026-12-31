export const site = {
  name: 'Reign in Wealth Conference',
  theme: 'The Overtaking',
  dates: 'December 10–11, 2027',
  title: 'The Overtaking 2027 — Reign in Wealth Conference',
  description: 'Join Kimona Hanson December 10–11, 2027, for prophetic prayer, VIP wellness, real estate development, group homes, REITs, stocks and financial education.',
  email: 'Info@reigninwealth.com',
  instagram: 'https://instagram.com/reigninwealth',
}

export function inquire(topic: string) {
  return `mailto:${site.email}?subject=${encodeURIComponent('The Overtaking 2027 — ' + topic)}`
}

export const weekend = [
  {
    day: 'Friday', date: 'December 10',
    events: [
      { time: 'Morning', title: 'The VIP Experience', group: 'VIP only · Women', id: 'vip' },
      { time: '7–10 PM', title: 'Prophetic Night', group: 'Main conference', id: 'prophetic-night' },
    ],
  },
  {
    day: 'Saturday', date: 'December 11',
    events: [
      { time: 'Morning', title: 'LIVFIT', group: 'Movement & connection', id: 'livfit' },
      { time: '10 AM–4 PM', title: 'Real estate & investing', group: 'Main conference', id: 'sessions' },
      { time: 'Evening', title: 'Fundraising Gala', group: 'Gala', id: 'gala' },
    ],
  },
]

export const copy = {
  tagline: "In 2026, we declared Dominion. In 2027, we’re overtaking.",
  opening: "What would you build if you knew how to fund it, who to call and what the numbers needed to look like?",
  welcome: "For two days, we’re bringing the people who pray over the vision into the same room as the people who know how to build it.",
  invitation: "Come spend Friday with us in prophetic worship and prayer. On Saturday, get inside a real estate development deal. Explore the business of group homes. Learn how people invest in property through REITs and what it means to own shares in a company.",
  harvest: "In Amos 9:13, the harvest is so abundant that the person preparing the ground for the next season catches up with the person still gathering the last one.",
  vip: "I want to ask you something. When was the last time you sat down with someone who asked what you wanted for your life, listened to your answer and helped you work out what it would take?",
  vipIntro: "That’s why I keep VIP intimate. You’ll have time to ask questions, learn from the women beside you and put a plan on paper before the main conference begins.",
  prayer: "There are things you’ve been praying about in private. Bring them into the room.",
  prophecy: "This is the night we gather to worship, hear the Word and pray together. We’ll open Amos 9:13, spend time in prophetic ministry and lift up our families, our work and the decisions we’re carrying into the new year.",
  prayerInvitation: "Maybe you’re believing God for direction. Maybe you’re grateful for what He’s already done and you need wisdom for what comes next. Come with your testimony. Come with your questions. Come ready to pray.",
  livfit: "Before the first session, join LIVFIT for movement and a chance to connect with the people you’ll be learning alongside. Bring comfortable clothes and a water bottle.",
  property: "Think about the last apartment building you drove past. Somebody found the land. Somebody funded the project. Somebody built it. Somebody manages it. And somebody may own a share of it without ever stepping inside.",
  saturday: "For six hours, we’ll take you behind the scenes of the real estate business. We’ll look at the numbers, the decisions and the people involved at each stage. Then we’ll step into the stock market and look at other ways to invest.",
  mission: "When I talk about legacy, I think about the children at Save Them Young Orphanage in Ghana. Through Reign in Wealth Inc., we’re helping build a school where they can learn.",
  gala: "Join me for dinner as we celebrate what this community has already made possible and raise funds for the next phase of the school. You’ll hear why this mission is personal to me and how you can help.",
  role: "Realtor®, investor, entrepreneur and founder of Reign in Wealth Inc.",
  story: "It took me four attempts to pass my real estate licensing exam. In my first year as an agent, I earned six figures. I tell you both parts because if I had stopped at the third attempt, you would never have heard the second half.",
  founder: "I created Reign in Wealth because I wanted a place where we could pray about ownership on Friday night and sit down with the people who could walk us through the process on Saturday morning.",
  invitationFromHost: "This year, I want you to meet the people behind the buildings and the businesses. Ask them what went wrong, what it cost and what they would do differently if they started again.",
  partnership: "Does your organization help people understand money, buy property or build a business? Let’s talk about bringing your expertise to the Reign in Wealth community.",
  closing: "Join us December 10–11, 2027, for the 4th Annual Reign in Wealth Conference. Bring the vision you’ve been praying over. Let’s put a plan behind it.",
}

export type Topic = { title: string; question?: string; body: string }

export const vipTopics: Topic[] = [
  {
    title: "Identity Reframing with Kimona Hanson",
    question: "What have you been telling yourself you’re not ready for?",
    body: "We’ll look at a belief that keeps showing up in your decisions. Maybe you’ve been calling yourself “bad with money” or waiting for someone to tell you you’re qualified. We’ll use Romans 12:2 to challenge that belief and choose one action that reflects who you’re becoming.",
  },
  {
    title: "Faith, Mental Health & Emotional Wellness",
    question: "What are you carrying that nobody sees?",
    body: "We’ll talk honestly about prayer and therapy, the pressure to be strong for everyone and the guilt that can come with saying no. Practice language for setting a boundary and learn what to ask a therapist who respects your faith. You can participate without sharing private experiences.",
  },
  {
    title: "Beauty & Wellness",
    question: "What does caring for your body look like on a week when everybody needs you?",
    body: "Bring your questions about skincare, everyday wellness and making time for your own care. We’ll talk about how to build a routine you can keep when business, family and travel compete for your attention.",
  },
  {
    title: "Financial Wellness: The Million-Dollar Money Map",
    question: "If your goal is $1 million a year, what would have to change?",
    body: "We’ll separate sales from profit and personal income, identify what to track each month and work backward from a sample revenue goal to the sales and expenses behind it. The million-dollar example is for planning. Earnings aren’t guaranteed. Bring the numbers you have and think about the next 90 days. You won’t have to share your financial details with the room.",
  },
]

export const sessions: Topic[] = [
  {
    title: "From Vacant Land to a Finished Development",
    body: "You spot a vacant lot. Can you build on it? Follow a developer’s decisions from the first site visit through zoning, permits, financing and construction. Find out what happens when costs rise or the project takes longer than expected.",
  },
  {
    title: "Would You Buy This Property?",
    body: "A building brings in $6,000 a month. How much is left after financing, taxes, insurance, vacancies and repairs? We’ll work through a sample deal and identify the questions the listing doesn’t answer.",
  },
  {
    title: "Real Estate Without the Keys: Inside REITs",
    body: "A real estate investment trust can give you a stake in a business that owns or finances properties. Explore how publicly traded REITs work, where distributions come from and why share prices can fall. Compare that with owning a building yourself.",
  },
  {
    title: "Group Homes: The Property, the People and the Business",
    body: "Owning a house and operating a group home are different responsibilities. We’ll explore what residents need and the questions owners and operators must ask about local requirements, staffing, funding and daily care.",
  },
  {
    title: "Beyond the Commission: Other Ways to Earn in Real Estate",
    body: "From property management to inspections and renovation services, find out who gets hired before and after closing, how these businesses earn revenue and what it takes to enter each field.",
  },
  {
    title: "The Stock Market in Plain English",
    body: "What do you own when you buy a share? We’ll compare individual stocks and funds, explore how dividends work and discuss what can cause an investment to lose value.",
  },
  {
    title: "Financial Education: You Earned It. Where Did It Go?",
    body: "Whether you earn a paycheck, commissions or business income, learn how to track what comes in, what goes out and what’s left. We’ll talk about debt, taxes, savings and the difference between revenue and profit.",
  },
]

export const faqs: Topic[] = [
  { title: "Do I need a real estate license or a business?", body: "No. You can join us whether you’re buying your first property, earning a paycheck, running a business or exploring investing for the first time." },
  { title: "Is the whole conference for women?", body: "The Friday daytime VIP experience is designed for women. Friday evening and Saturday are open to everyone." },
  { title: "Do I have to share my financial information?", body: "No. You can use the examples provided and keep your own numbers private." },
  { title: "What should I bring?", body: "A notebook, a pen, your questions and comfortable clothes for LIVFIT." },
]

export const reviews = [
  {
    quote:
      'REIGN IN WEALTH completely shifted my mindset about money, purpose, and what’s possible for my life.',
    name: 'Danielle M.',
    role: 'Previous Attendee',
  },
  {
    quote:
      'I walked in needing direction and walked out with clarity, strategy, and confidence.',
    name: 'Tash B.',
    role: 'Previous Attendee',
  },
  {
    quote:
      'The connections I made were just as valuable as the information. Such an amazing experience!',
    name: 'Simone D.',
    role: 'Previous Attendee',
  },
]

export const gallery = [
  { src: '/2027/1.webp', alt: 'A woman with her hand raised in worship' },
  { src: '/2027/5.webp', alt: 'Guests sharing a conversation around the table' },
  { src: '/2027/exp10.webp', alt: 'Two guests worshipping with the congregation' },
  { src: '/2027/exp5.webp', alt: 'A quiet moment of prayer at Reign in Wealth' },
  { src: '/2027/exp11.webp', alt: 'A speaker at the Reign in Wealth lectern' },
  { src: '/2027/exp9.webp', alt: 'Attendees gathered for a group photograph' },
]
