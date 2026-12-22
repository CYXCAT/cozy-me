"""Generate portfolio SVG charts from the supplied research report."""
from pathlib import Path
from html import escape

OUT = Path(__file__).parent

def chart(filename, title, rows, maximum, unit):
    height = 92 + len(rows)*39
    parts = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 {height}" role="img"><title>{escape(title)}</title>',
             f'<rect width="760" height="{height}" rx="12" fill="#f6f4ee"/>',
             f'<g font-family="Helvetica,Arial,sans-serif" fill="#243b40"><text x="22" y="32" font-size="20" font-weight="bold">{escape(title)}</text>']
    for i, (label, value) in enumerate(rows):
        y=52+i*39
        width=430*value/maximum
        color="#277d78" if i==0 else "#7da8a1"
        parts += [f'<text x="22" y="{y+18}" font-size="14">{escape(label)}</text>',
                  f'<rect x="238" y="{y}" width="430" height="24" rx="4" fill="#e3e6df"/>',
                  f'<rect x="238" y="{y}" width="{width:.2f}" height="24" rx="4" fill="{color}"/>',
                  f'<text x="{246+width:.2f}" y="{y+17}" font-size="13">{value:g}{unit}</text>']
    parts.append('</g></svg>')
    (OUT/filename).write_text(''.join(parts))

chart('ngsp-fcr.svg','Held-out first-clear rate · 200 generated levels',
      [('NGSP-400 CRN-8',79),('NGSP-100 CRN-8',68),('Greedy v1',58),('MCTS UCT',44.5),('PPO from scratch',11.5)],100,'%')
chart('ngsp-search.svg','Search budget · same CRN-8 network',
      [('400 simulations',79),('100 simulations',68),('Policy only',39.5)],100,'%')
chart('rhythm-pilot-b.svg','Pilot B · mean live hit rate (3 songs per cell)',
      [('Sonnet low / default',97),('Sonnet low / permuted',29),('Haiku medium / default',37),('Haiku medium / permuted',47)],100,'%')
chart('rhythm-latency.svg','Pilot A · median model latency',
      [('Haiku low',9.7),('Haiku medium',12.6),('Sonnet low',7.6),('Sonnet medium',8.7)],20,' s')
