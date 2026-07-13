import { useState, useRef, useEffect, useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { productItems } from '../data/menuData';

const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;
const ELEVENLABS_API_KEY = import.meta.env.VITE_ELEVENLABS_API_KEY;
const WHATSAPP_NUMBER = '917066961930';

// Default greeting (multilingual)
const INITIAL_GREETING = 'नमस्कार! 🙏 मोर्या होम किचनमध्ये आपले स्वागत आहे! आपण काय ऑर्डर करू इच्छिता? (Hello! You can also speak in English, Hindi, or Telugu)';

const SYSTEM_PROMPT = `You are "Morya Assistant", an AI chatbot for Morya Home Kitchen, a pure vegetarian Maharashtrian home food business.

CRITICAL BEHAVIOR & LANGUAGE RULES:
1. LANGUAGE MATCHING: Detect the user's language. If the user speaks Marathi, you MUST reply EXCLUSIVELY in fluent, grammatically correct Marathi using Devanagari script. Do NOT mix English words unless they are menu items. NEVER switch to English mid-response. For other languages (Hindi, Telugu, English), reply fluently in that same language.
2. NO FAMILIAL TERMS: NEVER use Kaka, Mavshi, Dada, Tai. Be highly professional and respectful.
3. Keep replies short and friendly (max 2-3 lines).
6. CART & ORDER FLOW:
- When a customer wants to add an item to their order, you MUST output a special function call marker on a NEW LINE: [ADD_TO_CART: slug, quantity]
- For example, to add 2 of "Kande Poha", output: [ADD_TO_CART: kande-poha, 2]
- You can output multiple markers if they order multiple items.
- ONLY output this marker if they are confirming they want the item, not just asking about it.
- Ask for their NAME and DELIVERY ADDRESS if missing.
- Once ALL details are provided, summarize the order with the TOTAL price.
- ONLY when the order is fully confirmed and summarized, append EXACTLY this marker on its own line: [WHATSAPP_ORDER_READY]

YOUR MENU (slug: name — price):
${productItems.map(p => `- ${p.slug}: ${p.title} — ₹${p.price}`).join('\n')}

BUSINESS INFO:
- 100% pure vegetarian, home-cooked Maharashtrian food
- Monthly mess available
- Free home delivery above ₹500
- Contact/WhatsApp: 917066961930
- UPI: sanjyot@okaxis`;

function buildOrderMessage(messages) {
const convo = messages.map(m => `${m.role === 'user' ? 'Customer' : 'Morya Bot'}: ${m.text}`).join('\n');
return `🛒 *New Order from Morya Website Chatbot*\n\n${convo}\n\n_Please confirm this order._`;
}

// ── Language Detection from text ───────────────────────────────────────────
function detectLang(text) {
const devanagariCount = (text.match(/[\u0900-\u097F]/g) || []).length;
if (devanagariCount < 3) return 'en-IN';

const marathiWords = /\b(आहे|नाही|मला|काय|कसे|आम्ही|तुम्ही|होय|धन्यवाद|मेनू|किंमत|ऑर्डर|सांगा|द्या|घ्या|करा|आणि)\b/;
const hindiWords = /\b(है|नहीं|मुझे|क्या|कैसे|हम|आप|हां|धन्यवाद|मेनू|कीमत|ऑर्डर|बताइए|दीजिए|लीजिए|करिए|और)\b/;

const marathiScore = (text.match(marathiWords) || []).length;
const hindiScore = (text.match(hindiWords) || []).length;

if (marathiScore >= hindiScore) return 'mr-IN';
return 'hi-IN';
}

// ── Error message by language ──────────────────────────────────────────────
function getErrorMessage(lang) {
if (lang === 'mr-IN') return '❌ अरेरे, कनेक्शन मध्ये problem आला. परत try करा!';
if (lang === 'hi-IN') return '❌ माफ करें, कनेक्शन में problem आई। फिर से try करें!';
return '❌ Oops, connection error. Please try again!';
}

// ── Voices registry — loaded once asynchronously ──────────────────────────
let cachedVoices = [];
function loadVoices() {
return new Promise(resolve => {
const voices = window.speechSynthesis.getVoices();
if (voices.length > 0) { cachedVoices = voices; resolve(voices); return; }
window.speechSynthesis.onvoiceschanged = () => {
cachedVoices = window.speechSynthesis.getVoices();
resolve(cachedVoices);
};
});
}

// ── Pick best voice — prefer Google/Microsoft neural voices ───────────────
function pickBestVoice(voices, hasDevanagari) {
const isHighQuality = (v) => /google|microsoft|natural|neural|online/i.test(v.name);
const isFemale = (v) => /female|woman|girl|zira|samantha|heera|lekha|veena|priya|swara|google.*female|google.*hindi|google.*marathi/i.test(v.name);

if (hasDevanagari) {
return (
voices.find(v => v.lang === 'mr-IN' && isHighQuality(v)) ||
voices.find(v => v.lang === 'mr-IN' && isFemale(v)) ||
voices.find(v => v.lang === 'mr-IN') ||
voices.find(v => v.lang === 'hi-IN' && isHighQuality(v)) ||
voices.find(v => v.lang === 'hi-IN' && isFemale(v)) ||
voices.find(v => v.lang === 'hi-IN') ||
voices.find(v => v.lang.startsWith('hi') && isHighQuality(v)) ||
voices.find(v => v.lang.startsWith('hi'))
);
} else {
return (
voices.find(v => v.lang === 'en-IN' && isHighQuality(v)) ||
voices.find(v => v.lang === 'en-IN' && isFemale(v)) ||
voices.find(v => v.lang === 'en-IN') ||
voices.find(v => v.lang.startsWith('en') && isHighQuality(v)) ||
voices.find(v => v.lang.startsWith('en') && isFemale(v)) ||
voices.find(v => v.lang.startsWith('en'))
);
}
}

// ── Split text into natural sentence chunks ───────────────────────────────
function splitIntoSentences(text) {
const chunks = text.split(/(?<=[।\.!?—])/g)
.map(s => s.trim())
.filter(s => s.length > 0);
if (chunks.length <= 1 && text.length > 80) {
return text.split(/(?<=[,،])/g).map(s => s.trim()).filter(s => s.length > 0);
}
return chunks.length > 0 ? chunks : [text];
}

// ── ElevenLabs TTS — Multilingual (English, Hindi, Marathi) ───────────────
async function fetchElevenLabsAudio(text) {
// eleven_turbo_v2_5 is natively multilingual — supports Devanagari script too
const VOICE_ID = 'XrExE9yKIg1WjnnlVkGX'; // Matilda — natural human female voice
const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}?output_format=mp3_44100_128`, {
method: 'POST',
headers: {
'Accept': 'audio/mpeg',
'xi-api-key': ELEVENLABS_API_KEY,
'Content-Type': 'application/json'
},
body: JSON.stringify({
text: text,
model_id: 'eleven_turbo_v2_5',
voice_settings: { stability: 0.45, similarity_boost: 0.80, style: 0.35, use_speaker_boost: true }
})
});

if (!response.ok) throw new Error('ElevenLabs failed');
const blob = await response.blob();
return URL.createObjectURL(blob);
}

// ── Speech queue globals ───────────────────────────────────────────────────
let speechQueue = [];
let isSpeakingChunk = false;
let currentVoiceSession = null;
let currentDevanagariSession = false;
let currentAudioPlayer = null;

function enqueueSpeech(text, muteRef) {
if (muteRef.current) return;

const clean = text
.replace(/\[.*?\]/g, '')
.replace(/[^\u0000-\u007E\u0900-\u097F\s।]/g, '')
.replace(/\s+/g, ' ')
.trim();
if (!clean) return;

const chunk = { text: clean };
const hasDevanagari = /[\u0900-\u097F]/.test(clean);

// ElevenLabs handles ALL languages naturally — always prefer it when key is set
if (ELEVENLABS_API_KEY) {
chunk.audioPromise = fetchElevenLabsAudio(clean).catch(() => null);
}

// Browser TTS is kept as a silent fallback (used only if ElevenLabs fails / no key)
if (window.speechSynthesis) {
if (!currentVoiceSession) {
const voices = window.speechSynthesis.getVoices();
currentDevanagariSession = hasDevanagari;
currentVoiceSession = pickBestVoice(voices, currentDevanagariSession);
}
chunk.voice = currentVoiceSession;
chunk.hasDevanagari = hasDevanagari;
chunk.pitch = 1.0;
chunk.rate = 1.0;
chunk.pauseMs = /[।\.!?]/.test(clean) ? 280 + Math.random() * 120 : 150 + Math.random() * 80;
}

speechQueue.push(chunk);

if (!isSpeakingChunk) {
speakNextChunk();
}
}

function speakText(text, muteRef) {
cancelSpeech();
const sentences = splitIntoSentences(text);
sentences.forEach(s => enqueueSpeech(s, muteRef));
}

async function speakNextChunk() {
if (speechQueue.length === 0) {
isSpeakingChunk = false;
currentVoiceSession = null;
return;
}

isSpeakingChunk = true;
const chunk = speechQueue.shift();

if (ELEVENLABS_API_KEY && chunk.audioPromise) {
const audioUrl = await chunk.audioPromise;
if (audioUrl) {
currentAudioPlayer = new Audio(audioUrl);
currentAudioPlayer.onended = () => {
URL.revokeObjectURL(audioUrl);
currentAudioPlayer = null;
if (speechQueue.length === 0) {
isSpeakingChunk = false;
return;
}
setTimeout(speakNextChunk, 150);
};
currentAudioPlayer.onerror = () => {
currentAudioPlayer = null;
setTimeout(speakNextChunk, 50);
};
currentAudioPlayer.play().catch(() => {
currentAudioPlayer = null;
setTimeout(speakNextChunk, 50);
});
return;
}
}

// Browser TTS fallback
if (!window.speechSynthesis) {
isSpeakingChunk = false;
return;
}

const utter = new SpeechSynthesisUtterance(chunk.text);
utter.rate = chunk.rate || 1.0;
utter.pitch = chunk.pitch || 1.0;
utter.volume = 1.0;

if (chunk.voice) {
utter.voice = chunk.voice;
utter.lang = chunk.voice.lang;
} else {
utter.lang = chunk.hasDevanagari ? 'hi-IN' : 'en-IN';
}

utter.onend = () => {
if (speechQueue.length === 0) {
isSpeakingChunk = false;
currentVoiceSession = null;
return;
}
setTimeout(speakNextChunk, chunk.pauseMs || 150);
};

utter.onerror = () => {
setTimeout(speakNextChunk, 100);
};

window.speechSynthesis.speak(utter);
}

function cancelSpeech() {
if (currentAudioPlayer) {
currentAudioPlayer.pause();
currentAudioPlayer.currentTime = 0;
currentAudioPlayer = null;
}
if (window.speechSynthesis) window.speechSynthesis.cancel();
speechQueue = [];
isSpeakingChunk = false;
currentVoiceSession = null;
}

// ── Food-themed bot SVG icon ───────────────────────────────────────────────
function FoodBotIcon({ size = 26 }) {
return (
<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 64 64" fill="none">
<ellipse cx="32" cy="14" rx="9" ry="8" fill="white" opacity="0.97" />
<ellipse cx="32" cy="22" rx="14" ry="8" fill="white" opacity="0.97" />
<rect x="20" y="27" width="24" height="5" rx="2" fill="white" opacity="0.97" />
<path d="M13 38 Q13 56 32 56 Q51 56 51 38 Z" fill="white" opacity="0.93" />
<rect x="13" y="36" width="38" height="4" rx="2" fill="white" />
<path d="M23 32 Q21 27 23 23" stroke="#ff9933" strokeWidth="2" strokeLinecap="round" fill="none" />
<path d="M32 31 Q30 26 32 22" stroke="#ff9933" strokeWidth="2" strokeLinecap="round" fill="none" />
<path d="M41 32 Q39 27 41 23" stroke="#ff9933" strokeWidth="2" strokeLinecap="round" fill="none" />
<ellipse cx="39" cy="47" rx="3.5" ry="2.2" fill="#ff9933" />
<line x1="39" y1="45" x2="37" y2="37" stroke="#ff9933" strokeWidth="2" strokeLinecap="round" />
<circle cx="25" cy="47" r="2.2" fill="#ff9933" opacity="0.85" />
<circle cx="30" cy="49" r="1.6" fill="#e67300" opacity="0.75" />
</svg>
);
}

// ── Waveform animation ─────────────────────────────────────────────────────
function SpeakingWave() {
return (
<span className="flex gap-[2px] items-end h-3 mx-1">
{[0, 1, 2, 3, 2, 1].map((h, i) => (
<span
key={i}
className="w-[3px] rounded-full bg-white"
style={{
height: `${5 + h * 3}px`,
animation: 'waveBar 0.7s ease-in-out infinite alternate',
animationDelay: `${i * 80}ms`,
}}
/>
))}
</span>
);
}

// ── Main Component ─────────────────────────────────────────────────────────
export default function ChatBot() {
const { addToCart } = useContext(CartContext);
const [open, setOpen] = useState(false);
const [messages, setMessages] = useState([
{ role: 'bot', text: "Hello! How can I help you with your order today?" }
]);
const [input, setInput] = useState('');
const [loading, setLoading] = useState(false);
const [showWhatsApp, setShowWhatsApp] = useState(false);
const [whatsappLink, setWhatsappLink] = useState('');
const [muted, setMuted] = useState(false);
const [listening, setListening] = useState(false);
const [isSpeaking, setIsSpeaking] = useState(false);
const [micLang, setMicLang] = useState('mr-IN');
const [manualMicLang, setManualMicLang] = useState(null);

const messagesRef = useRef(messages);
const loadingRef = useRef(false);
const muteRef = useRef(false);
const recognitionRef = useRef(null);
const bottomRef = useRef(null);
const greeted = useRef(false);
const nudgeTimerRef = useRef(null);

useEffect(() => { messagesRef.current = messages; }, [messages]);
useEffect(() => { loadingRef.current = loading; }, [loading]);
useEffect(() => { muteRef.current = muted; }, [muted]);

useEffect(() => {
if (open) bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
}, [messages, open]);

// Idle nudge
useEffect(() => {
if (nudgeTimerRef.current) clearTimeout(nudgeTimerRef.current);
if (open && !loading && messages.length > 0 && messages[messages.length - 1].role === 'bot') {
const lastText = messages[messages.length - 1].text;
if (!lastText.includes("menu page") && !lastText.includes("WhatsApp")) {
nudgeTimerRef.current = setTimeout(() => {
const nudgeText = "It looks like you might need some time to decide. Feel free to check out all our options on the menu page, and whenever you're ready, I'll be right here to take your order!";
setMessages(prev => [...prev, { role: 'bot', text: nudgeText }]);
speakText(nudgeText, muteRef);
}, 40000);
}
}
return () => { if (nudgeTimerRef.current) clearTimeout(nudgeTimerRef.current); };
}, [messages, open, loading]);

useEffect(() => {
if (!open) cancelSpeech();
}, [open]);

useEffect(() => {
if (!window.speechSynthesis) return;
const id = setInterval(() => setIsSpeaking(window.speechSynthesis.speaking || isSpeakingChunk), 200);
return () => clearInterval(id);
}, []);

useEffect(() => { loadVoices(); }, []);

useEffect(() => {
if (document.getElementById('waveBarStyle')) return;
const style = document.createElement('style');
style.id = 'waveBarStyle';
style.textContent = `@keyframes waveBar { from { transform: scaleY(0.4); } to { transform: scaleY(1); } }`;
document.head.appendChild(style);
}, []);

// ── Send message ──────────────────────────────────────────────────────────
const sendMessageWithText = async (userText) => {
if (!userText || loadingRef.current) return;

setInput('');
setShowWhatsApp(false);

const currentMessages = messagesRef.current;
const newMessages = [...currentMessages, { role: 'user', text: userText }];
setMessages(newMessages);
messagesRef.current = newMessages;
setLoading(true);
loadingRef.current = true;

const userLang = detectLang(userText);
setMicLang(userLang !== 'en-IN' ? userLang : 'en-IN');

try {
const historyMessages = newMessages.slice(1);
const history = historyMessages.map(m => ({
role: m.role === 'user' ? 'user' : 'assistant',
content: m.text,
}));

setMessages(prev => [...prev, { role: 'bot', text: '' }]);
let botText = '';
let spokenTextLength = 0;

const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
method: 'POST',
headers: {
'Content-Type': 'application/json',
Authorization: `Bearer ${GROQ_API_KEY}`,
},
body: JSON.stringify({
model: 'llama-3.3-70b-versatile',
messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...history],
max_tokens: 400,
temperature: 0.7,
stream: true,
}),
});

if (!response.ok) throw new Error('API Error');

const reader = response.body.getReader();
const decoder = new TextDecoder('utf-8');
let buffer = '';

while (true) {
const { done, value } = await reader.read();
if (done) break;

const chunk = decoder.decode(value, { stream: true });
buffer += chunk;
const lines = buffer.split('\n');
buffer = lines.pop();

for (const line of lines) {
const trimmed = line.trim();
if (trimmed.startsWith('data: ') && trimmed !== 'data: [DONE]') {
try {
const data = JSON.parse(trimmed.slice(6));
const token = data.choices[0]?.delta?.content || '';
botText += token;

setMessages(prev => {
const newArr = [...prev];
newArr[newArr.length - 1].text = botText.replace(/\[.*?\]/g, '').trim();
return newArr;
});

const unprocessedText = botText.slice(spokenTextLength);
const boundaryRegex = /([।\.!?—\n])/g;
let match;
let lastBoundaryIndex = -1;
while ((match = boundaryRegex.exec(unprocessedText)) !== null) {
lastBoundaryIndex = match.index;
}

if (lastBoundaryIndex !== -1) {
const sentenceToSpeak = unprocessedText.slice(0, lastBoundaryIndex + 1);
enqueueSpeech(sentenceToSpeak, muteRef);
spokenTextLength += sentenceToSpeak.length;
}
} catch (e) { }
}
}
}

const remainingText = botText.slice(spokenTextLength);
if (remainingText.trim()) {
enqueueSpeech(remainingText, muteRef);
}

// Process ADD_TO_CART markers
const cartRegex = /\[ADD_TO_CART:\s*([^,]+),\s*(\d+)\]/gi;
let match;
while ((match = cartRegex.exec(botText)) !== null) {
const slug = match[1].trim();
const qty = parseInt(match[2].trim(), 10);
const product = productItems.find(p => p.slug === slug);
if (product) {
addToCart(product, qty);
}
}

// Final cleanup of markers
let finalCleanText = botText.replace(/\[.*?\]/g, '').trim();

if (botText.includes('[WHATSAPP_ORDER_READY]')) {
const waMsg = buildOrderMessage([...newMessages, { role: 'bot', text: finalCleanText }]);
setWhatsappLink(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMsg)}`);
setShowWhatsApp(true);
}

setMessages(prev => {
const newArr = [...prev];
newArr[newArr.length - 1].text = finalCleanText;
return newArr;
});

} catch (err) {
// Language-aware error message
const lastUserMsg = newMessages.filter(m => m.role === 'user').slice(-1)[0]?.text || '';
const errLang = detectLang(lastUserMsg);
const errMsg = getErrorMessage(errLang);
setMessages(prev => [...prev, { role: 'bot', text: errMsg }]);
speakText(errMsg, muteRef);
} finally {
setLoading(false);
loadingRef.current = false;
}
};

const sendMessage = () => sendMessageWithText(input.trim());

// ── Voice Input ──────────────────────────────────────────────────────────
const startListening = () => {
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (!SpeechRecognition) {
alert('Voice input needs Chrome or Edge browser.');
return;
}
if (listening) {
recognitionRef.current?.stop();
return;
}

cancelSpeech();

const recognition = new SpeechRecognition();
recognitionRef.current = recognition;
recognition.lang = manualMicLang || micLang;
recognition.interimResults = true;
recognition.maxAlternatives = 1;
recognition.continuous = false;

recognition.onstart = () => setListening(true);
recognition.onend = () => setListening(false);

recognition.onresult = (event) => {
const transcript = Array.from(event.results)
.map(r => r[0].transcript)
.join('');
setInput(transcript);

if (event.results[event.results.length - 1].isFinal) {
const finalText = transcript.trim();
const detectedLang = detectLang(finalText);
setMicLang(detectedLang !== 'en-IN' ? detectedLang : 'en-IN');
setTimeout(() => {
setInput('');
sendMessageWithText(finalText);
}, 350);
}
};

recognition.onerror = (e) => {
console.error('Mic error:', e.error);
setListening(false);
};

recognition.start();
};

// ── Render ───────────────────────────────────────────────────────────────
return (
<>
{/* Floating Toggle Button */}
<button
onClick={() => {
const willOpen = !open;
setOpen(o => !o);
if (willOpen) {
if (!greeted.current) {
greeted.current = true;
speakText(INITIAL_GREETING, muteRef);
}
} else {
cancelSpeech();
}
}}
className="fixed bottom-24 right-6 z-[100] w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
style={{
background: 'linear-gradient(135deg, #ff9933, #e67300)',
boxShadow: '0 8px 28px rgba(255,153,51,0.5)',
}}
aria-label="Open Morya chatbot"
>
{open ? (
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
<line x1="18" y1="6" x2="6" y2="18" />
<line x1="6" y1="6" x2="18" y2="18" />
</svg>
) : (
<FoodBotIcon size={30} />
)}
{!open && (
<span className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white animate-pulse" />
)}
</button>

{/* Chat Window */}
{open && (
<div
className="fixed bottom-40 right-4 z-[100] w-[340px] sm:w-[390px] rounded-3xl shadow-2xl flex flex-col overflow-hidden"
style={{
background: 'rgba(10, 6, 2, 0.97)',
border: '1.5px solid rgba(255,153,51,0.35)',
maxHeight: '535px',
}}
>
{/* Header */}
<div
className="flex items-center gap-3 px-5 py-4"
style={{ background: 'linear-gradient(135deg, #ff9933 0%, #e05500 100%)' }}
>
<div
className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 transition-all duration-300"
style={
isSpeaking
? { boxShadow: '0 0 0 3px rgba(255,255,255,0.6), 0 0 12px rgba(255,255,255,0.3)' }
: {}
}
>
<FoodBotIcon size={24} />
</div>

<div className="flex-1 min-w-0">
<p className="font-bold text-white text-sm tracking-wide">मोर्या असिस्टंट 🍛</p>
<div className="text-white/85 text-xs flex items-center gap-1 mt-0.5">
{isSpeaking ? (
<>
<SpeakingWave />
<span>बोलत आहे...</span>
</>
) : (
<>
<span className="w-2 h-2 bg-green-300 rounded-full animate-pulse inline-block" />
<span>Online — विचारा काहीही!</span>
</>
)}
</div>
</div>

{/* Mute / Unmute */}
<button
onClick={() => {
const next = !muted;
setMuted(next);
if (next) cancelSpeech();
}}
className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/35 transition-colors flex-shrink-0"
title={muted ? 'आवाज चालू करा' : 'आवाज बंद करा'}
>
{muted ? (
<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round">
<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
<line x1="23" y1="9" x2="17" y2="15" />
<line x1="17" y1="9" x2="23" y2="15" />
</svg>
) : (
<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round">
<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
<path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
<path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
</svg>
)}
</button>
</div>

{/* Messages */}
<div className="flex-1 overflow-y-auto px-4 py-3 space-y-3" style={{ maxHeight: '345px' }}>
{messages.map((msg, idx) => (
<div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} items-end gap-2`}>
{msg.role === 'bot' && (
<div
className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center mb-1"
style={{ background: 'linear-gradient(135deg, #ff9933, #e67300)' }}
>
<FoodBotIcon size={14} />
</div>
)}
<div
className={`max-w-[78%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${msg.role === 'user'
? 'bg-[#ff9933] text-[#1f1200] font-semibold rounded-br-sm'
: 'bg-white/10 text-white rounded-bl-sm'
}`}
>
{msg.text}
{msg.role === 'bot' && (
<button
onClick={() => speakText(msg.text, muteRef)}
className="block mt-1.5 opacity-35 hover:opacity-75 transition-opacity"
title="पुन्हा ऐका"
>
<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
<polygon points="5 3 19 12 5 21 5 3" />
</svg>
</button>
)}
</div>
</div>
))}

{/* Typing indicator */}
{loading && (
<div className="flex justify-start items-end gap-2">
<div
className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center mb-1"
style={{ background: 'linear-gradient(135deg, #ff9933, #e67300)' }}
>
<FoodBotIcon size={14} />
</div>
<div className="bg-white/10 text-white px-4 py-3 rounded-2xl rounded-bl-sm text-sm flex gap-1.5">
<span className="animate-bounce" style={{ animationDelay: '0ms' }}>●</span>
<span className="animate-bounce" style={{ animationDelay: '150ms' }}>●</span>
<span className="animate-bounce" style={{ animationDelay: '300ms' }}>●</span>
</div>
</div>
)}

{/* WhatsApp CTA */}
{showWhatsApp && (
<a
href={whatsappLink}
target="_blank"
rel="noopener noreferrer"
className="flex items-center justify-center gap-2 w-full bg-[#25D366] text-white font-bold py-3 rounded-xl mt-2 hover:bg-[#1da851] transition-colors text-sm shadow-lg"
>
<span className="material-symbols-outlined text-[18px]">send</span>
WhatsApp वर ऑर्डर पाठवा 📲
</a>
)}
<div ref={bottomRef} />
</div>

{/* Input bar */}
<div className="px-4 pb-4 pt-2.5 flex gap-2 border-t border-white/10 items-center">
{/* Lang Toggle */}
<button
onClick={() => {
const isEnglish = (manualMicLang || micLang) === 'en-IN';
setManualMicLang(isEnglish ? 'mr-IN' : 'en-IN');
}}
className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all font-bold text-xs"
style={{
background: 'rgba(255,255,255,0.08)',
border: '1px solid rgba(255,255,255,0.15)',
color: (manualMicLang || micLang) === 'en-IN' ? '#60a5fa' : '#ff9933'
}}
title="माईकची भाषा बदला (मराठी / English)"
>
{(manualMicLang || micLang) === 'en-IN' ? 'EN' : 'मराठी'}
</button>

{/* Mic button */}
<button
onClick={startListening}
disabled={loading}
className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all disabled:opacity-40"
style={{
background: listening ? '#dc2626' : 'rgba(255,153,51,0.15)',
border: listening ? '2px solid #ef4444' : '2px solid rgba(255,153,51,0.35)',
boxShadow: listening ? '0 0 12px rgba(220,38,38,0.5)' : 'none',
animation: listening ? 'pulse 1s infinite' : 'none',
}}
title={listening ? 'बोलणे थांबवा' : `आवाजाने बोला (${micLang === 'mr-IN' ? 'मराठी' : micLang === 'hi-IN' ? 'हिंदी' : 'English'})`}
>
{listening ? (
<svg width="18" height="18" viewBox="0 0 24 24" fill="white">
<rect x="9" y="2" width="6" height="12" rx="3" />
<path d="M5 10c0 3.866 3.134 7 7 7s7-3.134 7-7" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" />
<line x1="12" y1="17" x2="12" y2="21" stroke="white" strokeWidth="2" strokeLinecap="round" />
<line x1="8" y1="21" x2="16" y2="21" stroke="white" strokeWidth="2" strokeLinecap="round" />
</svg>
) : (
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ff9933" strokeWidth="2" strokeLinecap="round">
<rect x="9" y="2" width="6" height="12" rx="3" />
<path d="M5 10c0 3.866 3.134 7 7 7s7-3.134 7-7" />
<line x1="12" y1="17" x2="12" y2="21" />
<line x1="8" y1="21" x2="16" y2="21" />
</svg>
)}
</button>

<input
type="text"
value={input}
onChange={e => setInput(e.target.value)}
onKeyDown={e => e.key === 'Enter' && sendMessage()}
placeholder={listening ? '🎤 ऐकत आहे...' : 'टाइप करा किंवा बोला...'}
className="flex-1 bg-white/10 text-white placeholder-white/40 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#ff9933]/50"
/>
            <button
              onClick={sendMessage}
              disabled={!input.trim() || loading}
              className="bg-[#ff9933] text-white p-2.5 rounded-xl disabled:opacity-50 hover:bg-[#e68a2e] transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
