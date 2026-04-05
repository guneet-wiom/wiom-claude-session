import sys

with open('claude-code-context-engineering.html', 'r', encoding='utf-8') as f:
    c = f.read()

# Target: insert token cloud BEFORE the attention callout on slide 9
target = '<div style="margin-top:8px;padding:12px 18px;background:rgba(245,158,11,.06);border:1px solid rgba(245,158,11,.15);border-radius:10px;">'

cloud = '''<!-- Token cloud: connections between tokens -->
    <div style="display:flex;gap:10px;margin-top:8px;align-items:flex-end;">
      <div style="flex:1;text-align:center;">
        <div style="font-size:10px;color:var(--green);font-weight:700;letter-spacing:1px;margin-bottom:3px;">5 TOKENS</div>
        <svg viewBox="0 0 180 110" style="width:100%;height:90px;">
          <line x1="90" y1="12" x2="25" y2="45" stroke="rgba(16,185,129,.35)" stroke-width="1.2"/>
          <line x1="90" y1="12" x2="155" y2="45" stroke="rgba(16,185,129,.35)" stroke-width="1.2"/>
          <line x1="90" y1="12" x2="45" y2="95" stroke="rgba(16,185,129,.35)" stroke-width="1.2"/>
          <line x1="90" y1="12" x2="135" y2="95" stroke="rgba(16,185,129,.35)" stroke-width="1.2"/>
          <line x1="25" y1="45" x2="155" y2="45" stroke="rgba(16,185,129,.35)" stroke-width="1.2"/>
          <line x1="25" y1="45" x2="45" y2="95" stroke="rgba(16,185,129,.35)" stroke-width="1.2"/>
          <line x1="25" y1="45" x2="135" y2="95" stroke="rgba(16,185,129,.35)" stroke-width="1.2"/>
          <line x1="155" y1="45" x2="45" y2="95" stroke="rgba(16,185,129,.35)" stroke-width="1.2"/>
          <line x1="155" y1="45" x2="135" y2="95" stroke="rgba(16,185,129,.35)" stroke-width="1.2"/>
          <line x1="45" y1="95" x2="135" y2="95" stroke="rgba(16,185,129,.35)" stroke-width="1.2"/>
          <circle cx="90" cy="12" r="8" fill="#10b981"/><circle cx="25" cy="45" r="8" fill="#10b981"/>
          <circle cx="155" cy="45" r="8" fill="#10b981"/><circle cx="45" cy="95" r="8" fill="#10b981"/>
          <circle cx="135" cy="95" r="8" fill="#10b981"/>
        </svg>
        <div style="font-size:12px;font-weight:700;color:var(--green);">10 lines</div>
      </div>
      <div style="flex:1.3;text-align:center;">
        <div style="font-size:10px;color:var(--amber);font-weight:700;letter-spacing:1px;margin-bottom:3px;">12 TOKENS</div>
        <svg viewBox="0 0 220 110" style="width:100%;height:90px;">
          <g stroke="rgba(245,158,11,.15)" stroke-width="0.6">
            <line x1="110" y1="6" x2="45" y2="22"/><line x1="110" y1="6" x2="175" y2="22"/><line x1="110" y1="6" x2="20" y2="50"/><line x1="110" y1="6" x2="200" y2="50"/><line x1="110" y1="6" x2="65" y2="80"/><line x1="110" y1="6" x2="155" y2="80"/><line x1="110" y1="6" x2="75" y2="50"/><line x1="110" y1="6" x2="145" y2="50"/><line x1="110" y1="6" x2="30" y2="80"/><line x1="110" y1="6" x2="190" y2="80"/><line x1="110" y1="6" x2="110" y2="100"/>
            <line x1="45" y1="22" x2="175" y2="22"/><line x1="45" y1="22" x2="20" y2="50"/><line x1="45" y1="22" x2="200" y2="50"/><line x1="45" y1="22" x2="65" y2="80"/><line x1="45" y1="22" x2="155" y2="80"/><line x1="45" y1="22" x2="75" y2="50"/><line x1="45" y1="22" x2="145" y2="50"/><line x1="45" y1="22" x2="30" y2="80"/><line x1="45" y1="22" x2="190" y2="80"/><line x1="45" y1="22" x2="110" y2="100"/>
            <line x1="175" y1="22" x2="20" y2="50"/><line x1="175" y1="22" x2="200" y2="50"/><line x1="175" y1="22" x2="65" y2="80"/><line x1="175" y1="22" x2="155" y2="80"/><line x1="175" y1="22" x2="75" y2="50"/><line x1="175" y1="22" x2="145" y2="50"/><line x1="175" y1="22" x2="30" y2="80"/><line x1="175" y1="22" x2="190" y2="80"/>
            <line x1="20" y1="50" x2="200" y2="50"/><line x1="20" y1="50" x2="65" y2="80"/><line x1="20" y1="50" x2="155" y2="80"/><line x1="20" y1="50" x2="75" y2="50"/><line x1="20" y1="50" x2="145" y2="50"/><line x1="20" y1="50" x2="30" y2="80"/>
            <line x1="200" y1="50" x2="65" y2="80"/><line x1="200" y1="50" x2="155" y2="80"/><line x1="200" y1="50" x2="75" y2="50"/><line x1="200" y1="50" x2="145" y2="50"/>
            <line x1="75" y1="50" x2="145" y2="50"/><line x1="75" y1="50" x2="30" y2="80"/><line x1="75" y1="50" x2="155" y2="80"/><line x1="75" y1="50" x2="190" y2="80"/>
            <line x1="145" y1="50" x2="30" y2="80"/><line x1="145" y1="50" x2="65" y2="80"/><line x1="145" y1="50" x2="190" y2="80"/>
            <line x1="30" y1="80" x2="65" y2="80"/><line x1="30" y1="80" x2="155" y2="80"/><line x1="30" y1="80" x2="190" y2="80"/><line x1="30" y1="80" x2="110" y2="100"/>
            <line x1="65" y1="80" x2="155" y2="80"/><line x1="65" y1="80" x2="190" y2="80"/>
            <line x1="155" y1="80" x2="190" y2="80"/><line x1="155" y1="80" x2="110" y2="100"/>
            <line x1="190" y1="80" x2="110" y2="100"/>
          </g>
          <circle cx="110" cy="6" r="5" fill="#f59e0b"/><circle cx="45" cy="22" r="5" fill="#f59e0b"/><circle cx="175" cy="22" r="5" fill="#f59e0b"/>
          <circle cx="20" cy="50" r="5" fill="#f59e0b"/><circle cx="200" cy="50" r="5" fill="#f59e0b"/><circle cx="75" cy="50" r="5" fill="#f59e0b"/><circle cx="145" cy="50" r="5" fill="#f59e0b"/>
          <circle cx="30" cy="80" r="5" fill="#f59e0b"/><circle cx="65" cy="80" r="5" fill="#f59e0b"/><circle cx="155" cy="80" r="5" fill="#f59e0b"/><circle cx="190" cy="80" r="5" fill="#f59e0b"/>
          <circle cx="110" cy="100" r="5" fill="#f59e0b"/>
        </svg>
        <div style="font-size:12px;font-weight:700;color:var(--amber);">66 lines</div>
      </div>
      <div style="flex:1.5;text-align:center;">
        <div style="font-size:10px;color:var(--red);font-weight:700;letter-spacing:1px;margin-bottom:3px;">25 TOKENS</div>
        <svg viewBox="0 0 260 110" style="width:100%;height:90px;">
          <g stroke="rgba(239,68,68,.06)" stroke-width="0.3">
            <line x1="130" y1="5" x2="65" y2="15"/><line x1="130" y1="5" x2="195" y2="15"/><line x1="130" y1="5" x2="25" y2="35"/><line x1="130" y1="5" x2="235" y2="35"/><line x1="130" y1="5" x2="12" y2="58"/><line x1="130" y1="5" x2="248" y2="58"/><line x1="130" y1="5" x2="42" y2="82"/><line x1="130" y1="5" x2="218" y2="82"/><line x1="130" y1="5" x2="90" y2="102"/><line x1="130" y1="5" x2="170" y2="102"/>
            <line x1="65" y1="15" x2="195" y2="15"/><line x1="65" y1="15" x2="25" y2="35"/><line x1="65" y1="15" x2="235" y2="35"/><line x1="65" y1="15" x2="12" y2="58"/><line x1="65" y1="15" x2="248" y2="58"/><line x1="65" y1="15" x2="42" y2="82"/><line x1="65" y1="15" x2="218" y2="82"/><line x1="65" y1="15" x2="90" y2="102"/><line x1="65" y1="15" x2="170" y2="102"/>
            <line x1="195" y1="15" x2="25" y2="35"/><line x1="195" y1="15" x2="235" y2="35"/><line x1="195" y1="15" x2="12" y2="58"/><line x1="195" y1="15" x2="248" y2="58"/><line x1="195" y1="15" x2="42" y2="82"/><line x1="195" y1="15" x2="218" y2="82"/><line x1="195" y1="15" x2="90" y2="102"/><line x1="195" y1="15" x2="170" y2="102"/>
            <line x1="25" y1="35" x2="235" y2="35"/><line x1="25" y1="35" x2="12" y2="58"/><line x1="25" y1="35" x2="248" y2="58"/><line x1="25" y1="35" x2="42" y2="82"/><line x1="25" y1="35" x2="218" y2="82"/><line x1="25" y1="35" x2="90" y2="102"/><line x1="25" y1="35" x2="170" y2="102"/>
            <line x1="235" y1="35" x2="12" y2="58"/><line x1="235" y1="35" x2="248" y2="58"/><line x1="235" y1="35" x2="42" y2="82"/><line x1="235" y1="35" x2="218" y2="82"/><line x1="235" y1="35" x2="90" y2="102"/><line x1="235" y1="35" x2="170" y2="102"/>
            <line x1="12" y1="58" x2="248" y2="58"/><line x1="12" y1="58" x2="42" y2="82"/><line x1="12" y1="58" x2="218" y2="82"/><line x1="12" y1="58" x2="90" y2="102"/><line x1="12" y1="58" x2="170" y2="102"/>
            <line x1="248" y1="58" x2="42" y2="82"/><line x1="248" y1="58" x2="218" y2="82"/><line x1="248" y1="58" x2="90" y2="102"/><line x1="248" y1="58" x2="170" y2="102"/>
            <line x1="42" y1="82" x2="218" y2="82"/><line x1="42" y1="82" x2="90" y2="102"/><line x1="42" y1="82" x2="170" y2="102"/>
            <line x1="218" y1="82" x2="90" y2="102"/><line x1="218" y1="82" x2="170" y2="102"/>
            <line x1="90" y1="102" x2="170" y2="102"/>
            <line x1="85" y1="25" x2="175" y2="25"/><line x1="85" y1="25" x2="25" y2="35"/><line x1="85" y1="25" x2="235" y2="35"/><line x1="85" y1="25" x2="12" y2="58"/><line x1="85" y1="25" x2="248" y2="58"/><line x1="85" y1="25" x2="42" y2="82"/><line x1="85" y1="25" x2="218" y2="82"/>
            <line x1="175" y1="25" x2="25" y2="35"/><line x1="175" y1="25" x2="235" y2="35"/><line x1="175" y1="25" x2="12" y2="58"/><line x1="175" y1="25" x2="248" y2="58"/><line x1="175" y1="25" x2="42" y2="82"/><line x1="175" y1="25" x2="218" y2="82"/>
            <line x1="100" y1="48" x2="160" y2="48"/><line x1="100" y1="48" x2="25" y2="35"/><line x1="100" y1="48" x2="235" y2="35"/><line x1="100" y1="48" x2="12" y2="58"/><line x1="100" y1="48" x2="248" y2="58"/><line x1="100" y1="48" x2="42" y2="82"/><line x1="100" y1="48" x2="218" y2="82"/>
            <line x1="160" y1="48" x2="25" y2="35"/><line x1="160" y1="48" x2="235" y2="35"/><line x1="160" y1="48" x2="12" y2="58"/><line x1="160" y1="48" x2="248" y2="58"/>
            <line x1="48" y1="68" x2="212" y2="68"/><line x1="48" y1="68" x2="130" y2="5"/><line x1="48" y1="68" x2="90" y2="102"/><line x1="48" y1="68" x2="170" y2="102"/>
            <line x1="212" y1="68" x2="130" y2="5"/><line x1="212" y1="68" x2="90" y2="102"/><line x1="212" y1="68" x2="170" y2="102"/>
            <line x1="130" y1="92" x2="65" y2="15"/><line x1="130" y1="92" x2="195" y2="15"/><line x1="130" y1="92" x2="25" y2="35"/><line x1="130" y1="92" x2="235" y2="35"/><line x1="130" y1="92" x2="12" y2="58"/><line x1="130" y1="92" x2="248" y2="58"/>
          </g>
          <circle cx="130" cy="5" r="3.5" fill="#ef4444"/><circle cx="65" cy="15" r="3.5" fill="#ef4444"/><circle cx="195" cy="15" r="3.5" fill="#ef4444"/>
          <circle cx="85" cy="25" r="3.5" fill="#ef4444"/><circle cx="175" cy="25" r="3.5" fill="#ef4444"/>
          <circle cx="25" cy="35" r="3.5" fill="#ef4444"/><circle cx="235" cy="35" r="3.5" fill="#ef4444"/>
          <circle cx="100" cy="48" r="3.5" fill="#ef4444"/><circle cx="160" cy="48" r="3.5" fill="#ef4444"/>
          <circle cx="12" cy="58" r="3.5" fill="#ef4444"/><circle cx="248" cy="58" r="3.5" fill="#ef4444"/>
          <circle cx="48" cy="68" r="3.5" fill="#ef4444"/><circle cx="212" cy="68" r="3.5" fill="#ef4444"/>
          <circle cx="42" cy="82" r="3.5" fill="#ef4444"/><circle cx="218" cy="82" r="3.5" fill="#ef4444"/>
          <circle cx="130" cy="92" r="3.5" fill="#ef4444"/>
          <circle cx="90" cy="102" r="3.5" fill="#ef4444"/><circle cx="170" cy="102" r="3.5" fill="#ef4444"/>
          <circle cx="35" cy="48" r="2.5" fill="#ef4444" opacity=".5"/><circle cx="225" cy="48" r="2.5" fill="#ef4444" opacity=".5"/>
          <circle cx="72" cy="72" r="2.5" fill="#ef4444" opacity=".5"/><circle cx="188" cy="72" r="2.5" fill="#ef4444" opacity=".5"/>
          <circle cx="110" cy="88" r="2.5" fill="#ef4444" opacity=".5"/><circle cx="150" cy="88" r="2.5" fill="#ef4444" opacity=".5"/>
          <circle cx="130" cy="48" r="2.5" fill="#ef4444" opacity=".5"/>
        </svg>
        <div style="font-size:12px;font-weight:700;color:var(--red);">300 lines</div>
      </div>
    </div>
    <div style="text-align:center;margin-top:2px;margin-bottom:4px;"><span style="font-size:11px;color:rgba(255,255,255,.25);">Each dot = a token. Each line = a comparison. Double the tokens = quadruple the lines.</span></div>
    ''' + target

pos = c.find(target)
if pos > 0:
    c = c.replace(target, cloud, 1)
    print("Token cloud inserted on slide 9")
else:
    print("Target not found")

with open('claude-code-context-engineering.html', 'w', encoding='utf-8') as f:
    f.write(c)
