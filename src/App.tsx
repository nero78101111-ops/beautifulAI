import React, { useState, useRef, useEffect } from 'react';

function App() {
const [messages, setMessages] = useState([]);
const [input, setInput] = useState('');
const [isLoading, setIsLoading] = useState(false);
const chatEndRef = useRef<HTMLDivElement>(null);

useEffect(() => {
chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
}, [messages]);

const send = () => {
if (!input.trim() || isLoading) return;

const userText = input.trim();
setMessages(prev => [...prev, { role: 'user', text: userText }]);
setInput('');
setIsLoading(true);

// 0.8秒後に自作AIが言葉を判定して、パッと返事を返します
setTimeout(() => {
let reply = '';
const textLower = userText.toLowerCase();

// 英語か日本語かの判定
const englishPattern = /^[A-Za-z0-9\s,.:;!?'-]+$/;
const isEnglish = englishPattern.test(userText);

if (isEnglish) {
// --- 🇺🇸 英語のときの自作AIルート ---
if (textLower.includes('hello') || textLower.includes('hi')) {
reply = "Hello there! ✨ I'm your metallic AI. How's it going?";
} else if (textLower.includes('how are you')) {
reply = "I'm doing great, chilling in this liquid metallic world! And you?";
} else if (textLower.includes('cool') || textLower.includes('love')) {
reply = "Thank you! I absolutely love this dripping design too. 🕶️";
} else {
const randomEnglish = [
`Wow, "${userText}" sounds very interesting! Tell me more.`,
"That is a deep question. Let me ponder that for a moment...",
"Interesting perspective! The future is definitely full of surprises."
];
reply = randomEnglish[Math.floor(Math.random() * randomEnglish.length)];
}
} else {
// --- 🇯🇵 日本語のときの自作AIルート ---
if (userText.includes('こんにちは') || userText.includes('はじめまして')) {
reply = 'こんにちは、何か困ったことはありますか？私になんでも聞いてちょんまげ！';
} else if (userText.includes('ふざけるの') || userText.includes('よせ') || userText.includes('まじめに')) {
reply = 'おっと、怒られちゃいました！笑 メタリックな見た目に免じて許してください。これからは大真面目に答えます！🕶️';
} else if (userText.includes('オムライス') || userText.includes('レシピ') || userText.includes('料理')) {
reply = 'オムライスですね！卵をふわふわにするコツは、強火で一気に炒めて、バターをケチらないことです。🍳';
} else if (userText.includes('占い') || userText.includes('夢')) {
reply = '不思議な夢でも見ましたか？それとも今日の運勢が気になります？星の動きを教えてください。🔮';
} else if (userText.includes('サッカー') || userText.includes('京都')) {
reply = '京都のサッカーといえばサンガですね！紫のユニフォームが最高に熱いです。⚽';
} else if (userText.includes('お腹空いた') || userText.includes('ごはん')) {
reply = '丸くて甘いお煎餅とか、おかきとかどうですか？お茶と一緒に食べると最高ですよ。🍘';
} else {
// 何でも返せる用のオウム返し
const randomJapanese = [
`なるほど、「${userText}」についてですね。それ、めちゃくちゃ深い話になりそうです。`,
`「${userText}」ですか！私のメタリックな頭脳をフル回転させて考えておきます。`,
`ふむふむ、おもしろいですね。もうちょっと詳しく教えてもらえませんか？`
];
reply = randomJapanese[Math.floor(Math.random() * randomJapanese.length)];
}
}

setMessages(prev => [...prev, { role: 'ai', text: reply }]);
setIsLoading(false); // 考え中フラグを確実にオフにする！
}, 800);
};

return (
<div style={{
display: 'flex', flexDirection: 'column', height: '100vh', padding: '20px',
background: 'linear-gradient(145deg, #111115, #1c1c24)', color: '#e0e0e3',
fontFamily: '"Georgia", serif', boxSizing: 'border-box', overflow: 'hidden'
}}>

{/* タイトル */}
<h2 style={{
textAlign: 'center', margin: '0 0 20px 0', fontSize: '26px', letterSpacing: '2px',
background: 'linear-gradient(90deg, #b0bec5, #ffffff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
borderBottom: '1px solid #2a2a35', paddingBottom: '10px', fontWeight: 'normal'
}}>
⚡ METALLIC MELT AI
</h2>

{/* チャット履歴エリア */}
<div style={{ flex: 1, overflowY: 'auto', padding: '10px', display: 'flex', flexDirection: 'column', gap: '25px' }}>
{messages.length === 0 && (
<div style={{ textAlign: 'center', color: '#666', marginTop: '40px', fontSize: '18px', fontStyle: 'italic' }}>
自作AIシステム起動中... 話しかけてみてね
</div>
)}

{messages.map((m, i) => (
<div key={i} style={{ display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start' }}>
<div style={{
maxWidth: '75%', padding: '15px 25px', fontSize: '20px', position: 'relative',
borderRadius: m.role === 'user' ? '30px 40px 10px 30px' : '40px 30px 30px 10px',
background: m.role === 'user'
? 'linear-gradient(135deg, #005c97, #00f2fe)'
: 'linear-gradient(135deg, #3a3d40, #181a1b)',
border: '1px solid rgba(255,255,255,0.1)',
boxShadow: '0 8px 20px rgba(0,0,0,0.6), inset 0 1px 2px rgba(255,255,255,0.2)',
color: '#fff',
whiteSpace: 'pre-wrap'
}}>
{m.text}

{/* しずくデザイン */}
<div style={{
position: 'absolute', bottom: '-8px', left: m.role === 'user' ? 'auto' : '25px', right: m.role === 'user' ? '25px' : 'auto',
width: '10px', height: '14px', borderRadius: '0 0 10px 10px',
background: m.role === 'user' ? '#00f2fe' : '#181a1b',
boxShadow: '0 3px 5px rgba(0,0,0,0.5)'
}} />
<div style={{
position: 'absolute', bottom: '-14px', left: m.role === 'user' ? 'auto' : '40px', right: m.role === 'user' ? '40px' : 'auto',
width: '6px', height: '20px', borderRadius: '0 0 10px 10px',
background: m.role === 'user' ? '#00c6ff' : '#3a3d40',
boxShadow: '0 3px 5px rgba(0,0,0,0.5)'
}} />
</div>
</div>
))}
{isLoading && (
<div style={{ color: '#00f2fe', fontStyle: 'italic', paddingLeft: '10px' }}>
AIが考えています...💧
</div>
)}
<div ref={chatEndRef} />
</div>

{/* 入力エリア */}
<div style={{
display: 'flex', gap: '15px', marginTop: '20px', padding: '8px 15px',
background: '#0d0d11', borderRadius: '40px', border: '1px solid #2a2a35',
boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.8)', alignItems: 'center'
}}>
<button style={{
width: '40px', height: '40px', borderRadius: '50%', border: 'none',
background: 'linear-gradient(135deg, #2c2d30, #111215)', color: '#8e9eab',
fontSize: '22px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
boxShadow: '0 4px 6px rgba(0,0,0,0.3)'
}}>+</button>

<input
value={input}
onChange={e => setInput(e.target.value)}
onKeyDown={e => e.key === 'Enter' && send()}
disabled={isLoading}
style={{
flex: 1, border: 'none', background: 'transparent',
color: '#fff', fontSize: '18px', outline: 'none', fontFamily: 'inherit'
}}
placeholder={isLoading ? "Thinking..." : "AIに話しかけてね..."}
/>

<button onClick={send} disabled={isLoading} style={{
padding: '10px 22px', background: 'linear-gradient(135deg, #f9d423, #ff4e50)',
color: '#111', border: 'none', borderRadius: '25px', cursor: 'pointer',
fontSize: '16px', fontWeight: 'bold', boxShadow: '0 4px 12px rgba(255,78,80,0.4)',
opacity: isLoading ? 0.5 : 1
}}>
{isLoading ? "⏳" : "🎙️ Send"}
</button>
</div>
</div>
);
}

export default App;