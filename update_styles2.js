const fs = require('fs');
const path = require('path');

const dir = 'c:/Users/P.Ariya prakash/OneDrive/Desktop/smart-team-splitter/frontend';
const files = ['index.html', 'employees.html', 'project.html', 'team.html', 'simulation.html'];

const commonStyle = `  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

    :root {
      --bg-color: #05050a;
      --surface-1: #0e0e1a;
      --surface-2: #13131f;
      --border-color: rgba(255,255,255,0.06);
      --primary-grad: linear-gradient(135deg, #6c63ff, #3b82f6);
      --glow-color: rgba(108, 99, 255, 0.35);
      --text-primary: #f0f0ff;
      --text-secondary: #8888aa;
    }

    ::selection { background: rgba(108,99,255,0.4); }

    * { box-sizing: border-box; }

    body {
      margin: 0;
      font-family: 'Inter', sans-serif;
      background: var(--bg-color);
      color: var(--text-primary);
      display: flex;
      min-height: 100vh;
    }

    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: var(--bg-color); }
    ::-webkit-scrollbar-thumb { background: #6c63ff; border-radius: 10px; }
    ::-webkit-scrollbar-thumb:hover { background: #3b82f6; }

    h1, h2, h3, h4, .large-stat { margin-top: 0; letter-spacing: -0.5px; }

    a { text-decoration: none; }

    /* Sidebar */
    .sidebar {
      width: 260px;
      background: #070710;
      border-right: 1px solid var(--border-color);
      height: 100vh;
      padding: 30px 20px;
      position: sticky;
      top: 0;
      z-index: 10;
      position: relative;
    }
    
    .sidebar::before {
      content: ''; position: absolute; top: 0; left: 0; right: 0; bottom: 0;
      background: linear-gradient(180deg, rgba(108,99,255,0.05) 0%, transparent 100%);
      pointer-events: none;
    }

    @keyframes pulseGlow {
      0% { text-shadow: 0 0 10px rgba(108,99,255,0.2); }
      50% { text-shadow: 0 0 20px rgba(108,99,255,0.6); }
      100% { text-shadow: 0 0 10px rgba(108,99,255,0.2); }
    }

    .sidebar h2 {
      font-size: 28px;
      font-weight: 700;
      background: var(--primary-grad);
      -webkit-background-clip: text;
      color: transparent;
      margin-bottom: 40px;
      animation: pulseGlow 3s infinite;
      display: inline-block;
      padding-left: 10px;
    }

    .sidebar a {
      display: flex;
      align-items: center;
      color: var(--text-secondary);
      font-weight: 500;
      padding: 12px 18px;
      margin-bottom: 8px;
      border-radius: 20px;
      border-left: 3px solid transparent;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      position: relative;
    }

    .sidebar a::before {
      content: ''; display: inline-block; width: 6px; height: 6px; border-radius: 50%;
      background: #444466; margin-right: 12px; transition: all 0.3s;
    }

    .sidebar a:hover, .sidebar a.active {
      background: rgba(108,99,255,0.15);
      color: var(--text-primary);
      border-left: 3px solid #6c63ff;
    }

    .sidebar a:hover::before, .sidebar a.active::before { background: #6c63ff; box-shadow: 0 0 8px #6c63ff; }
    .sidebar a.active { box-shadow: inset 20px 0 30px -20px rgba(108,99,255,0.3); }

    @keyframes pageLoad { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }

    .main { flex: 1; padding: 40px; max-width: 1200px; margin: 0 auto; }

    /* Stagger fade in */
    .main > div, .main > h1, .main > button, .main > .cards > .card {
      opacity: 0; animation: pageLoad 0.5s ease-out forwards;
    }
    .main > *:nth-child(1) { animation-delay: 0.1s; }
    .main > *:nth-child(2) { animation-delay: 0.2s; }
    .main > *:nth-child(3) { animation-delay: 0.3s; }
    .main > *:nth-child(4) { animation-delay: 0.4s; }
    .main > *:nth-child(5) { animation-delay: 0.5s; }
    
    .card, .recent, .form-box, .result, .table-box, .header, .box, .controls-box, .health-box, .role-section .cards {
      background: var(--surface-1);
      border: 1px solid var(--border-color);
      border-radius: 16px;
      padding: 24px;
      position: relative;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      overflow: hidden;
    }

    .card::before, .recent::before, .form-box::before, .table-box::before, .header::before, .box::before, .controls-box::before {
      content: ''; position: absolute; top: 0; left: 0; right: 0; height: 100%;
      background: linear-gradient(180deg, rgba(255,255,255,0.03) 0%, transparent 100%);
      pointer-events: none;
    }

    .card:hover, .recent:hover, .form-box:hover, .table-box:hover, .box:hover, .header:hover, .controls-box:hover {
      transform: translateY(-4px);
      border: 1px solid rgba(108,99,255,0.4);
      box-shadow: 0 8px 32px rgba(108,99,255,0.2);
    }

    button {
      background: var(--primary-grad);
      border: none;
      border-radius: 10px;
      padding: 12px 28px;
      color: #ffffff;
      font-family: inherit;
      font-weight: 600;
      letter-spacing: 0.3px;
      box-shadow: 0 4px 20px rgba(108,99,255,0.4);
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    button:hover {
      transform: translateY(-2px) scale(1.02);
      box-shadow: 0 8px 30px rgba(108,99,255,0.6);
    }

    button:active { transform: scale(0.97); }

    @keyframes shimmerSweep { 0% { transform: translateX(-100%); } 100% { transform: translateX(200%); } }

    button::after {
      content: ''; position: absolute; top: 0; left: 0; bottom: 0; width: 50%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
      transform: translateX(-100%);
    }

    button:hover::after { animation: shimmerSweep 1s ease-in-out forwards; }
`;

const specificStyles = {
  'index.html': `
    h1 { font-size: 32px; font-weight: 700; position: relative; display: inline-block; margin-bottom: 30px; }
    h1::after { content: ''; position: absolute; bottom: -4px; left: 0; width: 40%; height: 3px; background: var(--primary-grad); border-radius: 2px; }

    .guide {
      display: flex; align-items: center; gap: 20px;
      background: rgba(108,99,255,0.08); border: 1px solid rgba(108,99,255,0.2);
      border-radius: 16px; padding: 24px; backdrop-filter: blur(10px); margin-bottom: 35px;
    }
    .guide img { border-radius: 50%; box-shadow: 0 0 15px rgba(108,99,255,0.4); border: 2px solid rgba(108,99,255,0.6); }
    .guide b { font-size: 18px; color: var(--text-primary); }
    .guide p { color: var(--text-secondary); margin: 5px 0 0; }

    .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 24px; }
    .card { padding: 24px; display: flex; flex-direction: column; justify-content: center; box-shadow: inset 0 20px 40px -20px rgba(108,99,255,0.05); }
    .cards .card:nth-child(1) { animation-delay: 0.25s; }
    .cards .card:nth-child(2) { animation-delay: 0.35s; }
    .cards .card:nth-child(3) { animation-delay: 0.45s; }
    .cards .card:nth-child(4) { animation-delay: 0.55s; }
    .card p { color: var(--text-secondary); font-size: 14px; text-transform: uppercase; letter-spacing: 1px; font-weight: 600; margin: 0 0 10px 0; }
    .card h2 { font-size: 48px; margin: 0; -webkit-background-clip: text; color: transparent; background-image: var(--primary-grad); display: inline-block; }

    #total { background-image: linear-gradient(135deg, #a855f7, #6366f1); }
    #available { background-image: linear-gradient(135deg, #22c55e, #16a34a); }
    #busy { background-image: linear-gradient(135deg, #ef4444, #dc2626); }
    #top { background-image: linear-gradient(135deg, #f59e0b, #d97706); }
    #top::before { content: '👑 '; font-size: 24px; vertical-align: middle; margin-right: 5px; -webkit-text-fill-color: initial; }

    .recent { margin-top: 35px; border-left: 4px solid #6c63ff; background: rgba(19, 19, 31, 0.8); padding: 24px; border-radius: 16px; border: 1px solid var(--border-color); }
    .recent h3 { font-size: 18px; margin-bottom: 12px; }
    .recent p { color: var(--text-secondary); line-height: 1.6; font-weight: 500; color: #fff; } /* Using lighter color to highlight keywords implicitly */
  </style>`,

  'employees.html': `
    h1 { font-size: 32px; font-weight: 700; position: relative; display: inline-block; margin-bottom: 30px; }
    h1::after { content: ''; position: absolute; bottom: -4px; left: 0; width: 40%; height: 3px; background: var(--primary-grad); border-radius: 2px; }

    button { display: inline-flex; align-items: center; gap: 8px; margin-bottom: 25px; }
    button::before { content: '↻'; font-size: 18px; }

    .table-box { padding: 0; border: none; background: transparent; box-shadow: none; border-radius: 12px; overflow: hidden; }
    table { width: 100%; border-collapse: collapse; background: var(--surface-1); }
    th, td { padding: 16px 24px; text-align: left; }
    th { background: #0a0a16; color: #6c63ff; font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; font-weight: 600; border-bottom: 1px solid rgba(255,255,255,0.08); }
    
    tr { border-bottom: 1px solid rgba(255,255,255,0.04); background: var(--surface-1); transition: all 0.3s ease; position: relative; }
    tr:hover { background: rgba(108,99,255,0.06); }
    tr::after { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: #6c63ff; transform: scaleY(0); transition: transform 0.3s ease; }
    tr:hover::after { transform: scaleY(1); }
    tr td:first-child { font-weight: 600; color: #ffffff; }

    .available { background: rgba(34,197,94,0.12); color: #22c55e; border: 1px solid rgba(34,197,94,0.25); border-radius: 20px; padding: 4px 12px; display: inline-flex; align-items: center; font-size: 13px; font-weight: 600; }
    @keyframes pulseDotGreen { 0% { box-shadow: 0 0 0 0 rgba(34,197,94,0.4); } 70% { box-shadow: 0 0 0 4px rgba(34,197,94,0); } 100% { box-shadow: 0 0 0 0 rgba(34,197,94,0); } }
    .available::before { content: ''; display: inline-block; width: 6px; height: 6px; background: #22c55e; border-radius: 50%; margin-right: 8px; animation: pulseDotGreen 2s infinite; }

    .busy { background: rgba(239,68,68,0.12); color: #ef4444; border: 1px solid rgba(239,68,68,0.25); border-radius: 20px; padding: 4px 12px; display: inline-flex; align-items: center; font-size: 13px; font-weight: 600; }
    @keyframes pulseDotRed { 0% { box-shadow: 0 0 0 0 rgba(239,68,68,0.4); } 70% { box-shadow: 0 0 0 4px rgba(239,68,68,0); } 100% { box-shadow: 0 0 0 0 rgba(239,68,68,0); } }
    .busy::before { content: ''; display: inline-block; width: 6px; height: 6px; background: #ef4444; border-radius: 50%; margin-right: 8px; animation: pulseDotRed 2s infinite; }
  </style>`,

  'project.html': `
    h1 { font-size: 32px; font-weight: 700; background: var(--primary-grad); -webkit-background-clip: text; color: transparent; text-align: center; margin-bottom: 30px; }

    .form-box { max-width: 560px; margin: 0 auto; padding: 40px; }

    input, select {
      width: 100%; background: var(--surface-2); border: 1px solid rgba(255,255,255,0.08); border-radius: 10px;
      padding: 14px 18px; color: #f0f0ff; font-size: 15px; font-family: 'Inter', sans-serif; margin-bottom: 20px; transition: all 0.3s ease;
    }
    input:focus, select:focus { outline: none; border-color: #6c63ff; box-shadow: 0 0 0 3px rgba(108,99,255,0.15); }
    input::placeholder { color: #444466; }

    select {
      appearance: none;
      background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%238888aa' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
      background-repeat: no-repeat; background-position: right 1rem center; background-size: 1em;
    }
    option { background: var(--surface-1); color: var(--text-primary); padding: 10px; }
    option[value="Low"] { color: #22c55e; }
    option[value="Medium"] { color: #f59e0b; }
    option[value="High"] { color: #ef4444; }

    @keyframes pulseIdle { 0% { box-shadow: 0 0 0 0 rgba(108,99,255,0.4); } 70% { box-shadow: 0 0 0 10px rgba(108,99,255,0); } 100% { box-shadow: 0 0 0 0 rgba(108,99,255,0); } }
    .form-box button { width: 100%; padding: 16px; font-size: 16px; margin-top: 10px; animation: pulseIdle 3s infinite; }
    .form-box button:hover { animation: none; }

    .result { max-width: 560px; margin: 30px auto; }
    .employee { padding: 16px 20px; border-bottom: 1px solid rgba(255,255,255,0.06); background: var(--surface-2); border-radius: 10px; margin-bottom: 10px; transition: transform 0.2s; }
    .employee:hover { transform: translateX(5px); }
    .employee b { color: #fff; font-weight: 600; font-size: 16px; }
    .lead-badge { color: #f59e0b; font-size: 12px; margin-left: 8px; border: 1px solid rgba(245,158,11,0.3); padding: 2px 8px; border-radius: 12px; background: rgba(245,158,11,0.1); }
    .warning { color: #ef4444; margin-top: 15px; font-weight: 500; }
    .suggestion { color: #a78bfa; margin-top: 10px; background: rgba(108,99,255,0.1); padding: 12px; border-radius: 8px; }
    .health-box { background: var(--surface-2); border: 1px solid var(--border-color); padding: 20px; border-radius: 12px; margin-top: 20px; }
  </style>`,

  'team.html': `
    .header h2 { font-size: 32px; background: var(--primary-grad); -webkit-background-clip: text; color: transparent; display: inline-block; margin: 0 10px 10px 0; font-weight: 700; }
    .header h2::after { content: '✓'; font-size: 16px; background: #3b82f6; color: #fff; border-radius: 50%; display: inline-flex; width: 24px; height: 24px; align-items: center; justify-content: center; vertical-align: middle; margin-left: 10px; -webkit-text-fill-color: initial; }
    #meta { display: inline-block; background: var(--surface-2); padding: 6px 14px; border-radius: 20px; font-size: 13px; font-weight: 500; border: 1px solid var(--border-color); color: var(--text-secondary); margin-bottom: 20px; }
    .actions button:first-child { background: transparent; border: 2px solid #6c63ff; color: #6c63ff; box-shadow: none; }
    .actions button:first-child:hover { background: rgba(108,99,255,0.1); box-shadow: inset 0 0 10px rgba(108,99,255,0.2); }

    #coverage h3 { border-left: 4px solid #6c63ff; padding-left: 12px; margin-top: 10px; margin-bottom: 20px; background: linear-gradient(90deg, rgba(108,99,255,0.15) 0%, transparent 100%); display: inline-block; padding: 6px 20px 6px 12px; border-radius: 0 8px 8px 0; }
    .bar { background: rgba(255,255,255,0.06); height: 10px; border-radius: 8px; margin: 8px 0 20px; overflow: hidden; }
    @keyframes fillGrow { from { width: 0%; } }
    .fill { height: 100%; border-radius: 8px; animation: fillGrow 1s ease-out; background: linear-gradient(90deg, #6c63ff, #3b82f6); }
    .fill.missing { background: linear-gradient(90deg, #ef4444, #f59e0b); }

    .role-section { margin-bottom: 40px; }
    .role-title { display: inline-block; background: rgba(108,99,255,0.15); color: #fff; padding: 6px 16px; border-radius: 20px; font-size: 14px; font-weight: 600; margin-bottom: 20px; border: 1px solid rgba(108,99,255,0.3); box-shadow: 0 4px 15px rgba(108,99,255,0.15); }
    .cards { display: flex; flex-wrap: wrap; gap: 20px; }
    .card { width: 260px; text-align: left; display: flex; flex-direction: column; gap: 8px; padding: 20px; color: var(--text-secondary); font-size: 14px; }
    .card b { font-size: 16px; color: #fff; }
    .card:not(.empty) { position: relative; padding-left: 75px; min-height: 80px; justify-content: center; }
    .card[class*="empty"] { padding-left: 20px; text-align: center; border: 1px dashed rgba(255,255,255,0.15); background: transparent; display: flex; align-items: center; justify-content: center; font-style: italic; }
    .card:not(.empty)::before { content: '👤'; position: absolute; left: 20px; top: 20px; width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, #a855f7, #6366f1); display: flex; align-items: center; justify-content: center; color: white; box-shadow: 0 4px 10px rgba(108,99,255,0.3); }
    .warning-banner { background: rgba(239,68,68,0.1); border: 1px solid rgba(239,68,68,0.3); padding: 15px; border-radius: 12px; color: #ef4444; font-weight: 500; margin-bottom: 20px; box-shadow: 0 4px 15px rgba(239,68,68,0.2); }
  </style>`,

  'simulation.html': `
    h1 { font-size: 32px; font-weight: 700; background: var(--primary-grad); -webkit-background-clip: text; color: transparent; margin-bottom: 30px; display: inline-block; }
    h1::before { content: '⚡ '; -webkit-text-fill-color: initial; }

    select {
      background: var(--surface-2); border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; padding: 12px 18px; color: #f0f0ff; font-family: 'Inter', sans-serif; font-size: 14px; outline: none; transition: all 0.3s;
      appearance: none; background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%238888aa' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e"); background-repeat: no-repeat; background-position: right 1rem center; background-size: 1em;
    }
    select:focus { border-color: #6c63ff; box-shadow: 0 0 0 3px rgba(108,99,255,0.15); }
    option { background: #111118; color: white; padding: 10px; }

    .controls-box { margin-bottom: 30px; margin-top: 15px; }
    .member-row { display: flex; justify-content: space-between; align-items: center; padding: 16px; border-bottom: 1px solid rgba(255,255,255,0.04); background: var(--surface-1); border-radius: 10px; margin-bottom: 8px; transition: all 0.3s; border: 1px solid transparent; }
    .member-row:hover { transform: translateX(4px); background: rgba(108,99,255,0.05); border-color: rgba(108,99,255,0.2); }
    .member-row span { font-weight: 600; color: #fff; }

    #result { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; background: transparent; border: none; padding: 0; box-shadow: none; }
    #result h3 { background: var(--surface-1); border: 1px solid var(--border-color); border-radius: 16px; padding: 24px; margin: 0; display: flex; flex-direction: column; justify-content: center; transition: transform 0.3s; }
    #result h3:hover { transform: translateY(-4px); border-color: rgba(108,99,255,0.4); box-shadow: 0 8px 32px rgba(108,99,255,0.2); }
    #result h3:nth-of-type(1) { font-size: 36px; background-image: var(--primary-grad); -webkit-background-clip: text; color: transparent; font-weight: 700; }
    #result h3:nth-of-type(1)::after { content: 'TEAM STRENGTH'; font-size: 12px; color: var(--text-secondary); letter-spacing: 1.5px; margin-top: 8px; -webkit-text-fill-color: initial; font-weight: 500; }

    .success { color: #22c55e; font-size: 24px; font-weight: 700; text-shadow: 0 0 12px rgba(34,197,94,0.6); grid-column: 1 / -1; background: var(--surface-1); padding: 20px; border-radius: 16px; border: 1px solid rgba(34,197,94,0.3); text-align: center; }
    .success::before { content: '✓ '; }
    .warning { color: #ef4444; font-size: 20px; font-weight: 600; grid-column: 1 / -1; padding: 20px; background: rgba(239,68,68,0.1); border-radius: 16px; border: 1px solid rgba(239,68,68,0.3); }
    .suggestion { grid-column: 1 / -1; background: rgba(108,99,255,0.1); border-left: 4px solid #6c63ff; padding: 15px 20px; border-radius: 8px; color: #a78bfa; font-weight: 500; }
  </style>`
};

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  const fullReplacement = commonStyle + specificStyles[file];
  content = content.replace(/<style>.*?<\/style>/s, fullReplacement);
  // Just in case style.css sneaks back
  content = content.replace(/<link rel="stylesheet" href="style\.css"[^>]*>\\s*/g, '');
  fs.writeFileSync(filePath, content, 'utf8');
});

console.log('Done redesigning for world-class SaaS style.');
