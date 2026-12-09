/* Typed copies of the data this slice needs.  */
export type AreaName =
  | 'Giving feedback' | 'Handling disagreements' | 'Handing off work'
  | 'Dealing with change' | 'Staying calm' | 'Speaking up';

export const AREAS: ReadonlyArray<readonly [AreaName, string]> = [
  ['Giving feedback', 'When someone needs to hear something hard, I tell them plainly and kindly.'],
  ['Handling disagreements', 'When someone disagrees with me, I stay curious about their view and keep the conversation going.'],
  ['Handing off work', 'When I hand work to someone, I make clear what good looks like, then let them run with it.'],
  ['Dealing with change', 'When plans change, I adjust quickly and help others see what could still go well.'],
  ['Staying calm', 'When things get tense, I stay steady and pause before I respond.'],
  ['Speaking up', 'When I have a concern or an idea, I say it in the moment instead of holding it back.'],
];

/* Sample answers behind the demo results: Often, Always, Rarely, Sometimes, Never, Sometimes. */
export const SAMPLE_ANSWERS = [3, 4, 1, 2, 0, 2] as const;
export const SCALE: ReadonlyArray<readonly [string, number]> = [
  ['Never true', 30], ['Rarely true', 45], ['Sometimes true', 60], ['Often true', 75], ['Always true', 90],
];

export const AREA_LINE: Record<AreaName, string> = {
  'Giving feedback': 'You say hard things plainly and kindly.',
  'Handling disagreements': 'You stay curious when someone disagrees.',
  'Handing off work': 'You make clear what good looks like, then let go.',
  'Dealing with change': 'You adjust quickly when plans change.',
  'Staying calm': 'You stay steady when things get tense.',
  'Speaking up': 'You speak up while it still matters.',
};
export const AREA_HELPS: Record<AreaName, string> = {
  'Giving feedback': 'Improving this helps you say hard things so they land and the person can use them.',
  'Handling disagreements': 'Improving this helps you keep a disagreement useful instead of personal.',
  'Handing off work': 'Improving this helps you hand work off without hovering or dropping things.',
  'Dealing with change': 'Improving this helps you steady your team when plans shift.',
  'Staying calm': 'Improving this helps you stay steady when a conversation gets tense.',
  'Speaking up': 'Improving this helps you raise concerns and ideas while they still matter.',
};

export type TypeKey = 'lighthouse' | 'anchor' | 'trailblazer' | 'harbor' | 'navigator';
export interface PersonalityType { name: string; d: string; icon: string }
export const PTYPES: Record<TypeKey, PersonalityType> = {
  lighthouse: { name: 'The Lighthouse', d: 'You keep looking for the way through, and the people around you find their bearings by you.', icon: 'pt-lighthouse' },
  anchor: { name: 'The Anchor', d: 'You stay steady when things get choppy, so the people around you settle too.', icon: 'pt-anchor' },
  trailblazer: { name: 'The Trailblazer', d: 'You would rather try the new route than wonder where it goes, which keeps you learning.', icon: 'pt-trailblazer' },
  harbor: { name: 'The Harbor', d: 'People come to you when they need somewhere safe to land, and you help them get moving again.', icon: 'pt-harbor' },
  navigator: { name: 'The Navigator', d: 'A puzzle with no obvious answer pulls you in instead of putting you off.', icon: 'pt-navigator' },
};
export const AREA_TYPE: Record<AreaName, TypeKey> = {
  'Giving feedback': 'harbor', 'Handling disagreements': 'harbor', 'Handing off work': 'lighthouse',
  'Dealing with change': 'navigator', 'Staying calm': 'anchor', 'Speaking up': 'trailblazer',
};

/* Home check-ins. The talk with Dana is tomorrow ('checkin'), was today ('after'), or Kitt reports what moved ('moved'). */
export type HomeKind = 'checkin' | 'after' | 'moved' | 'new';
export interface Pill { id: string; label: string }
export interface CheckIn { ctx: string; q: string; pills: Pill[] }
export const CHECKINS: Record<HomeKind, CheckIn> = {
  checkin: { ctx: 'Hi Sam. Your 1:1 with Dana is tomorrow.', q: 'How are you feeling about it?', pills: [{ id: 'ready', label: 'Ready' }, { id: 'nervous', label: 'Nervous' }] },
  after: { ctx: 'Hi Sam. Your 1:1 with Dana was today.', q: 'How did it go?', pills: [{ id: 'better', label: 'Better than I expected' }, { id: 'hoped', label: 'Not what I hoped' }] },
  new: { ctx: '', q: 'What’s on your mind at work right now?', pills: [{ id: 'talk', label: 'A hard conversation' }, { id: 'feedback', label: 'Giving feedback' }, { id: 'stretched', label: 'Feeling stretched thin' }] },
  moved: { ctx: '', q: 'Your last session moved Giving feedback up by 1.', pills: [{ id: 'insights', label: 'See Insights' }, { id: 'gotit', label: 'Got it' }] },
};
export const SKIP_LINE = 'No problem. Tell me whenever you would like to come back to it.';
export const KITT_REPLY: Record<string, string> = {
  ready: 'Good. Even when you feel ready, saying your first sentence out loud once makes it easier tomorrow.',
  nervous: 'That makes sense. A first feedback talk with a former peer is a lot, and nerves usually mean you care how it lands. Practicing out loud for 15 minutes tends to help more than thinking it over.',
  talk: 'That is a hard place to be, and very common for new leaders. Practicing it out loud first usually makes the real one easier.',
  feedback: 'Feedback is where many new leaders start. Your first pathway step is a good place to begin.',
  stretched: 'That is a lot to carry. Let us start with something small.',
  better: 'I am glad. Want to write down what worked while it is fresh?',
  hoped: 'That is hard to sit with. Want to write down what happened while it is fresh?',
};
export const NEXT_UP = { kick: 'Next up · Part 3', title: 'Ask why until the problem is clear', meta: '20 min · Read' };
export const NEW_STEP = { title: 'Notice when someone on your team is running low', meta: '20 min · Read' };
export const NOTE_ASK: Record<string, string> = { checkin: 'What do you want to remember going into the talk with Dana?', after: 'What is one thing you said that you would say again?', new: 'What’s on your mind at work right now?', moved: 'What is one thing you said that you would say again?' };
export const SIDE_WHEN = 'Talk is tomorrow, 10:00 AM';

/* ---------- Rehearse (js/rehearse.js) ---------- */
export const NAMES: Record<string, string> = { 'A teammate': 'Jordan', 'A former peer': 'Dana', 'A direct report': 'Marcus', 'A manager': 'Dana', 'A peer': 'Priya', 'A client': 'Elena' };
export const roleLabel = (p: string) => { const s = p.replace(/^an? /i, ''); return s.charAt(0).toUpperCase() + s.slice(1); };
export const GENERIC_OPENER = 'Thanks for making time. What did you want to talk about?';
export const OPENERS: Record<string, string> = { 'Find the real cause': 'I know, the handoff slipped again. I did pass it along, though.', 'Give tough feedback': 'You wanted to talk? I’ve got a hard stop at three.', 'Ask for a raise': 'Thanks for making time. What’s this about?', 'Push back on a deadline': 'Quick one, I hope. We’re locked in for Friday.', 'Repair after conflict': 'I wasn’t sure you’d want to talk after Tuesday.' };
export const LINES: Record<string, string[]> = {
  Open: ['Okay, I’m listening. Tell me more.', 'That’s fair. I hadn’t seen it that way.', 'Alright. What would help from my side?'],
  Guarded: ['Hm. Did someone say something? I thought it went fine.', 'Okay, but a lot of that was out of my hands.', 'Fine. I hear you. What do you want me to do differently?'],
  Resistant: ['Honestly? This feels like it’s coming out of nowhere.', 'That’s not how I remember it. Not even close.', 'I’ll think about it. But I’m not agreeing to anything today.'],
};
export const HINTS = ['Name what you saw, not what you assume. Use one specific example.', 'They’re defending. Acknowledge it, then restate your point once.', 'Good turn. Offer one clear change and ask for their version of it.'];
export const BRIEFS: Record<string, string> = { 'Find the real cause': 'A talk with {n}, your {r}. A handoff keeps getting missed. Ask why until you find the real cause.', 'Give tough feedback': 'A feedback talk with {n}, your {r}. Say what you saw, what it caused, then ask.', 'Ask for a raise': 'Asking {n}, your {r}, for a raise. Name what you’ve delivered, say what you’re asking for, then listen.', 'Push back on a deadline': 'Telling {n}, your {r}, the deadline won’t work. Say what’s at risk, offer a plan, then ask.', 'Repair after conflict': 'Talking with {n}, your {r}, after a rough moment. Say what you regret and what you want, then ask.' };
export const LEVEL_D: Record<string, string> = { Open: 'Listens and takes feedback.', Guarded: 'Defensive at first.', Resistant: 'Pushes back.' };
export const SCENES = ['Give tough feedback', 'Ask for a raise', 'Push back on a deadline', 'Repair after conflict', 'Something else'];
export const PERSONAS = ['A former peer', 'A direct report', 'A manager', 'A peer', 'A client'];
export const WK_SAY = ['“In Tuesday’s review you spoke over Priya twice.”', '“I need you to be more careful in meetings.”', 'Write your own'];

/* A Read step opens as a short read (js/kit.js READS). */
export const READS: Record<string, string[]> = {
  'Notice when someone on your team is running low': ["Most people do not say they are running low. They get quieter in meetings, miss a small deadline, or answer in shorter sentences than usual. Each sign is easy to explain away on its own, so it helps to notice the change, not the single moment.", "Start with what is normal for each person. Someone who is always brief is not showing a sign when they send a short reply. Someone who usually jokes and has gone flat for a week might be. You are comparing a person to their own usual self.", "Look for a few things across the week: work that used to arrive early and now arrives late, less energy in conversations, more small mistakes than usual, or a person who has stopped asking for help. One of these is not a pattern. Two or three, held for a week or more, probably is.", "Noticing does not mean fixing. You are not trying to diagnose anyone or take work off their plate yet. Your job at this stage is to see it early enough that you can ask about it, which is the next step on this pathway.", "Try it this week. Pick two people on your team and write down what normal looks like for each of them. At the end of the week, note anything that was different."],
  'Ask why until the problem is clear': [
    'When something goes wrong, the first explanation is usually the nearest one. A report was late because the person was busy. A handoff was missed because someone forgot. Those answers are true, but they rarely tell you what to change.',
    'Asking why a few more times moves you from the person to the process. Why was the person busy? Why did the handoff depend on one person remembering? By the third or fourth answer you are usually looking at something you can fix, such as a missing step, an unclear owner or too much work for one week.',
    'Keep it kind. You are asking about what happened, not who is to blame. Say that before you start, and keep each question short and curious.',
    'Try it this week. Pick one problem that keeps coming back and write down the first answer to why. Then ask why of that answer three more times, and stop when you reach something you can change.',
  ],
};

/* Kitt's scripted check-in replies. Each one reflects something specific, asks one open question where it helps, then offers one thing. */
export type CardKey = 'side' | 'talk' | 'feedback' | 'stretched';
export interface FlowStep { say: string[]; ask?: { q: string; opts: { label: string; say: string }[] }; card: CardKey }
export const FLOW: Record<string, FlowStep> = {
  ready: { say: ['Good. Even when you feel ready, saying your first sentence out loud once makes it easier tomorrow.', 'Want to run it with me for 15 minutes?'], card: 'side' },
  nervous: { say: ['That makes sense. A first feedback talk with a former peer is a lot, and nerves usually mean you care how it lands.'], ask: { q: 'What worries you most?', opts: [
    { label: 'How Dana will react', say: 'That is the part you cannot control. You can prepare for it, though. Practicing with someone who pushes back a little helps.' },
    { label: 'How to start', say: 'Then the opening is the place to practice. Say it out loud once and it gets easier.' }] }, card: 'side' },
  talk: { say: ['A hard conversation is a good place to start, and a very common one for new leaders.'], ask: { q: 'Is it one coming up, or one you keep putting off?', opts: [
    { label: 'Coming up', say: 'Then there is a date to work toward. Practicing it out loud first usually makes the real one easier.' },
    { label: 'Putting it off', say: 'That is common too. A short practice makes the first sentence easier to say.' }] }, card: 'talk' },
  feedback: { say: ['Feedback is where many new leaders start.'], ask: { q: 'Are you giving it, or working on how you take it?', opts: [
    { label: 'Giving it', say: 'Then your first pathway step is a good place to begin.' },
    { label: 'Taking it', say: 'The first pathway step covers how a talk like that goes, so it is a good place to begin.' }] }, card: 'feedback' },
  stretched: { say: ['That is a lot to carry.'], ask: { q: 'Is it the amount of work, or the number of people who need you?', opts: [
    { label: 'The amount of work', say: 'Then let us start with something small.' },
    { label: 'The people', say: 'Then let us start with something small, and keep it just about you for a few minutes.' }] }, card: 'stretched' },
};
export const GUESS: [RegExp, string][] = [
  [/nervous|anxious|worr|scared|afraid|dread/i, 'nervous'],
  [/stretch|overwhelm|tired|busy|too much|swamp|exhaust/i, 'stretched'],
  [/feedback/i, 'feedback'],
  [/conversation|talk|dana|confront|difficult|hard/i, 'talk'],
  [/ready|fine|good|confident/i, 'ready'],
];
export const NOT_SURE = 'I am not sure I caught that. Which of these is closest?';
export const WRAP = 'Okay. It will be on Home whenever you want it.';
