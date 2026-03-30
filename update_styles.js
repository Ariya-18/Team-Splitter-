const fs = require('fs');
const path = require('path');

const dir = 'c:/Users/P.Ariya prakash/OneDrive/Desktop/smart-team-splitter/frontend';
const files = ['index.html', 'employees.html', 'project.html', 'team.html', 'simulation.html'];

const commonStyle = `  <style>
    :root {
      --bg-color: #0a0a0f;
      --surface-color: rgba(17, 17, 24, 0.7);
      --surface-hover: rgba(26, 26, 36, 0.8);
      --text-primary: #f8fafc;
      --text-secondary: #94a3b8;
      --accent-gradient: linear-gradient(135deg, #8B5CF6, #3B82F6);
      --glow-purple: rgba(139, 92, 246, 0.3);
      --border-light: rgba(255, 255, 255, 0.05);
      --success: #22C55E;
      --success-glow: rgba(34, 197, 94, 0.2);
      --danger: #EF4444;
      --danger-glow: rgba(239, 68, 68, 0.2);
      --warning: #FACC15;
      --warning-glow: rgba(250, 204, 21, 0.2);
      --font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: var(--font-family); display: flex; background: var(--bg-color); color: var(--text-primary); min-height: 100vh; letter-spacing: 0.3px; }
    ::-webkit-scrollbar { width: 8px; height: 8px; }
    ::-webkit-scrollbar-track { background: var(--bg-color); }
    ::-webkit-scrollbar-thumb { background: #4F46E5; border-radius: 4px; }
    ::-webkit-scrollbar-thumb:hover { background: #8B5CF6; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(15px); } to { opacity: 1; transform: translateY(0); } }
    .main { flex: 1; padding: 40px; animation: fadeIn 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards; max-width: 1400px; margin: 0 auto; }
    h1, h2, h3, h4 { margin-top: 0; font-weight: 600; letter-spacing: -0.5px; }
    a { text-decoration: none; }
    .sidebar { width: 260px; background: rgba(10, 10, 15, 0.95); height: 100vh; padding: 30px 20px; border-right: 1px solid var(--border-light); position: sticky; top: 0; z-index: 10; }
    .sidebar h2 { background: var(--accent-gradient); -webkit-background-clip: text; color: transparent; margin-bottom: 40px; text-shadow: 0 0 20px var(--glow-purple); font-size: 26px; padding-left: 10px; }
    .sidebar a { display: block; color: var(--text-secondary); margin: 10px 0; padding: 12px 18px; border-radius: 8px; transition: all 0.3s ease; position: relative; border-left: 3px solid transparent; font-weight: 500; }
    .sidebar a:hover { background: rgba(139, 92, 246, 0.08); color: var(--text-primary); border-left: 3px solid #8B5CF6; transform: translateX(6px); box-shadow: inset 20px 0 20px -20px var(--glow-purple); }
    button { background: var(--accent-gradient); color: white; border: none; border-radius: 8px; padding: 12px 24px; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275); box-shadow: 0 4px 15px var(--glow-purple); position: relative; overflow: hidden; }
    button:hover { transform: scale(1.03) translateY(-2px); box-shadow: 0 8px 25px rgba(139, 92, 246, 0.5); }
    @keyframes buttonShimmer { 0% { transform: translateX(-150%) skewX(-20deg); } 100% { transform: translateX(200%) skewX(-20deg); } }
    button::after { content: ''; position: absolute; top: 0; left: 0; width: 50%; height: 100%; background: linear-gradient(to right, transparent, rgba(255,255,255,0.3), transparent); transform: skewX(-20deg) translateX(-150%); transition: 0s; }
    button:hover::after { animation: buttonShimmer 1s ease-in-out infinite; }
    .card, .recent, .form-box, .result, .table-box, .header, .box, .health-box, .role-section .cards { background: var(--surface-color); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); border: 1px solid var(--border-light); border-radius: 16px; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); box-shadow: 0 4px 25px rgba(0, 0, 0, 0.2); }
    .card:hover, .recent:hover, .form-box:hover, .table-box:hover, .box:hover, .header:hover { transform: translateY(-4px); box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4), 0 0 20px rgba(139, 92, 246, 0.05); background: var(--surface-hover); border-color: rgba(139, 92, 246, 0.2); }`;

const specificStyles = {
  'index.html': `
    .card { padding: 24px; text-align: center; }
    .recent { padding: 24px; }
    .guide { display: flex; align-items: center; gap: 20px; background: linear-gradient(135deg, rgba(17,17,24,0.8), rgba(26,26,36,0.9)); backdrop-filter: blur(12px); padding: 24px; border-radius: 16px; margin-bottom: 35px; border: 1px solid var(--border-light); box-shadow: 0 4px 25px rgba(0,0,0,0.1); transition: transform 0.3s ease; }
    .guide:hover { transform: translateY(-2px); }
    .guide p { color: var(--text-secondary); margin-top: 6px; line-height: 1.5; }
    .cards { display: flex; gap: 24px; flex-wrap: wrap; }
    .card { flex: 1; min-width: 220px; }
    .card p { color: var(--text-secondary); font-size: 14px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 10px; }
    .card h2 { font-size: 40px; background: var(--accent-gradient); -webkit-background-clip: text; color: transparent; margin: 15px 0 5px; text-shadow: 0 4px 20px rgba(139, 92, 246, 0.3); }
    .recent { margin-top: 35px; border-left: 4px solid #8B5CF6; }
  </style>`,

  'employees.html': `
    .table-box { padding: 0; overflow: hidden; }
    table { width: 100%; border-collapse: collapse; }
    th, td { padding: 18px 24px; text-align: left; }
    th { background: rgba(0, 0, 0, 0.3); color: var(--text-secondary); font-weight: 600; border-bottom: 1px solid var(--border-light); cursor: pointer; transition: color 0.2s, background 0.2s; position: relative; text-transform: uppercase; font-size: 12px; letter-spacing: 1.5px; }
    th:hover { color: var(--text-primary); background: rgba(255, 255, 255, 0.05); }
    tr { border-bottom: 1px solid var(--border-light); transition: all 0.2s ease; }
    tr:last-child { border-bottom: none; }
    tr:hover { background: rgba(255, 255, 255, 0.04); }
    .available { color: var(--success); text-shadow: 0 0 10px var(--success-glow); font-weight: 600; }
    .busy { color: var(--danger); text-shadow: 0 0 10px var(--danger-glow); font-weight: 600; }
    .available::before, .busy::before { content: '● '; font-size: 12px; margin-right: 4px; }
    button { margin-bottom: 20px; }
  </style>`,

  'project.html': `
    .form-box { padding: 30px; width: 400px; }
    .health-box { padding: 20px; }
    input, select { width: 100%; padding: 14px 18px; margin: 10px 0 20px; border-radius: 10px; border: 1px solid rgba(255, 255, 255, 0.1); background: rgba(0, 0, 0, 0.3); color: var(--text-primary); transition: all 0.3s ease; font-family: var(--font-family); font-size: 14px; box-shadow: inset 0 2px 4px rgba(0,0,0,0.1); }
    input:focus, select:focus { outline: none; border-color: #8B5CF6; box-shadow: 0 0 0 3px var(--glow-purple), inset 0 2px 4px rgba(0,0,0,0.1); background: rgba(0, 0, 0, 0.5); transform: translateY(-1px); }
    option { background: #111118; color: white; padding: 10px; }
    .result { margin-top: 30px; padding: 24px; }
    .employee { padding: 16px 20px; border-bottom: 1px solid var(--border-light); transition: all 0.2s ease; border-radius: 8px; margin-bottom: 8px; background: rgba(255, 255, 255, 0.02); }
    .employee:last-child { border-bottom: none; }
    .employee:hover { background: rgba(255, 255, 255, 0.05); transform: translateX(4px); }
    .employee:has(.lead-badge) { border: 1px solid rgba(250, 204, 21, 0.3); box-shadow: 0 4px 15px var(--warning-glow); background: rgba(250, 204, 21, 0.05); }
    .lead-badge { color: var(--warning); margin-left: 10px; text-shadow: 0 0 10px var(--warning-glow); background: rgba(250, 204, 21, 0.15); padding: 4px 10px; border-radius: 20px; font-size: 12px; vertical-align: middle; border: 1px solid rgba(250, 204, 21, 0.2); }
    .suggestion { color: #A78BFA; background: rgba(139, 92, 246, 0.1); padding: 14px 20px; border-radius: 10px; margin-top: 15px; border-left: 3px solid #8B5CF6; }
    .warning { color: var(--danger); margin-top: 12px; }
    .health-box { background: linear-gradient(145deg, rgba(30,30,40,0.8), rgba(20,20,30,0.9)); border: 1px solid rgba(139, 92, 246, 0.2); margin-top: 25px; border-radius: 16px; }
    .health-box h3 { color: var(--text-primary); border-bottom: 1px solid var(--border-light); padding-bottom: 12px; margin-bottom: 16px; }
  </style>`,

  'team.html': `
    .header { padding: 24px; }
    .actions { display: flex; gap: 12px; margin-top: 15px; }
    .warning-banner { background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.2); padding: 16px 20px; border-radius: 10px; margin-bottom: 25px; border-left: 4px solid var(--danger); box-shadow: 0 4px 15px var(--danger-glow); color: var(--danger); }
    .role-section { margin-bottom: 30px; }
    .role-title { color: #A78BFA; margin-bottom: 16px; text-transform: uppercase; font-size: 14px; letter-spacing: 1.5px; font-weight: 600; display: flex; align-items: center; }
    .role-title::before { content: ''; display: inline-block; width: 8px; height: 8px; background: #8B5CF6; border-radius: 50%; margin-right: 10px; box-shadow: 0 0 10px var(--glow-purple); }
    .cards { display: flex; gap: 16px; flex-wrap: wrap; }
    .card { padding: 20px; width: 180px; text-align: center; }
    .empty { border: 2px dashed rgba(255, 255, 255, 0.15); background: rgba(0, 0, 0, 0.2); color: var(--text-secondary); display: flex; align-items: center; justify-content: center; height: 90px; font-style: italic; }
    .bar { background: rgba(0, 0, 0, 0.4); height: 10px; border-radius: 5px; margin-top: 10px; margin-bottom: 20px; overflow: hidden; box-shadow: inset 0 2px 5px rgba(0,0,0,0.5); position: relative; }
    .fill { height: 100%; background: linear-gradient(90deg, #22C55E, #10B981); border-radius: 5px; position: relative; transition: width 1s cubic-bezier(0.34, 1.56, 0.64, 1); overflow: hidden; }
    .fill.missing { background: linear-gradient(90deg, #EF4444, #F59E0B); }
    @keyframes sweep { 0% { transform: translateX(-100%); } 100% { transform: translateX(200%); } }
    .fill::after { content: ''; position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent); animation: sweep 2s infinite linear; }
    .employee:has(.lead-badge) { border: 1px solid rgba(250, 204, 21, 0.3); box-shadow: 0 4px 15px var(--warning-glow); background: rgba(250, 204, 21, 0.05); }
    .lead-badge { color: var(--warning); margin-left: 10px; text-shadow: 0 0 10px var(--warning-glow); background: rgba(250, 204, 21, 0.15); padding: 4px 10px; border-radius: 20px; font-size: 12px; vertical-align: middle; border: 1px solid rgba(250, 204, 21, 0.2); }
  </style>`,

  'simulation.html': `
    .controls-box, .box { padding: 24px; }
    .controls-box { margin-top: 15px; }
    select { width: auto; min-width: 180px; padding: 12px 16px; border-radius: 10px; border: 1px solid rgba(255, 255, 255, 0.1); background: rgba(0, 0, 0, 0.3); color: var(--text-primary); transition: all 0.3s ease; font-family: var(--font-family); font-size: 14px; box-shadow: inset 0 2px 4px rgba(0,0,0,0.1); }
    select:focus { outline: none; border-color: #8B5CF6; box-shadow: 0 0 0 3px var(--glow-purple), inset 0 2px 4px rgba(0,0,0,0.1); background: rgba(0, 0, 0, 0.5); }
    option { background: #111118; color: white; padding: 10px; }
    .member-row { display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid var(--border-light); transition: background 0.2s; }
    .member-row:last-child { border-bottom: none; }
    .member-row:hover { background: rgba(255, 255, 255, 0.02); }
    .member-row span { font-weight: 500; font-size: 15px; padding-left: 10px; }
    #result h3 { background: rgba(0, 0, 0, 0.2); padding: 18px 24px; border-radius: 12px; border-left: 4px solid #8B5CF6; margin-bottom: 16px; font-size: 16px; display: flex; align-items: center; box-shadow: inset 0 2px 4px rgba(0,0,0,0.1); transition: transform 0.2s; }
    #result h3:hover { transform: translateX(4px); background: rgba(255, 255, 255, 0.03); }
    #result h3:nth-of-type(2) { border-left-color: #3B82F6; }
    #result h3:nth-of-type(3) { border-left-color: #10B981; }
    #result h3:nth-of-type(4) { border-left-color: #F59E0B; }
    .warning { color: var(--danger); text-shadow: 0 0 10px var(--danger-glow); font-weight: 600; margin-top: 15px; }
    .success { color: var(--success); text-shadow: 0 0 10px var(--success-glow); font-weight: 600; margin-top: 15px; }
    .success::before { content: '✔ '; margin-right: 5px; }
    .suggestion { color: #A78BFA; background: rgba(139, 92, 246, 0.1); padding: 12px 18px; border-radius: 8px; margin-top: 15px; border-left: 3px solid #8B5CF6; }
  </style>`
};

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  // replace <style> block and everything inside
  // Use lazy quantifier .*? to replace just the style tag content
  const fullReplacement = commonStyle + specificStyles[file];
  content = content.replace(/<style>.*?<\/style>/s, fullReplacement);
  // Remove any <link rel="stylesheet" href="style.css"> just in case
  content = content.replace(/<link rel="stylesheet" href="style\.css"[^>]*>\s*/g, '');
  fs.writeFileSync(filePath, content, 'utf8');
});

console.log('Done replacing styles inline');
