import React from 'react';
import { Printer, FileHeart, Sun, UtensilsCrossed, PiggyBank, Bug, Shapes } from 'lucide-react';
import { AgeGroupProfile, ChildProfile } from '../../types';
import { DOMAIN_MAP } from '../../data/domains';
import { formatAgeLabel } from '../../utils/storage';
import { playTapPop } from '../../utils/sound';

interface Props {
  child: ChildProfile;
  age: AgeGroupProfile;
}

function openPrintDocument(title: string, bodyHtml: string) {
  const win = window.open('', '_blank', 'width=900,height=750');
  if (!win) {
    window.print();
    return;
  }
  win.document.write(`<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<title>${title} — PipToOak Printable</title>
<style>
  * { box-sizing: border-box; }
  body { font-family: 'Segoe UI', system-ui, sans-serif; color: #1F3528; margin: 28px; background: #fff; line-height: 1.45; }
  .header { display: flex; justify-content: space-between; align-items: baseline; border-bottom: 3px solid #2F6F4E; padding-bottom: 10px; margin-bottom: 20px; }
  .brand { font-size: 22px; font-weight: 800; color: #2F6F4E; }
  .meta { font-size: 12px; color: #526B5C; font-weight: 700; }
  h1 { font-size: 24px; margin: 0 0 6px; }
  h2 { font-size: 16px; margin: 18px 0 8px; color: #2F6F4E; border-bottom: 1px solid #DFD5BF; padding-bottom: 4px; }
  .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; }
  .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
  .card { border: 2px dashed #9BB3A3; border-radius: 16px; padding: 14px; text-align: center; page-break-inside: avoid; }
  .emoji { font-size: 40px; margin-bottom: 6px; }
  .row { display: flex; align-items: flex-start; gap: 10px; padding: 8px 0; border-bottom: 1px solid #EFE8D8; }
  .box { width: 18px; height: 18px; border: 2px solid #2F6F4E; border-radius: 4px; flex-shrink: 0; display: inline-flex; align-items: center; justify-content: center; font-weight: 800; font-size: 13px; }
  .pill { display: inline-block; background: #EBF5EE; color: #2F6F4E; border-radius: 99px; padding: 2px 8px; font-size: 11px; font-weight: 700; }
  .note { background: #FDF9F0; border: 1px solid #E4D9C0; border-radius: 12px; padding: 12px; font-size: 12px; margin-top: 14px; }
  @media print { body { margin: 14px; } }
</style>
</head>
<body>
  <div class="header">
    <div class="brand">🌰 PipToOak — Whole-Child Printable Kit</div>
    <div class="meta">Prepared for ${title} • ${new Date().toLocaleDateString()}</div>
  </div>
  ${bodyHtml}
  <script>window.onload = function(){ setTimeout(function(){ window.print(); }, 250); };</script>
</body>
</html>`);
  win.document.close();
}

export const PrintableKitsView: React.FC<Props> = ({ child, age }) => {
  const ageStr = formatAgeLabel(child.birthdate);

  const printPediatricianSummary = () => {
    playTapPop();
    const milestoneRows = age.milestones
      .map((m) => {
        const checked = !!child.checkedMilestones[m.id];
        const dom = DOMAIN_MAP[m.domain];
        return `<div class="row">
          <div class="box">${checked ? '✓' : ''}</div>
          <div>
            <div><span class="pill">${m.subStage}</span> <span class="pill">${dom.shortName}</span> <span style="font-size:11px;color:#6E8276">${m.source}</span></div>
            <div style="font-weight:700;margin-top:3px">${m.statement}</div>
          </div>
        </div>`;
      })
      .join('');

    const journalRows =
      child.journal.length > 0
        ? child.journal
            .slice(0, 12)
            .map(
              (j) =>
                `<div class="row"><span class="pill">${j.date}</span><div><strong>${j.title}</strong> — ${j.note}</div></div>`
            )
            .join('')
        : '<p style="font-size:13px;color:#526B5C">No journal memories logged yet.</p>';

    const checkedTotal = age.milestones.filter((m) => child.checkedMilestones[m.id]).length;

    openPrintDocument(
      `${child.name} Well-Child Visit Summary`,
      `<h1>Pediatrician Well-Child Developmental Summary</h1>
      <p><strong>Child:</strong> ${child.name} ${ageStr ? `(${ageStr})` : ''} • <strong>Stage Reviewed:</strong> ${age.label} (${age.monthsOrGrades}) • <strong>Observed:</strong> ${checkedTotal}/${age.milestones.length}</p>
      <h2>CDC &amp; Whole-Child Developmental Milestones</h2>
      ${milestoneRows}
      <h2>Parent “Firsts” &amp; Everyday Observations</h2>
      ${journalRows}
      <div class="note"><strong>AAP / CDC Note:</strong> This parent observation sheet supports collaborative conversation at routine well-child checkups (including the AAP 18m, 24m, and 30m developmental visits). It does not replace standardized pediatric screening.</div>`
    );
  };

  const printRoutineStrip = () => {
    playTapPop();
    const cards = [
      { emoji: '☀️', label: '1. Wake Up & Big Stretch' },
      { emoji: '🚽', label: '2. Potty / Diaper & Wash Hands' },
      { emoji: '👕', label: '3. Peek at Weather & Get Dressed' },
      { emoji: '🥣', label: '4. Cozy Breakfast Together' },
      { emoji: '🪥', label: '5. Brush Teeth (2 Minutes!)' },
      { emoji: '📖', label: '6. Bedtime Story & Dandelion Breath' },
    ];
    openPrintDocument(
      `${child.name} Visual Routine Cards`,
      `<h1>Visual Morning &amp; Bedtime Routine Strip</h1>
      <p>Cut along dashed lines and tape at your child’s eye level (Montessori Order reduces daily power struggles!).</p>
      <div class="grid-3">${cards
        .map((c) => `<div class="card"><div class="emoji">${c.emoji}</div><div style="font-weight:800;font-size:15px">${c.label}</div></div>`)
        .join('')}</div>`
    );
  };

  const printKitchenChart = () => {
    playTapPop();
    const jobs = [
      '🫧 Rinse apples, carrots, or potatoes in a sink bowl',
      '🧺 Toss dirty socks and shirts into the laundry hamper',
      '🧽 Wipe small water spills with a child-sized cloth',
      '🍽️ Place napkins and plastic cups on the dinner table',
      '🥗 Tear lettuce leaves or stir pancake batter gently',
      '📚 Put favorite picture books back on the shelf',
    ];
    openPrintDocument(
      `${child.name} Montessori Helper Chart`,
      `<h1>${child.name}’s Practical Life Helper Chart (${age.label})</h1>
      <p>Put on the fridge! Practical contribution builds executive function, fine-motor control, and proud independence.</p>
      ${jobs
        .map(
          (j) =>
            `<div class="row"><div class="box"></div><div style="font-size:15px;font-weight:700;flex:1">${j}</div><div style="font-size:12px;color:#6E8276">M ☐  T ☐  W ☐  Th ☐  F ☐  Sa ☐  Su ☐</div></div>`
        )
        .join('')}`
    );
  };

  const printJarLabels = () => {
    playTapPop();
    const jars = [
      { emoji: '🛍️', name: 'SPEND JAR', desc: 'For everyday choices & small treats I decide on!' },
      { emoji: '🚲', name: 'SAVE JAR', desc: 'My Big Goal: ___________________  Target: $______' },
      { emoji: '💛', name: 'GIVE JAR', desc: 'For helping a friend, neighbor, animal, or earth!' },
    ];
    openPrintDocument(
      `${child.name} Spend Save Give Jar Labels`,
      `<h1>Spend / Save / Give Jar Labels (Jump$tart Standard)</h1>
      <p>Cut out and tape around three clear glass or plastic jars.</p>
      <div class="grid-3">${jars
        .map(
          (j) =>
            `<div class="card" style="padding:24px"><div class="emoji">${j.emoji}</div><h2 style="border:none;margin:6px 0">${j.name}</h2><p style="font-size:13px">${j.desc}</p></div>`
        )
        .join('')}</div>`
    );
  };

  const printNatureHunt = () => {
    playTapPop();
    const finds = [
      '🍃 A smooth green leaf',
      '🪨 A pebble bigger than your thumb',
      '🐝 A bee, ant, or butterfly visiting a flower',
      '☁️ A cloud shaped like an animal',
      '🌳 Rough tree bark you can touch gently',
      '🐦 A bird singing or hopping',
      '🌼 Something bright yellow in nature',
      '🌰 An acorn, pinecone, or seed pod',
    ];
    openPrintDocument(
      `${child.name} Backyard Nature Hunt`,
      `<h1>Backyard Pollinator &amp; Sensory Scavenger Hunt</h1>
      <p>Bring a crayon outdoors! Notice textures, colors, and living connections together (NGSS &amp; Finnish Outdoor ECEC).</p>
      <div class="grid">${finds
        .map((f) => `<div class="card" style="text-align:left;display:flex;align-items:center;gap:12px"><div class="box"></div><strong>${f}</strong></div>`)
        .join('')}</div>`
    );
  };

  const printTangramSheet = () => {
    playTapPop();
    openPrintDocument(
      `${child.name} Spatial Tangram Cutouts`,
      `<h1>Cut-Out Spatial Tangram &amp; Room Map Kit</h1>
      <p>Color and cut out these 7 classic tangram shapes to invent boats, foxes, cottages, and rockets! (Uttal Spatial Meta-Analysis).</p>
      <div style="text-align:center;margin:18px 0">
        <svg width="360" height="360" viewBox="0 0 200 200" style="border:3px solid #1F3528">
          <polygon points="0,0 200,0 100,100" fill="#FDF1EB" stroke="#1F3528" stroke-width="2" />
          <polygon points="0,0 0,200 100,100" fill="#ECF5F9" stroke="#1F3528" stroke-width="2" />
          <polygon points="0,200 100,200 50,150" fill="#EBF5EE" stroke="#1F3528" stroke-width="2" />
          <polygon points="100,100 150,50 200,100 150,150" fill="#FEF8E3" stroke="#1F3528" stroke-width="2" />
          <polygon points="150,50 200,0 200,100" fill="#F3EFFA" stroke="#1F3528" stroke-width="2" />
          <polygon points="50,150 100,100 150,150 100,200" fill="#FBEFF3" stroke="#1F3528" stroke-width="2" />
          <polygon points="100,200 200,200 200,100" fill="#FDF5E6" stroke="#1F3528" stroke-width="2" />
        </svg>
      </div>
      <h2>Draw Your Living Room Treasure Map</h2>
      <div style="height:170px;border:2px dashed #2F6F4E;border-radius:16px;padding:12px;color:#6E8276;font-size:12px">Sketch 3 landmarks (couch, rug, lamp) and mark an X where the secret acorn is hidden!</div>`
    );
  };

  const KITS = [
    {
      title: 'Pediatrician Well-Child Summary',
      badge: 'Personalized PDF',
      desc: `Exports ${child.name}’s checked ${age.label} CDC/ELOF milestones + logged "Firsts" memories cleanly onto 1 page for your pediatrician visit!`,
      icon: FileHeart,
      color: '#D96B43',
      bg: '#FDF1EB',
      action: printPediatricianSummary,
    },
    {
      title: 'Visual Morning & Bedtime Routine Cards',
      badge: 'Ages 2–5',
      desc: '6 warm picture cards to tape at eye level—builds Montessori Order and smoother bedtime & morning transitions.',
      icon: Sun,
      color: '#C7821B',
      bg: '#FDF5E6',
      action: printRoutineStrip,
    },
    {
      title: 'Montessori Kitchen & Home Helper Chart',
      badge: 'All Ages',
      desc: 'Weekly fridge checklist of joyful age-appropriate real-world helping (rinsing veggies, wiping spills, setting napkins).',
      icon: UtensilsCrossed,
      color: '#2F6F4E',
      bg: '#EBF5EE',
      action: printKitchenChart,
    },
    {
      title: 'Spend / Save / Give Coin Jar Labels',
      badge: 'Ages 5–14',
      desc: 'Cut-out labels with a custom Saving Goal tracker line aligned to Jump$tart financial literacy standards.',
      icon: PiggyBank,
      color: '#3B82A6',
      bg: '#ECF5F9',
      action: printJarLabels,
    },
    {
      title: 'Backyard Pollinator & Nature Hunt',
      badge: 'Outdoors',
      desc: '8-item sensory nature walk checklist celebrating leaves, insects, clouds, seeds, and local biodiversity.',
      icon: Bug,
      color: '#4E825D',
      bg: '#EEF6F0',
      action: printNatureHunt,
    },
    {
      title: 'Paper Tangram Cutouts & Room Map',
      badge: 'Spatial STEM',
      desc: 'Classic 7-piece geometric tangram sheet + blank living-room treasure map canvas for hands-on spatial play.',
      icon: Shapes,
      color: '#7357A0',
      bg: '#F3EFFA',
      action: printTangramSheet,
    },
  ];

  return (
    <div className="space-y-5">
      <div className="story-card rounded-[28px] bg-gradient-to-r from-[#FDF5E6] to-[#FFFDF8] p-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-extrabold uppercase text-[#C7821B]">
          <Printer className="h-3.5 w-3.5" /> 100% Offline Print-Ready Companion Sheets
        </span>
        <h3 className="mt-2 font-display text-2xl font-bold text-[#1F3528]">
          One-Click Printable Kits &amp; Pediatrician Well-Child Export
        </h3>
        <p className="mt-1 text-sm font-semibold text-[#4D6656]">
          Print straight to paper or “Save as PDF” in your browser — brings PipToOak onto the fridge, dinner table, backyard, and doctor’s office!
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {KITS.map((k) => {
          const Icon = k.icon;
          return (
            <div key={k.title} className="story-card flex flex-col justify-between rounded-[28px] p-5">
              <div>
                <div className="flex items-center justify-between">
                  <span
                    style={{ backgroundColor: k.bg, color: k.color }}
                    className="flex h-12 w-12 items-center justify-center rounded-2xl"
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="rounded-full bg-[#F5EFE1] px-2.5 py-1 text-[11px] font-extrabold text-[#455F4F]">
                    {k.badge}
                  </span>
                </div>
                <h4 className="mt-3 font-display text-xl font-bold text-[#1F3528]">{k.title}</h4>
                <p className="mt-1.5 text-xs font-semibold leading-relaxed text-[#4D6656]">{k.desc}</p>
              </div>

              <button
                type="button"
                onClick={k.action}
                style={{ backgroundColor: k.color }}
                className="tactile-btn mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl py-3 text-sm font-bold text-white"
              >
                <Printer className="h-4 w-4" /> Open Printable Sheet / PDF
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
