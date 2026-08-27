import { jsPDF } from "jspdf";
import type { Report } from "@/utils/astrologyEngine";
import { siteInfo } from "@/lib/site-info";

/* Palette: luxury gold, emerald green, dark navy */
const GOLD: [number, number, number] = [198, 160, 74];
const GOLD_LIGHT: [number, number, number] = [235, 214, 160];
const NAVY: [number, number, number] = [12, 22, 46];
const EMERALD: [number, number, number] = [15, 92, 68];
const INK: [number, number, number] = [32, 34, 42];
const MUTED: [number, number, number] = [110, 114, 126];

const ROMAN_MANTRA: Record<string, string> = {
  Sun: "Om Hraam Hreem Hraum Sah Suryaya Namah",
  Moon: "Om Shraam Shreem Shraum Sah Chandramase Namah",
  Mars: "Om Kraam Kreem Kraum Sah Bhaumaya Namah",
  Mercury: "Om Braam Breem Braum Sah Budhaya Namah",
  Jupiter: "Om Graam Greem Graum Sah Gurave Namah",
  Venus: "Om Draam Dreem Draum Sah Shukraya Namah",
  Saturn: "Om Praam Preem Praum Sah Shanaishcharaya Namah",
  Rahu: "Om Bhraam Bhreem Bhraum Sah Rahave Namah",
  Ketu: "Om Sraam Sreem Sraum Sah Ketave Namah",
};

/** jsPDF core fonts are Latin-1 only — strip/replace anything else. */
function ascii(s: string): string {
  return s
    .replace(/[\u0900-\u097F\u200B-\u200D]/g, "")
    .replace(/[–—]/g, "-")
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/₹/g, "Rs. ")
    .replace(/[^\x20-\x7E]/g, "")
    .replace(/\(\s*\(([^()]*)\)\s*\)/g, "($1)")
    .replace(/\(\s*\)/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

const PW = 210;
const PH = 297;
const M = 16;
const CW = PW - M * 2;

export function buildReportPdf(report: Report, orderNo: string): jsPDF {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  let y = 0;
  let page = 0;

  const setColor = (c: [number, number, number]) => doc.setTextColor(c[0], c[1], c[2]);

  function frame() {
    if (page > 0) doc.addPage();
    page++;
    // navy header band
    doc.setFillColor(NAVY[0], NAVY[1], NAVY[2]);
    doc.rect(0, 0, PW, 22, "F");
    // gold double border
    doc.setDrawColor(GOLD[0], GOLD[1], GOLD[2]);
    doc.setLineWidth(1.1);
    doc.rect(7, 7, PW - 14, PH - 14);
    doc.setLineWidth(0.3);
    doc.rect(9.5, 9.5, PW - 19, PH - 19);

    // header text
    doc.setFont("times", "bold");
    doc.setFontSize(16);
    setColor(GOLD_LIGHT);
    doc.text("SHREE DEV RATNA", PW / 2, 12, { align: "center" });
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.text(
      ascii(`Certified Vedic Gemstones & Rudraksha  |  ${siteInfo.domain}  |  ${siteInfo.phone}`),
      PW / 2,
      17.5,
      { align: "center" },
    );

    // watermark
    doc.setFont("times", "bold");
    doc.setFontSize(64);
    doc.setTextColor(238, 233, 220);
    doc.text("SDR", PW / 2, PH / 2 + 20, { align: "center", angle: 30 });

    // footer
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    setColor(MUTED);
    doc.text(ascii(`Order ${orderNo}  |  ${report.tierLabel}`), M, PH - 11);
    doc.text(`Page ${page}`, PW - M, PH - 11, { align: "right" });
    doc.setDrawColor(GOLD[0], GOLD[1], GOLD[2]);
    doc.setLineWidth(0.3);
    doc.line(M, PH - 14, PW - M, PH - 14);

    y = 32;
  }

  function need(h: number) {
    if (y + h > PH - 20) frame();
  }

  function h1(text: string) {
    need(20);
    doc.setFillColor(EMERALD[0], EMERALD[1], EMERALD[2]);
    doc.rect(M, y, CW, 9, "F");
    doc.setFillColor(GOLD[0], GOLD[1], GOLD[2]);
    doc.rect(M, y + 9, CW, 0.8, "F");
    doc.setFont("times", "bold");
    doc.setFontSize(12);
    setColor([255, 255, 255]);
    doc.text(ascii(text).toUpperCase(), M + 3.5, y + 6.3);
    y += 15;
  }

  function h2(text: string) {
    need(12);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    setColor(NAVY);
    doc.text(ascii(text), M, y);
    doc.setDrawColor(GOLD[0], GOLD[1], GOLD[2]);
    doc.setLineWidth(0.25);
    doc.line(M, y + 1.6, M + CW, y + 1.6);
    y += 7;
  }

  function para(text: string, size = 9.2) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(size);
    setColor(INK);
    const lines = doc.splitTextToSize(ascii(text), CW) as string[];
    for (const line of lines) {
      need(6);
      doc.text(line, M, y);
      y += 4.7;
    }
    y += 2;
  }

  function bullets(items: string[]) {
    doc.setFontSize(9.2);
    for (const it of items) {
      const lines = doc.splitTextToSize(ascii(it), CW - 6) as string[];
      lines.forEach((line, i) => {
        need(6);
        if (i === 0) {
          doc.setFont("helvetica", "bold");
          setColor(GOLD);
          doc.text("*", M + 1, y);
        }
        doc.setFont("helvetica", "normal");
        setColor(INK);
        doc.text(line, M + 6, y);
        y += 4.7;
      });
      y += 1.2;
    }
    y += 1;
  }

  function table(headers: string[], rows: string[][], widths: number[]) {
    let segTop = 0;
    const drawHead = () => {
      need(20);
      segTop = y;
      doc.setFillColor(NAVY[0], NAVY[1], NAVY[2]);
      doc.rect(M, y, CW, 7, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.2);
      setColor(GOLD_LIGHT);
      let x = M + 2;
      headers.forEach((h, i) => {
        doc.text(ascii(h), x, y + 4.8);
        x += widths[i]!;
      });
      y += 7;
      doc.setFont("helvetica", "normal");
    };
    const closeSeg = () => {
      doc.setDrawColor(GOLD[0], GOLD[1], GOLD[2]);
      doc.setLineWidth(0.25);
      doc.rect(M, segTop, CW, y - segTop);
    };
    drawHead();
    rows.forEach((r, ri) => {
      if (y + 7 > PH - 20) {
        closeSeg();
        frame();
        drawHead();
      }
      if (ri % 2 === 0) {
        doc.setFillColor(245, 243, 236);
        doc.rect(M, y, CW, 6.4, "F");
      }
      setColor(INK);
      doc.setFontSize(8.2);
      let cx = M + 2;
      r.forEach((cell, i) => {
        const t = doc.splitTextToSize(ascii(cell), widths[i]! - 2)[0] as string;
        doc.text(t ?? "", cx, y + 4.4);
        cx += widths[i]!;
      });
      y += 6.4;
    });
    closeSeg();
    y += 5;
  }


  function keyValueBox(title: string, pairs: [string, string][]) {
    const rows = Math.ceil(pairs.length / 2);
    const boxH = rows * 10 + 14;
    need(boxH);
    doc.setFillColor(250, 248, 242);
    doc.setDrawColor(GOLD[0], GOLD[1], GOLD[2]);
    doc.setLineWidth(0.5);
    doc.roundedRect(M, y, CW, boxH, 2, 2, "FD");
    doc.setFont("times", "bold");
    doc.setFontSize(10);
    setColor(EMERALD);
    doc.text(ascii(title), M + 4, y + 7);
    pairs.forEach((p, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const cx = M + 4 + col * (CW / 2);
      const ry = y + 15 + row * 10;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7);
      setColor(MUTED);
      doc.text(ascii(p[0]).toUpperCase(), cx, ry);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      setColor(NAVY);
      doc.text(
        (doc.splitTextToSize(ascii(p[1]), CW / 2 - 8) as string[])[0] ?? "",
        cx,
        ry + 4.4,
      );
    });
    y += boxH + 6;
  }

  /* ---------------- Cover ---------------- */
  frame();
  y = 46;
  doc.setFont("times", "bold");
  doc.setFontSize(28);
  setColor(NAVY);
  doc.text("Vedic Astrology &", PW / 2, y, { align: "center" });
  doc.text("Gemstone Dossier", PW / 2, y + 12, { align: "center" });
  y += 22;
  doc.setDrawColor(GOLD[0], GOLD[1], GOLD[2]);
  doc.setLineWidth(0.8);
  doc.line(PW / 2 - 35, y, PW / 2 + 35, y);
  y += 12;
  doc.setFont("times", "italic");
  doc.setFontSize(14);
  setColor(EMERALD);
  doc.text(ascii(report.input.name), PW / 2, y, { align: "center" });
  y += 10;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  setColor(MUTED);
  doc.text(
    ascii(
      `${formatDob(report.input.dob)}  |  ${report.input.tob}  |  ${report.input.resolvedPlace}`,
    ),
    PW / 2,
    y,
    { align: "center" },
  );
  y += 16;
  keyValueBox("Report Summary", [
    ["Report Tier", report.tierLabel],
    ["Order Number", orderNo],
    ["Lagna (Ascendant)", report.kundli.lagna],
    ["Rashi (Moon Sign)", report.kundli.rashi],
    ["Nakshatra", `${report.kundli.nakshatra} (Pada ${report.kundli.nakshatraPada})`],
    ["Mulank / Bhagyank", `${report.numerology.mulank} / ${report.numerology.bhagyank}`],
    ["Lucky Gemstone", `${report.gemstone.primary.gem} - ${report.gemstone.primary.ratti} Ratti`],
    ["Issued On", new Date(report.generatedAt).toLocaleDateString("en-IN")],
  ]);
  para(report.summary);

  /* ---------------- Birth details ---------------- */
  h1("1. Birth Details Summary");
  table(
    ["Particular", "Detail"],
    [
      ["Full Name", report.input.name],
      ["Gender", report.input.gender || "-"],
      ["Date of Birth", formatDob(report.input.dob)],
      ["Time of Birth", report.input.tob],
      ["Place of Birth", report.input.resolvedPlace],
      ["Latitude / Longitude", `${report.input.lat.toFixed(4)} / ${report.input.lon.toFixed(4)}`],
      ["Time Zone", `GMT ${report.input.tz >= 0 ? "+" : ""}${report.input.tz}`],
      ["Ayanamsa (Lahiri)", `${report.kundli.ayanamsa}`],
      ["Sun Sign (Sidereal)", report.kundli.sunSign],
      ["Nakshatra Lord", report.kundli.nakshatraLord],
      ["Rashi Lord", report.kundli.rashiLord],
    ],
    [60, CW - 60],
  );

  /* ---------------- Kundli ---------------- */
  h1("2. Kundli Chart & Planetary Positions");
  drawChart(doc, report, M, y, CW);
  y += 102;
  h2("Planetary Table (Sidereal / Lahiri)");
  table(
    ["Planet", "Sign", "Deg", "House", "Nakshatra", "Motion"],
    report.kundli.planets.map((p) => [
      p.name,
      p.sign.split(" ")[0]!,
      `${p.degreeInSign.toFixed(2)}`,
      `${p.house}`,
      p.nakshatra,
      p.retrograde ? "Retro" : "Direct",
    ]),
    [26, 30, 18, 18, 46, CW - 138],
  );
  h2("Yogas Detected");
  bullets(report.kundli.yogas);

  h2("Vimshottari Mahadasha Timeline");
  table(
    ["Mahadasha", "Years", "From", "To", "Status"],
    report.kundli.dasha.map((d) => [
      d.lord,
      `${d.years}`,
      d.start,
      d.end,
      d.current ? "RUNNING NOW" : "",
    ]),
    [32, 18, 40, 40, CW - 130],
  );

  /* ---------------- Numerology ---------------- */
  h1("3. Numerology & Lo Shu Grid");
  keyValueBox("Core Numbers", [
    ["Driver / Mulank", `${report.numerology.mulank}`],
    ["Conductor / Bhagyank", `${report.numerology.bhagyank}`],
    ["Name Number", `${report.numerology.nameNumber}`],
    ["Kua Number", `${report.numerology.kua}`],
    ["Ruling Planet", report.numerology.rulingPlanet],
    ["Lucky Days", report.numerology.luckyDays.join(", ")],
    ["Lucky Numbers", report.numerology.luckyNumbers.join(", ")],
    ["Lucky Colours", report.numerology.luckyColors.join(", ")],
  ]);
  para(`Driver (Mulank ${report.numerology.mulank}): ${report.numerology.mulankMeaning}`);
  para(`Conductor (Bhagyank ${report.numerology.bhagyank}): ${report.numerology.bhagyankMeaning}`);
  para(`Name Number ${report.numerology.nameNumber}: ${report.numerology.nameMeaning}`);

  h2("Lo Shu Grid (3 x 3)");
  drawLoShu(doc, report, M, y);
  y += 62;
  para(
    `Numbers present: ${report.numerology.loShu.present.join(", ") || "none"}. Missing numbers: ${
      report.numerology.loShu.missing.join(", ") || "none"
    }. Missing numbers indicate karmic lessons that gemstone and mantra remedies below are designed to balance.`,
  );

  h2("Analysis of the 8 Planes");
  table(
    ["Plane", "Numbers", "Status", "Meaning"],
    report.numerology.loShu.planes.map((p) => [
      p.name,
      p.numbers.join("-"),
      p.complete ? "COMPLETE" : "Incomplete",
      p.meaning,
    ]),
    [40, 20, 24, CW - 84],
  );

  /* ---------------- Gemstone ---------------- */
  h1("4. Gemstone Prescription");
  const g = report.gemstone.primary;
  need(60);
  doc.setFillColor(NAVY[0], NAVY[1], NAVY[2]);
  doc.roundedRect(M, y, CW, 52, 2, 2, "F");
  doc.setDrawColor(GOLD[0], GOLD[1], GOLD[2]);
  doc.setLineWidth(0.7);
  doc.roundedRect(M + 1.5, y + 1.5, CW - 3, 49, 2, 2, "S");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8);
  setColor(GOLD);
  doc.text("PRIMARY LUCKY NAVRATNA", M + 6, y + 9);
  doc.setFont("times", "bold");
  doc.setFontSize(20);
  setColor(GOLD_LIGHT);
  doc.text(ascii(`${g.gem}  (${g.hindi})`), M + 6, y + 20);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(225, 228, 235);
  const specs: [string, string][] = [
    ["Planet", g.planet],
    ["Weight", `${g.ratti} Ratti (${g.carat} ct)`],
    ["Metal", g.metal],
    ["Finger", g.finger],
    ["Day", g.day],
    ["Time", g.time],
  ];
  specs.forEach((s, i) => {
    const cx = M + 6 + (i % 3) * (CW / 3);
    const cy = y + 30 + Math.floor(i / 3) * 10;
    doc.setFontSize(7);
    doc.setTextColor(160, 168, 185);
    doc.text(ascii(s[0]).toUpperCase(), cx, cy);
    doc.setFontSize(9.5);
    doc.setTextColor(240, 240, 245);
    doc.text(ascii(s[1]), cx, cy + 4.5);
  });
  y += 58;
  para(`Why this stone: ${g.reason}`);
  para(
    `Activation Beej Mantra: ${ROMAN_MANTRA[g.planet] ?? ""} - recite ${g.mantraCount} times before first wear, then 108 times daily.`,
  );
  para(`Purchase certified & energised: ${g.url}`);

  h2("Secondary Uparatna Support");
  const s2 = report.gemstone.secondary;
  table(
    ["Stone", "Planet", "Weight", "Metal", "Finger", "Day"],
    [[`${s2.gem} (${s2.hindi})`, s2.planet, `${s2.ratti} Ratti`, s2.metal, s2.finger, s2.day]],
    [46, 24, 24, 34, 26, CW - 154],
  );
  para(s2.reason);
  para(`Mantra: ${ROMAN_MANTRA[s2.planet] ?? ""}   |   Order at: ${s2.url}`);
  if (report.gemstone.avoid.length) {
    h2("Stones To Avoid");
    bullets(report.gemstone.avoid);
  }

  /* ---------------- Remedies ---------------- */
  h1(`5. Remedies - ${report.tierLabel}`);
  h2("Beej Mantras");
  bullets(
    report.remedies.mantras.map((m) => {
      const roman = Object.entries(ROMAN_MANTRA).find(([k]) => m.title.startsWith(k));
      return `${m.title}: ${roman ? roman[1] : "Om Tryambakam Yajamahe Sugandhim Pushtivardhanam, Urvarukamiva Bandhanan Mrityor Mukshiya Maamritat"} (${m.count})`;
    }),
  );
  h2("Fasting (Vrat) Discipline");
  bullets(report.remedies.fasting);
  h2("Charity (Daan)");
  bullets(report.remedies.charity);

  if (report.remedies.rudraksha) {
    h1("6. Rudraksha Prescription");
    table(
      ["Mukhi", "Bead", "Benefit"],
      report.remedies.rudraksha.map((r) => [`${r.mukhi}`, r.name, r.benefit]),
      [18, 42, CW - 60],
    );
    bullets(report.remedies.rudraksha.map((r) => `${r.name}: ${r.wear}  Order: ${r.url}`));
  }
  if (report.remedies.yantra) {
    h2("Yantra Guidelines");
    bullets(report.remedies.yantra);
  }
  if (report.remedies.vastu) {
    h2("Vastu Directional Alignment");
    bullets(report.remedies.vastu);
  }

  if (report.remedies.doshas) {
    h1("7. Dosha Analysis & Parihar");
    table(
      ["Dosha", "Status", "Observation"],
      report.remedies.doshas.map((d) => [d.name, d.present ? "PRESENT" : "Not present", d.detail]),
      [44, 24, CW - 74],
    );
    bullets(report.remedies.doshas.map((d) => `${d.name} parihar: ${d.parihar}`));
  }
  if (report.remedies.lalKitab) {
    h1("8. Lal Kitab Remedy Checklist");
    para(
      "Perform each remedy for 43 continuous days without a break. If broken, restart the cycle from day one.",
    );
    bullets(report.remedies.lalKitab.map((r) => `[  ]  ${r}`));
  }
  if (report.remedies.energization) {
    h1("9. Custom Gemstone Energization Ritual");
    bullets(report.remedies.energization);
  }

  /* ---------------- Closing ---------------- */
  h1("Consultation & Certified Purchase");
  para(
    `This dossier is computed from your exact birth coordinates using the Lahiri ayanamsa. For a personal consultation, gemstone certification or energised delivery, contact Shree Dev Ratna.`,
  );
  bullets([
    `WhatsApp / Call: ${siteInfo.phone}`,
    `Email: ${siteInfo.emailSupport}`,
    `Store: ${siteInfo.address.line1}, ${siteInfo.address.line2}, ${siteInfo.address.city} ${siteInfo.address.pincode}`,
    `Shop online: https://${siteInfo.domain}`,
  ]);
  doc.setFont("times", "italic");
  doc.setFontSize(9);
  setColor(MUTED);
  need(10);
  doc.text(
    ascii(
      "Astrological guidance is traditional wisdom and not a substitute for medical, legal or financial advice.",
    ),
    PW / 2,
    y + 4,
    { align: "center" },
  );

  return doc;
}

function formatDob(iso: string): string {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

/* North Indian style diamond chart */
function drawChart(doc: jsPDF, report: Report, x: number, y: number, w: number) {
  const size = 86;
  const ox = x + (w - size) / 2;
  const oy = y;
  doc.setDrawColor(GOLD[0], GOLD[1], GOLD[2]);
  doc.setLineWidth(0.6);
  doc.setFillColor(250, 248, 242);
  doc.rect(ox, oy, size, size, "FD");
  doc.line(ox, oy, ox + size, oy + size);
  doc.line(ox + size, oy, ox, oy + size);
  doc.line(ox + size / 2, oy, ox + size, oy + size / 2);
  doc.line(ox + size, oy + size / 2, ox + size / 2, oy + size);
  doc.line(ox + size / 2, oy + size, ox, oy + size / 2);
  doc.line(ox, oy + size / 2, ox + size / 2, oy);

  const s = size;
  const pos: [number, number][] = [
    [0.5, 0.2], [0.27, 0.09], [0.09, 0.27], [0.2, 0.5], [0.09, 0.73], [0.27, 0.91],
    [0.5, 0.8], [0.73, 0.91], [0.91, 0.73], [0.8, 0.5], [0.91, 0.27], [0.73, 0.09],
  ];
  const lagnaIdx = report.kundli.planets.length
    ? (report.kundli.planets[0]!.signIndex - report.kundli.planets[0]!.house + 1 + 12) % 12
    : 0;

  pos.forEach((p, houseIdx) => {
    const cx = ox + p[0] * s;
    const cy = oy + p[1] * s;
    const here = report.kundli.planets.filter((pl) => pl.house === houseIdx + 1);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(6);
    doc.setTextColor(MUTED[0], MUTED[1], MUTED[2]);
    const top = cy - (here.length * 3.2) / 2 - 1;
    doc.text(`${((lagnaIdx + houseIdx) % 12) + 1}`, cx, top, { align: "center" });
    doc.setFontSize(6.5);
    doc.setTextColor(EMERALD[0], EMERALD[1], EMERALD[2]);
    here.forEach((pl, i) => {
      doc.text(
        `${pl.name.slice(0, 2)}${pl.retrograde && pl.key !== "Rahu" && pl.key !== "Ketu" ? "(R)" : ""}`,
        cx,
        top + 3.4 + i * 3.2,
        { align: "center" },
      );
    });
  });
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7);
  doc.setTextColor(NAVY[0], NAVY[1], NAVY[2]);
  doc.text(`Lagna: ${ascii(report.kundli.lagna)}`, ox, oy + size + 6);
  doc.text(`Rashi: ${ascii(report.kundli.rashi)}`, ox + size / 2 + 4, oy + size + 6);
}

function drawLoShu(doc: jsPDF, report: Report, x: number, y: number) {
  const cell = 17;
  const gridW = cell * 3;
  const ox = x + (CW - gridW) / 2;
  report.numerology.loShu.cells.forEach((c, i) => {
    const cx = ox + (i % 3) * cell;
    const cy = y + Math.floor(i / 3) * cell;
    doc.setDrawColor(GOLD[0], GOLD[1], GOLD[2]);
    doc.setLineWidth(0.4);
    if (c.count > 0) doc.setFillColor(238, 246, 241);
    else doc.setFillColor(248, 246, 240);
    doc.rect(cx, cy, cell, cell, "FD");
    doc.setFont("times", "bold");
    doc.setFontSize(13);
    if (c.count > 0) {
      doc.setTextColor(EMERALD[0], EMERALD[1], EMERALD[2]);
      doc.text(String(c.number).repeat(Math.min(c.count, 3)), cx + cell / 2, cy + cell / 2 + 2, {
        align: "center",
      });
    } else {
      doc.setTextColor(205, 205, 205);
      doc.text("-", cx + cell / 2, cy + cell / 2 + 2, { align: "center" });
    }
    doc.setFont("helvetica", "normal");
    doc.setFontSize(5.5);
    doc.setTextColor(MUTED[0], MUTED[1], MUTED[2]);
    doc.text(String(c.number), cx + 1.5, cy + 4);
  });
}

export function downloadReportPdf(report: Report, orderNo: string) {
  const doc = buildReportPdf(report, orderNo);
  doc.save(`ShreeDevRatna-${orderNo}-${report.input.name.replace(/\s+/g, "-")}.pdf`);
}

export function printReportPdf(report: Report, orderNo: string) {
  const doc = buildReportPdf(report, orderNo);
  doc.autoPrint();
  const url = doc.output("bloburl");
  window.open(url as unknown as string, "_blank");
}
