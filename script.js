const passIN = document.getElementById('password-input');
const txtStrength = document.getElementById('strength-text');
const feedcont = document.getElementById('feedback-container');
const passtog = document.getElementById('toggle-password');
const eyeOp = document.getElementById('eye-open');
const eyeCl = document.getElementById('eye-closed');
const boxx = document.getElementById('analysis-box');
const timeCrak = document.getElementById('crack-time-text');
const entro = document.getElementById('entropy-text');
const scoreEl = document.getElementById('score-text');
const segments = [document.getElementById('segment-1'),
    document.getElementById('segment-2'),
    document.getElementById('segment-3'),
    document.getElementById('segment-4'),
    document.getElementById('segment-5')];

    const inGen = document.getElementById('generator-input');
    const btngen = document.getElementById('generate-btn');
    const suggest = document.getElementById('suggestion-container');
        
function animateShuffle(span, originalChar, index, options) {const { duration, shuffle, stagger } = options;
    const delay = index * stagger;
    const shuffle_Dur = duration / shuffle;
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890@#$&*';

    setTimeout(() => {let currentShuffle = 0;
                function doShuffle() 
                {
                    if (currentShuffle >= shuffle) 
                        {span.textContent = originalChar;
                            return;
                        }
                span.textContent = chars[Math.floor(Math.random() * chars.length)];
                currentShuffle++;
                setTimeout(doShuffle, shuffle_Dur * 1000);}
                
                doShuffle();}, delay * 1000);}

function applyShuffleText(element, options) 
{
    const text = element.dataset.originalText || element.textContent;
    element.dataset.originalText = text;
    const letts = text.split('');
    element.textContent = '';

    letts.forEach((letter, i) => 
        {const span = document.createElement('span');
        span.textContent = letter;
        span.style.display = 'inline-block'; 
        element.appendChild(span);

        if (letter.trim() !== '') 
            {animateShuffle(span, letter, i, options);}
        });
}
        
function animateCountUp(element, endValue, duration = 400) 
{
    let startTimestamp = null;
    const init_val = parseInt(element.textContent) || 0;
    if (init_val === endValue) return;
    const step = (timestamp) => 
    {
        if (!startTimestamp) startTimestamp = timestamp;
        const prog = Math.min((timestamp - startTimestamp) / duration, 1);
        const val = Math.floor(prog * (endValue - init_val) + init_val);
        element.textContent = val;
        if (prog < 1) 
            {window.requestAnimationFrame(step);}
    };
    window.requestAnimationFrame(step);
}


passIN.addEventListener('input', () => 
    {const pass_1 = passIN.value;
    const str_1 = checkStrength(pass_1);
    updateUI(str_1);});

passtog.addEventListener('click', () => 
    {const isPass = passIN.type === 'password';
        passIN.type = isPass ? 'text' : 'password';
    eyeOp.style.display = isPass ? 'none' : 'block';
    eyeCl.style.display = isPass ? 'block' : 'none';});

btngen.addEventListener('click', () => 
    {const baseW = inGen.value.trim();
    if (!baseW) 
    {
        inGen.focus();
        inGen.classList.add('animate-shake');
        setTimeout(() => inGen.classList.remove('animate-shake'), 500);
        return;
    }
    
suggest.innerHTML = '';
    for (let i = 0; i < 3; i++) 
    {
        const newPass = generateStrongPassword(baseW);
        const suggest_1 = document.createElement('div');
        suggest_1.className = 'p-3 bg-slate-100 dark:bg-slate-700 rounded-lg flex justify-between items-center transition-all hover:bg-slate-200 dark:hover:bg-slate-600';
        suggest_1.innerHTML = `
            <p class="password-text text-lg font-mono text-slate-800 dark:text-white truncate cursor-pointer flex-grow" data-password="${newPass}">${newPass}</p>
            <button class="copy-btn p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-300 dark:hover:bg-slate-500 rounded-md transition-colors flex-shrink-0" aria-label="Copy password" data-password="${newPass}">
                 <svg class="copy-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-copy"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                 <svg class="check-icon hidden" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check text-green-500"><path d="M20 6 9 17l-5-5"/></svg>
            </button>`;
        suggest.appendChild(suggest_1);
    }
    suggest.classList.remove('hidden');});


suggest.addEventListener('click', (e) => {const cp_Btn = e.target.closest('.copy-btn');
const passwordText = e.target.closest('.password-text');
    if (cp_Btn) {
        const pass_copy = cp_Btn.dataset.password;
        const text_A = document.createElement('textarea');
        text_A.value = pass_copy;
        text_A.style.position = 'fixed';
        text_A.style.left = '-9999px';
        text_A.setAttribute('readonly', '');
        document.body.appendChild(text_A);
        text_A.select();
        
    try {
            document.execCommand('copy');
            const copy_ic = cp_Btn.querySelector('.copy-icon');
            const check_ic = cp_Btn.querySelector('.check-icon');
            copy_ic.classList.add('hidden');
            check_ic.classList.remove('hidden');

            setTimeout(() => {copy_ic.classList.remove('hidden');
                check_ic.classList.add('hidden');}, 2000);
        } 
        catch (err) 
        {
            console.error('Failed to copy password: ', err);
        }
        document.body.removeChild(text_A);} 

    else if (passwordText) 
    {
        const pass_anal = passwordText.dataset.password;
        passIN.value = pass_anal;
        passIN.dispatchEvent(new Event('input', { bubbles: true }));
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});

function checkStrength(ps) 
{
    let score = 0;
    const feedb = [];
    
    if (!ps) 
    {
        return { score: 0, feedback: [], crackTime: '-', entropy: 0 };
    }
    let charPool = 0;
    if (/[a-z]/.test(ps)) 
        { charPool += 26; }
    if (/[A-Z]/.test(ps)) 
        { charPool += 26; }
    if (/[0-9]/.test(ps)) 
        { charPool += 10; }
    if (/[^A-Za-z0-9]/.test(ps)) 
        { charPool += 32; } 
    
    const entp = ps.length * Math.log2(charPool || 1);
    const guess_ps = 1e8;
    const secCrk = Math.pow(2, entp) / guess_ps;
    const crack_T = formatTime(secCrk);
    let tempScr = 0;
    if (entp < 28) tempScr = (entp / 28) * 25;
    else if (entp < 45) tempScr = 25 + ((entp - 28) / 17) * 25;
    else if (entp < 60) tempScr = 50 + ((entp - 45) / 15) * 25;
    else tempScr = 75 + Math.min(25, ((entp - 60) / 20) * 25);
    score = Math.floor(tempScr);
    
    const com_Pass = new Set(["123456", "password", "123456789", "12345", "qwerty", "12345678", "111111", "123123", "password123", "admin"]);
    const com_chars = /(.)\1{2,}/.test(ps);
    const com_seq = /abc|bcd|cde|123|234|345|qwe|wer|ert|asd|sdf|dfg|zxc|xcv|cvb/.test(ps.toLowerCase());

    if (com_Pass.has(ps.toLowerCase())) 
    {
        score = 5;
        feedb.push({ message: "Avoid using extremely common passwords", satisfied: false });
    }
    if (com_chars) 
    {
        score = Math.max(0, score - 25);
        feedb.push({ message: "Avoid repetitive characters (e.g., 'aaa')", satisfied: false });
    }
     if (com_seq) 
    {
        score = Math.max(0, score - 20);
        feedb.push({ message: "Avoid keyboard sequences (e.g., 'abc', 'qwe')", satisfied: false });
    }

    feedb.push({ message: "At least 8 characters long", satisfied: ps.length >= 8 });
    feedb.push({ message: "Contains an uppercase letter", satisfied: /[A-Z]/.test(ps) });
    feedb.push({ message: "Contains a lowercase letter", satisfied: /[a-z]/.test(ps) });
    feedb.push({ message: "Contains a number", satisfied: /[0-9]/.test(ps) });
    feedb.push({ message: "Contains a special character", satisfied: /[^A-Za-z0-9]/.test(ps) });
    score = Math.max(0, Math.min(100, score));
    return { score, feedback: feedb, crackTime: crack_T, entropy: entp.toFixed(1) };
}
function formatTime(seconds) 
{
    if (seconds < 1) return "Instantly";
    if (seconds < 60) return `${Math.ceil(seconds)} seconds`;
    const min = seconds / 60;

    if (min < 60) return `${Math.ceil(min)} minutes`;
    const hr = min / 60;

    if (hr < 24) return `${Math.ceil(hr)} hours`;
    const day = hr / 24;

    if (day < 365) return `${Math.ceil(day)} days`;
    const yr = day / 365;

    if (yr < 1000) return `${Math.ceil(yr)} years`;

    if (yr < 1e6) return `${Math.ceil(yr / 1000)} thousand years`;
    return "Millions of years";
}
function updateUI(strn) {
    const { score, feedback, crackTime, entropy } = strn;
    let barC = Array(5).fill('bg-slate-200 dark:bg-slate-700');
    let textLab = '';
    let textC = 'text-slate-500 dark:text-slate-400';
    if (passIN.value.length === 0) 
    {
        txtStrength.innerHTML = '&nbsp;';
        boxx.classList.add('hidden');
    } 
    else if (score < 30) 
    {
        barC[0] = 'bg-gradient-to-r from-red-500 to-orange-400';
        textLab = 'Very Weak';
        textC = 'text-red-500';
    } 
    else if (score < 50)
    {
        barC[0] = barC[1] = 'bg-gradient-to-r from-orange-500 to-amber-400';
        textLab = 'Weak';
        textC = 'text-orange-500';
    } 
    else if (score < 75) 
    {
        barC[0] = barC[1] = barC[2] = 'bg-gradient-to-r from-yellow-400 to-lime-500';
        textLab = 'Moderate';
        textC = 'text-yellow-500';
    } 
    else if (score < 90) 
    {
        barC.fill('bg-gradient-to-r from-lime-500 to-green-500', 0, 4);
        textLab = 'Strong';
        textC = 'text-green-500';
    } 
    else 
    {
        barC.fill('bg-gradient-to-r from-green-400 to-cyan-400');
        textLab = 'Very Strong';
        textC = 'text-cyan-400';
    }

    segments.forEach((seg, i) => seg.className = `strength-segment h-2 w-1/5 rounded-full ${barC[i]}`);
    txtStrength.textContent = textLab;
    txtStrength.className = `text-sm text-right mt-1.5 font-bold ${textC}`;
    if(passIN.value.length > 0)
    {
        boxx.classList.remove('hidden');
        boxx.classList.add('fade-in');
        timeCrak.textContent = crackTime;
        entro.textContent = `${entropy} bits`;
        animateCountUp(scoreEl, score);
    } 
    else {
        boxx.classList.add('hidden');
        boxx.classList.remove('fade-in');
        scoreEl.textContent = '-';
    }
    feedcont.innerHTML = '';
    const feed_li = document.createElement('ul');
    feed_li.className = 'space-y-2';
    const mssge_u = new Map();
    feedback.forEach(item => mssge_u.set(item.message, item.satisfied));
    mssge_u.forEach((satisfied, message) => {
        const li = document.createElement('li');
        li.className = 'flex items-center text-sm feedback-item';
        const iconSVG = satisfied 
            ? `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="text-green-500 mr-2.5 flex-shrink-0"><path d="M20 6 9 17l-5-5"/></svg>`
            : `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="text-slate-400 dark:text-slate-500 mr-2.5 flex-shrink-0"><line x1="18" x2="6" y1="6" y2="18"/><line x1="6" x2="18" y1="6" y2="18"/></svg>`;
        const textClass = satisfied ? 'text-slate-700 dark:text-slate-300' : 'text-slate-500 dark:text-slate-400';
        li.innerHTML = `${iconSVG}<span class="${textClass}">${message}</span>`;
        feed_li.appendChild(li);});
    feedcont.appendChild(feed_li);
}
/**
 * Generates a strong, memorable password based on a user-provided word.
 * @param {string} baseWrd - The word to base the password on.
 * @returns {string} A randomly generated strong password.
 */
function generateStrongPassword(baseWrd) 
{
    const hasNum = /[0-9]/.test(baseWrd);
    let cl_base = baseWrd.replace(/[^a-zA-Z0-9]/g, '');
    if (!cl_base) {cl_base = "Random";}
    
    const keywords = ["Forest", "River", "Mountain", "Glacier", "Ocean", "Desert", "Volcano", "Island","Sunrise", "Sunset", "Starlight", "Galaxy", "Comet", "Meteor", "Planet", "Cosmos",
    "Lion", "Tiger", "Eagle","Wolf", "Shark", "Dragon", "Kraken","Panther", "Scorpion", "Cobra", "Jaguar", "Dolphin", "Whale", "Octopus","Cyber", "Digital", "Matrix", "Vector", "Code", "Signal", "Robot", "Android",
    "Laser", "Plasma", "Kernel", "Protocol", "Byte", "Pixel","Secret", "Hidden", "Silent", "Quantum", "Atomic", "Eternal", "Infinite", "Arcane", "Shadow","Crimson","Golden", "Silver", "Emerald", "Crystal", 
    "Diamond","Abyss","Castle", "Anchor", "Hammer", "Sword", "Shield", "Arrow", "Compass", "Key", "Run", "Warden","Guardian", "Echo", "Mirage", "Omega","alpha","beta","gamma","magic","eyes","fire","ice","wind","storm"];
    const symb = "!@#$%*?&";
    
    const ran_num = Math.floor(10 + Math.random() * 990);
    
    const ran_sym = symb[Math.floor(Math.random() * symb.length)];
    let parts;
    if (cl_base.length >= 10) {parts = [cl_base, ran_sym];} 

    else if (cl_base.length >= 6) {const shortKey = keywords.filter(k => k.length <= 5);
        const ran_key = shortKey[Math.floor(Math.random() * shortKey.length)] || "Key"; // fallback
        parts = [cl_base, ran_key, ran_sym];} 
    else {const randomKey = keywords[Math.floor(Math.random() * keywords.length)];
        parts = [cl_base, randomKey, ran_sym];}
    
    if (!hasNum) {parts.push(ran_num);}
    for (let i = parts.length - 1; i > 0; i--) 
    {
        const j = Math.floor(Math.random() * (i + 1));
        [parts[i], parts[j]] = [parts[j], parts[i]];
    }
    
    let fin_Pass = parts.join('');
    fin_Pass = Array.from(fin_Pass).map(char => {
        if (/[a-zA-Z]/.test(char)) 
        { 
            return Math.random() > 0.5 ? char.toUpperCase() : char.toLowerCase();
        }
        return char;
    }).join('');
    
    const ran_chars = "abcdefghijklmnopqrstuvwxyz0123456789";
    while (fin_Pass.length < 14) {fin_Pass += ran_chars[Math.floor(Math.random() * ran_chars.length)];}

    if (fin_Pass.length > 18) {fin_Pass = fin_Pass.substring(0, 18);}
    return fin_Pass;
}

document.addEventListener('DOMContentLoaded', () => {
    const titleEl = document.querySelector('h1.text-glow-gradient');
    if(titleEl) {
        applyShuffleText(titleEl, 
        {
            duration: 0.4,
            shuffle: 4,   
            stagger: 0.08 
        });
    }
    const cnvs = document.getElementById('glitch-background');
    const ctx = cnvs.getContext('2d');
    let col;
    let drops;
    const font_s = 16;
    const letters = 'TESRACUB01';
    function setup() 
    {
        cnvs.width = window.innerWidth;
        cnvs.height = window.innerHeight;
        col = Math.floor(cnvs.width / font_s);
        drops = [];
        for (let i = 0; i < col; i++) {drops[i] = 1;}
    }

    function draw() 
    {
        ctx.fillStyle = 'rgba(2, 6, 23, 0.05)';
        ctx.fillRect(0, 0, cnvs.width, cnvs.height);
        
        ctx.fillStyle = 'rgba(34, 211, 238, 0.7)';
        ctx.font = `${font_s}px monospace`;
        for (let i = 0; i < col; i++) 
        {
            const txt_2 = letters[Math.floor(Math.random() * letters.length)];
            ctx.fillText(txt_2, i * font_s, drops[i] * font_s);
            if (drops[i] * font_s > cnvs.height && Math.random() > 0.975) {drops[i] = 0;}
            drops[i]++;
        }
    }
    setup();
    const draw_i = setInterval(draw, 40);
    window.addEventListener('resize', () => {
        setup();
    });
});