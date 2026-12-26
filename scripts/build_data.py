"""Build the data files for the Policy Window Monitor site (Chile).

Base run: weeks W1-W8 (8 Sep - 5 Nov 2026), coded under Protocol v0.3 and defined below.
Weekly runs: one JSON file per week in data/weekly/CL/ (e.g. 2026-W09.json), applied in order.
Each weekly file adds a week of problem/politics levels, coded items, proposed signals for review,
status updates, new topics, polls and calendar changes. See docs/WEEKLY_RUN.md.

Outputs (data/):
  chile-2026-11.json   full run data
  chile-2026-11.js     same data as window.PWM_DATA (for static loading)
  coded-items.csv      all coded items
  topics.csv           topic summary grid
"""
import csv, glob, json, os, sys

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data")
# The reviewers' back end (source logs, leads, review page) lives in its own repository, cloned next to this one:
#   camansil/policy-windows  (this repo, the public site)
#   camansil/back-end        (sources/<iso>.csv, leads/<ISO>/, data/<iso>.js written here)
# Override the location with the PWM_BACKEND environment variable.
BACKEND = os.environ.get("PWM_BACKEND") or os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "back-end")
if not os.path.isdir(os.path.join(BACKEND, "sources")):
    sys.exit(f"Back-end repository not found at {os.path.abspath(BACKEND)}: clone camansil/back-end next to policy-windows, or set PWM_BACKEND.")
os.makedirs(OUT, exist_ok=True)

WEEKS = [
    {"id": "W1", "label": "8–14 Sep", "start": "2026-09-08"},
    {"id": "W2", "label": "15–21 Sep", "start": "2026-09-15"},
    {"id": "W3", "label": "22–28 Sep", "start": "2026-09-22"},
    {"id": "W4", "label": "29 Sep–5 Oct", "start": "2026-09-29"},
    {"id": "W5", "label": "6–12 Oct", "start": "2026-10-06"},
    {"id": "W6", "label": "13–19 Oct", "start": "2026-10-13"},
    {"id": "W7", "label": "20–26 Oct", "start": "2026-10-20"},
    {"id": "W8", "label": "27 Oct–5 Nov", "start": "2026-10-27"},
]

def traj(spec):
    """spec: dict week-number -> (P, Po, Pol). Missing weeks = None (not observed)."""
    return [list(spec[i]) if i in spec else None for i in range(1, 9)]  # base run: W1-W8

def rng(a, b, v):
    return {i: v for i in range(a, b + 1)}

# status: open | opening | waiting | closing | closed | none
TOPICS = [
    dict(id="T01", name="Organised crime & Rules on the Use of Force (RUF)", short="Rules on Use of Force",
         ministry="Seguridad Pública", cap="12 Law & Crime", P=3, Po=2, Pol=3, status="closed",
         statusLabel="Closed (decision 7 Oct)", type="Political window", coupling="Doctrinal",
         opened="Politics, before the period", timing="Predictable (vote 7 Oct)", agenda="Decision → closed", conf="A",
         traj=traj({**rng(4, 4, (3, 2, 3)), 5: (3, 3, 3), **rng(6, 8, (3, 2, 3))}), openWeek=None, closeWeek=5,
         problem="Crime is the top problem in polls (CEP 57%), with sustained attention.",
         politics="Level 3 in W5, then 2 after the decision: the mixed-committee report was approved on 7 Oct (Cámara 111–23–5, Senate 29–15–1).",
         policy="Eight graduated rules, from police presence to lethal force. A bill from the previous government, adopted by this one.",
         frames="'Security as a precondition' vs proportionality and human rights. Partially converging.",
         brokers=[], entrepreneurs=["Martín Arrau (Minister of Security)", "Senator Cristián Vial"],
         changed="Sent to promulgation after three years in Congress. The debate now moves to implementation.",
         closing="Decision taken", reopen="Implementation controversy or a use-of-force incident"),
    dict(id="T02", name="Calles sin Violencia replaced by Plan FOCO", short="Calles sin Violencia → FOCO",
         ministry="Seguridad Pública", cap="12 Law & Crime", P=1, Po=3, Pol=2, status="open",
         statusLabel="Potential window", type="Political window", coupling="Doctrinal",
         opened="Politics, W4", timing="Predictable (budget deadline 30 Nov)", agenda="Decision", conf="B",
         traj=traj({**rng(4, 5, (2, 3, 2)), **rng(6, 8, (1, 3, 2))}), openWeek=4, closeWeek=None,
         problem="Level 2 in W4–W5, then 1 as attention faded. Problem broker: Carolina Tohá, who calls the programme central to reversing the rise in homicides.",
         politics="The 2027 budget replaces Calles sin Violencia with FOCO. Barrio Prioritario is cut 43.4%; the crime-prevention undersecretariat gets +2.9%.",
         policy="Two named alternatives compete. Undersecretary Pilar Giannini says FOCO has a stronger design and measurement; no evaluation of either is published.",
         frames="'Elimination' vs 'reformulation'. Not converging.",
         brokers=["Carolina Tohá"], entrepreneurs=["Pilar Giannini (Undersecretary)"],
         changed="Problem stream fell to level 1 in W6; the window stays open through politics and policy until the budget vote. The 2026 budget of the programme is reported as $26,017m (The Clinic) and $13,441m (El Mostrador).",
         closing=None, reopen=None),
    dict(id="T03", name="Migration: expulsions and detention", short="Migrant expulsions",
         ministry="Interior", cap="9 Immigration", P=1, Po=2, Pol=3, status="closing",
         statusLabel="Closing", type="Political window", coupling="Doctrinal",
         opened="Politics, W7", timing="Predictable (vote 20 Oct)", agenda="Decision → closing", conf="A",
         traj=traj({7: (2, 3, 3), 8: (1, 2, 3)}), openWeek=7, closeWeek=8,
         problem="Immigration concern fell to 13% (CEP). 1,468 expulsions since March (secondary source).",
         politics="Law dispatched on 20 Oct (Senate 37–0–1): home entry with a judicial order, re-entry ban raised from 3 to 5 years. Deputies rejected 60-day detention; the President publicly challenged them.",
         policy="Bill adopted. A separate bill to criminalise irregular entry is pending (stage not verified).",
         frames="Control and enforcement vs rights. Not assessed in detail.",
         brokers=[], entrepreneurs=["José García Ruminot (Segpres)"],
         changed="Expulsions decision taken; the detention reform failed.",
         closing="Decision taken; action failed (60-day detention)", reopen="Detention reform or irregular-entry offence revived"),
    dict(id="T04", name="Administrative sentence reductions ('caso Rabat')", short="Sentence reductions",
         ministry="Justicia y DDHH", cap="12 Law & Crime", P=3, Po=2, Pol=2, status="opening",
         statusLabel="Potential window", type="Problem window", coupling="Consequential",
         opened="Problem, W7", timing="Unpredictable (accusation Nov–Dec)", agenda="Governmental", conf="A",
         traj=traj({**rng(1, 6, (0, 0, 0)), **rng(7, 8, (3, 2, 2))}), openWeek=7, closeWeek=None,
         problem="Focusing event: 56 reductions for sexual offences against minors, plus reductions for crimes against humanity and for 115 foreign nationals convicted of drug offences. Cadem (27 Oct): 94% reject the reductions; 77% disapprove of the minister's handling.",
         politics="Undersecretary removed. The minister announced a bill on the Ley 19.856 system and possible revocations. The opposition confirmed a three-chapter constitutional accusation (28 Oct); UDI refused to back it (4 Nov).",
         policy="The minister advocates a named fix and has access to decision venues. No bill filed.",
         frames="'Illegitimate error' vs 'legal compliance'. Partially converging against the reductions.",
         brokers=["Jaime Gajardo", "Daniela Serrano", "Contraloría"], entrepreneurs=["Fernando Rabat (Minister of Justice)"],
         changed="The largest focusing event of the period. Presidential approval fell 7 points since the case began.",
         closing=None, reopen=None),
    dict(id="T05", name="Pension funds D and E losses", short="Pension fund losses",
         ministry="Trabajo y Previsión Social", cap="13 Social Welfare", P=2, Po=2, Pol=1, status="opening",
         statusLabel="Potential window (weak policy stream)", type="Problem window", coupling="Consequential",
         opened="Problem, W7", timing="Unpredictable", agenda="Governmental", conf="B",
         traj=traj({7: (3, 2, 1), 8: (2, 2, 1)}), openWeek=7, closeWeek=None,
         problem="The Superintendent told the Cámara Labour committee (26 Oct) derivative losses were about US$10.1bn at 30 Sep, easing to about US$7bn by 20 Oct. Fund E −7.56% and Fund D −4.73% year to date. Attention fading after October's rebound.",
         politics="Sanction process against 7 AFPs opened (20 Oct) and a committee session held. No executive bill.",
         policy="Compensation and duration limits are mentioned, but no actor meets the entrepreneur definition.",
         frames="Excessive portfolio duration (regulator) vs systemic failure of individual capitalisation. Not converging.",
         brokers=["Joaquín Cortez (Superintendent of Pensions)"], entrepreneurs=[],
         changed="Problem stream weakening in W8 as funds recovered.",
         closing=None, reopen=None),
    dict(id="T06", name="Employment recovery", short="Employment recovery",
         ministry="Trabajo y Previsión Social", cap="5 Labor", P=3, Po=2, Pol=2, status="opening",
         statusLabel="Potential window", type="Problem window", coupling="Consequential",
         opened="Problem, before the period", timing="Predictable (SENCE budget, 30 Nov)", agenda="Governmental", conf="B",
         traj=traj({**rng(1, 7, (2, 2, 2)), 8: (3, 2, 2)}), openWeek=1, closeWeek=None,
         problem="Unemployment 9.8% (Jul–Sep, INE), highest since 2021; over 1 million unemployed; women 10.5%. Manufacturing jobs −8.1%. Cadem: job-instability worry 71%.",
         politics="The executive frames Sala Cuna as an employment measure. The SENCE training budget was rejected in the mixed committee.",
         policy="No dedicated job-creation bill.",
         frames="Labour-market weakness. Converging.",
         brokers=["INE"], entrepreneurs=["Tomás Rau (Minister of Labour)"],
         changed="Problem stream rose to level 3 with the 29 Oct INE release.",
         closing=None, reopen=None),
    dict(id="T07", name="Sala Cuna Universal (Boletín 14.782-13)", short="Sala Cuna Universal",
         ministry="Trabajo / Mujer", cap="5 Labor", P=2, Po=3, Pol=3, status="open",
         statusLabel="Open window", type="Political window", coupling="Doctrinal (employment frame)",
         opened="Politics, before the period", timing="Predictable (target before Feb 2027)", agenda="Decision", conf="A",
         traj=traj(rng(1, 8, (2, 3, 3))), openWeek=1, closeWeek=None,
         problem="The minister frames female unemployment above 10% and the 20-female-worker threshold (Art. 203) as a hiring barrier.",
         politics="Senate passage 8 Sep; 'discusión inmediata' urgency 21 Sep; Cámara Labour committee approved it 13–0 (20 Oct) and in particular on 4 Nov, restoring financing (0.30% employer contribution offset by lower unemployment-insurance contributions). Next: Hacienda committee.",
         policy="Bill with a co-payment subsidy (50% for the most vulnerable 40%, 30% for the 41–60% band; regional source).",
         frames="Employment for women vs 'negocio' (opposition criticism of the co-payment).",
         brokers=[], entrepreneurs=["Tomás Rau (Minister of Labour)", "Fundación ChileMujeres"],
         changed="Financing restored in committee on 4 Nov; the bill moves to the Hacienda committee.",
         closing=None, reopen=None),
    dict(id="T08", name="Budget 2027 and fiscal consolidation", short="Budget 2027 & fiscal path",
         ministry="Hacienda / Dipres", cap="1 Macroeconomics", P=2, Po=3, Pol=3, status="open",
         statusLabel="Open window", type="Political window", coupling="Doctrinal",
         opened="Politics, W4", timing="Predictable (30 Nov)", agenda="Decision", conf="A",
         traj=traj(rng(4, 8, (2, 3, 3))), openWeek=4, closeWeek=None,
         problem="The Fiscal Council (CFA, 28 Oct) warns 2027 revenues may fall short and spending compatible with targets can grow only 0.5% a year, against 1.2% projected.",
         politics="Budget bill submitted 30 Sep (+1.5% spending). Mood mixed: 58% see spending as inefficient, but only 19% back cutting social programmes (Criteria).",
         policy="Government austerity path (structural balance −1.8% of GDP); restoration amendments; CFA calls for a fiscal-sustainability agreement.",
         frames="Fiscal responsibility vs protection of social spending. Not converging.",
         brokers=["Consejo Fiscal Autónomo (Paula Benavides)"], entrepreneurs=["Jorge Quiroz (Minister of Finance)"],
         changed="Mixed committee rejected Education, primary care and SENCE (5 Nov). Floor votes 9–11 and 17–19 Nov.",
         closing=None, reopen=None),
    dict(id="T09", name="Health budget: Ricarte Soto, immunisation, primary care", short="Health budget cuts",
         ministry="Salud", cap="3 Health", P=2, Po=3, Pol=2, status="open",
         statusLabel="Open window", type="Political window", coupling="Doctrinal, with problem counter-mobilisation",
         opened="Politics, W4", timing="Predictable (30 Nov)", agenda="Decision", conf="A",
         traj=traj(rng(4, 8, (2, 3, 2))), openWeek=4, closeWeek=None,
         problem="Senator Juan Luis Castro and health unions oppose the $28,000m Ricarte Soto cut and cuts to vaccines, primary care, mental health, dental and palliative care.",
         politics="An executive amendment supplemented Ricarte Soto. Health passed 13–11 in the mixed committee; the primary-care programme was rejected.",
         policy="Restore Ricarte Soto (partly done); raise primary-care per-capita funding without merging programmes; protect immunisation and mental health.",
         frames="Efficiency vs protection of guaranteed coverage. Not converging.",
         brokers=["Sen. Juan Luis Castro", "Health unions"], entrepreneurs=["Sen. Juan Luis Castro"],
         changed="Ricarte Soto partly restored; primary care rejected in committee.",
         closing=None, reopen=None),
    dict(id="T10", name="Surgical waiting lists", short="Surgical waiting lists",
         ministry="Salud", cap="3 Health", P=1, Po=1, Pol=1, status="none",
         statusLabel="No window (latent)", type="—", coupling="—", opened="—", timing="Unpredictable", agenda="—", conf="C",
         traj=traj({8: (1, 1, 1)}), openWeek=None, closeWeek=None,
         problem="Baseline record (Minsal, Q1 2026): 458,109 pending surgeries for 398,496 people, though the median wait fell 40 days. No new data in the period.",
         politics="No new government action found in the period.", policy="No entrepreneur found in the period.",
         frames="—", brokers=[], entrepreneurs=[], changed="Quiet in the period; next Minsal report could move it.",
         closing=None, reopen=None),
    dict(id="T11", name="Primary-care mental health", short="Mental health (primary care)",
         ministry="Salud", cap="3 Health", P=1, Po=2, Pol=1, status="none",
         statusLabel="No window", type="—", coupling="—", opened="—", timing="Predictable (30 Nov)", agenda="—", conf="C",
         traj=traj({8: (1, 2, 1)}), openWeek=None, closeWeek=None,
         problem="Raised only inside the health-budget debate.", politics="Budget line under discussion.",
         policy="Ideas mentioned, no entrepreneur.", frames="—", brokers=[], entrepreneurs=[],
         changed="Tied to the health budget vote.", closing=None, reopen=None),
    dict(id="T12", name="Specific excise tax on vapes", short="Vape excise tax",
         ministry="Hacienda / Salud", cap="3 Health", P=0, Po=1, Pol=2, status="waiting",
         statusLabel="Solution waiting for a window", type="—", coupling="—",
         opened="Policy first (June)", timing="Unpredictable (no bill)", agenda="—", conf="B",
         traj=traj(rng(6, 8, (0, 1, 2))), openWeek=None, closeWeek=None,
         problem="No Chilean problem signal in the period. (Colombian vape-tax news excluded.)",
         politics="Hacienda's precondition, the Reconstruction law, was met with Ley 21.850 on 17 Oct, but no bill was found.",
         policy="On 16 Jun Hacienda, with Health, said it is drafting a specific tax at rates somewhat below cigarettes; vapes now pay only 19% VAT. U. de Chile specialists back it.",
         frames="Youth health vs revenue.", brokers=[], entrepreneurs=["Jorge Quiroz (Minister of Finance)", "U. de Chile specialists"],
         changed="Precondition met on 17 Oct. Trigger to watch: Hacienda filing the bill.", closing=None, reopen=None),
    dict(id="T13", name="Tobacco contraband and Customs", short="Tobacco contraband",
         ministry="Hacienda", cap="12 Law & Crime", P=1, Po=2, Pol=3, status="closed",
         statusLabel="Closed (Ley 21.850); Customs budget pending", type="Political window", coupling="Doctrinal",
         opened="Background", timing="Predictable (30 Nov)", agenda="Decision", conf="C",
         traj=traj(rng(6, 8, (1, 2, 3))), openWeek=None, closeWeek=6,
         problem="Revenue gap from contraband estimated by the government at about US$505m.",
         politics="Ley 21.850 published 17 Oct; a 15.1% Customs budget cut is pending.",
         policy="Article 10 of the Reconstruction bill: tougher penalties, mandatory criminal complaints by Customs, vehicle seizure (whether kept in the final law: to verify). Sen. Miguel Becker's bill proposes up to 20 years (status not verified).",
         frames="Organised crime financing vs revenue.", brokers=[], entrepreneurs=["Sen. Miguel Becker"],
         changed="Decision taken on 17 Oct; contents to verify.", closing="Decision taken", reopen="Customs budget cut"),
    dict(id="T14", name="Education budget (SLEP, Yo Elijo Mi PC, Junji/Junaeb)", short="Education budget",
         ministry="Educación", cap="6 Education", P=2, Po=2, Pol=2, status="open",
         statusLabel="Open window (blocked in committee)", type="Political window", coupling="Doctrinal",
         opened="Politics, W4", timing="Predictable (30 Nov)", agenda="Decision", conf="B",
         traj=traj({**rng(4, 7, (2, 3, 2)), 8: (2, 2, 2)}), openWeek=4, closeWeek=None,
         problem="Programme feedback on SLEP teacher-hour cuts and the end of Yo Elijo Mi PC. Ximena Rubilar called on the President to explain.",
         politics="Fell from 3 to 2 after the mixed committee rejected the whole Education budget (5 Nov). The government signalled openness to changes.",
         policy="Restore Yo Elijo Mi PC, liceos bicentenario, learning assessment and SLEP staffing. Entrepreneur set is thin.",
         frames="Efficiency vs continuity of programmes.", brokers=["Ximena Rubilar"], entrepreneurs=["Opposition members of the mixed committee"],
         changed="Education budget rejected in committee on 5 Nov.", closing=None, reopen=None),
    dict(id="T15", name="CAE/FES student debt", short="CAE/FES student debt",
         ministry="Educación", cap="6 Education", P=1, Po=1, Pol=3, status="waiting",
         statusLabel="Solution waiting (stalled)", type="—", coupling="—", opened="Policy first (2025)",
         timing="Unpredictable", agenda="—", conf="C",
         traj=traj({8: (1, 1, 3)}), openWeek=None, closeWeek=None,
         problem="No new problem signal in the period.",
         politics="The previous government's bill has been in the Senate since August 2025 and stalled in January 2026. Senate Education chair Gustavo Sanhueza (UDI) has raised doubts. No urgency in the period.",
         policy="Bill in Congress.", frames="—", brokers=[], entrepreneurs=[],
         changed="Stalled.", closing=None, reopen=None),
    dict(id="T16", name="Tolls and electricity tariffs", short="Tolls & electricity",
         ministry="Obras Públicas / Energía", cap="10 Transportation / 8 Energy", P=1, Po=2, Pol=3, status="closing",
         statusLabel="Closing", type="Political window", coupling="Doctrinal",
         opened="Politics, W6", timing="Predictable (1 Jan 2027)", agenda="Decision → closing", conf="B",
         traj=traj(rng(6, 8, (1, 2, 3))), openWeek=6, closeWeek=8,
         problem="Cost of living concern; no specific new indicator.",
         politics="Announcement in W6: Autopista Central toll cut of 10–25% from January 2027 in exchange for a 20-month concession extension; lower electricity prices in 2027. Criteria: 44% oppose the concession mechanism vs 41% in favour.",
         policy="Adopted by government.", frames="Relief for households vs concession giveaway.", brokers=[], entrepreneurs=[],
         changed="Decision taken; takes effect 1 Jan 2027.", closing="Decision taken", reopen="Concession controversy"),
    dict(id="T17", name="Regional funding and Ley Cholito", short="Regional funding",
         ministry="Interior (Subdere)", cap="20 Government Operations", P=1, Po=3, Pol=3, status="closing",
         statusLabel="Closing (agreement 4 Nov)", type="Political window", coupling="Doctrinal",
         opened="Politics, W4", timing="Predictable (30 Nov)", agenda="Decision", conf="C",
         traj=traj(rng(4, 8, (1, 3, 3))), openWeek=4, closeWeek=8,
         problem="Ley Cholito (responsible pet ownership) line cut 86% ($3,634m to $514m).",
         politics="Minister of Finance celebrated an agreement with the regional governors on 4 Nov.",
         policy="Agreement reached.", frames="—", brokers=[], entrepreneurs=["Regional governors"],
         changed="Agreement reached; pending the floor vote.", closing="Decision taken (pending floor)", reopen="Floor reversal"),
    dict(id="T18", name="Storm emergency management", short="Storm response",
         ministry="Interior / Senapred", cap="15 Disasters", P=2, Po=1, Pol=0, status="none",
         statusLabel="No window", type="—", coupling="—", opened="—", timing="Unpredictable", agenda="—", conf="C",
         traj=traj({7: (2, 1, 0), 8: (2, 1, 0)}), openWeek=None, closeWeek=None,
         problem="Criteria (25 Oct): the government was the worst-evaluated institution for its storm response.",
         politics="No formal step.", policy="No idea in circulation.", frames="—", brokers=[], entrepreneurs=[],
         changed="Problem without politics or policy.", closing=None, reopen=None),
    dict(id="T19", name="'Coalición de las Américas'", short="Coalición de las Américas",
         ministry="Relaciones Exteriores", cap="19 International Affairs", P=0, Po=1, Pol=1, status="none",
         statusLabel="No window", type="—", coupling="—", opened="—", timing="Unpredictable", agenda="—", conf="C",
         traj=traj({7: (0, 1, 1), 8: (0, 1, 1)}), openWeek=None, closeWeek=None,
         problem="No problem signal.", politics="Presidential statement only.", policy="Idea mentioned.",
         frames="—", brokers=[], entrepreneurs=[], changed="Statement only.", closing=None, reopen=None),
    dict(id="T20", name="Targeting of social benefits", short="Social-benefit targeting",
         ministry="Desarrollo Social y Familia", cap="13 Social Welfare", P=0, Po=0, Pol=0, status="none",
         statusLabel="No signal found", type="—", coupling="—", opened="—", timing="—", agenda="—", conf="C",
         traj=traj({8: (0, 0, 0)}), openWeek=None, closeWeek=None,
         problem="No signal found in this run (not verified as absent).", politics="—", policy="—",
         frames="—", brokers=[], entrepreneurs=[], changed="—", closing=None, reopen=None),
]

POLICY_CHECKS = {
    "T07": dict(ideas=["Remove the Article 203 threshold", "Sala Cuna fund financed by a 0.30% employer contribution offset by lower unemployment-insurance contributions", "Co-payment subsidies", "Domestic workers covered from year 2"],
                entrepreneurs=["Tomás Rau (bill, urgency, testimony)", "ChileMujeres (0.30% proposal)", "Sen. Yasna Provoste (alternative financing)"],
                bills=["Boletín 14.782-13, second stage; Cámara Hacienda committee next"],
                evidence="Several systematic reviews exist", applicability="High",
                evidenceNote="Meta-analyses find more childcare raises maternal employment; Chilean primary studies on the Art. 203 mandate exist. Co-payment design: primary studies, no synthesis."),
    "T08": dict(ideas=["Government austerity path (−1.8% structural balance)", "Restoration amendments", "Broad fiscal-sustainability agreement (CFA)"],
                entrepreneurs=["Jorge Quiroz", "CFA (Paula Benavides)"], bills=["Ley de Presupuestos 2027"],
                evidence="Several systematic reviews exist", applicability="Medium",
                evidenceNote="Meta-analyses on fiscal rules and deficits. Which cuts do the least harm: no synthesis found."),
    "T09": dict(ideas=["Restore Ricarte Soto (partly done)", "Raise primary-care per-capita funding without merging programmes", "Protect immunisation and mental health"],
                entrepreneurs=["Sen. Juan Luis Castro", "Health unions"], bills=["Health budget (partida); primary care rejected"],
                evidence="Several systematic reviews exist", applicability="Medium–high",
                evidenceNote="Reviews on primary-care strengthening and immunisation uptake. Cuts to high-cost coverage: no synthesis found."),
    "T14": dict(ideas=["Restore Yo Elijo Mi PC", "Liceos bicentenario", "Learning assessment", "SLEP staffing"],
                entrepreneurs=["Opposition members of the mixed committee", "Ximena Rubilar"], bills=["Education budget (partida), rejected in committee"],
                evidence="Several systematic reviews exist", applicability="Medium",
                evidenceNote="Hardware-only programmes show small learning effects; pedagogy-linked software does better. SLEP staffing: no evidence found."),
    "T02": dict(ideas=["Keep the place-based Calles sin Violencia model", "Adopt Plan FOCO"],
                entrepreneurs=["Carolina Tohá", "Pilar Giannini"], bills=["Security budget (partida)"],
                evidence="Several systematic reviews exist", applicability="Medium",
                evidenceNote="Campbell reviews on hot-spots policing and focused deterrence show crime reductions. Neither plan has a published impact evaluation; one released before 30 Nov could discriminate between them."),
    "T04": dict(ideas=["Reform the Ley 19.856 application system", "Revoke reductions", "Eliminate pardons", "Exclude sexual crimes against minors and crimes against humanity"],
                entrepreneurs=["Fernando Rabat"], bills=["Announced, not filed"],
                evidence="No evidence found", applicability="Low–medium",
                evidenceNote="No synthesis on administrative sentence-reduction regimes; reviews exist on sex-offender treatment and recidivism. No evidence-based alternative in this window."),
    "T05": dict(ideas=["Duration and derivative limits", "Compensation", "Faster move to generational funds"],
                entrepreneurs=["None qualify"], bills=["None"],
                evidence="Primary studies, no synthesis", applicability="Medium",
                evidenceNote="Primary studies on default and life-cycle funds; no synthesis on derivative-risk limits; no evidence found on compensation. This window lacks a viable alternative."),
    "T06": dict(ideas=["Sala Cuna (as employment measure)", "SENCE training (rejected in committee)"],
                entrepreneurs=["Tomás Rau"], bills=["No dedicated job-creation bill"],
                evidence="Several systematic reviews exist", applicability="Medium–high",
                evidenceNote="Meta-analyses of active labour-market programmes. No hiring subsidy proposed."),
    "T12": dict(ideas=["Specific vape tax set below cigarette rates"],
                entrepreneurs=["Jorge Quiroz", "U. de Chile specialists"], bills=["None filed"],
                evidence="Several systematic reviews exist", applicability="Medium",
                evidenceNote="IARC Handbook vol. 14: sufficient evidence that tobacco taxes prevent initiation and uptake among young people. Trigger: Hacienda filing the bill."),
}

CALENDAR = [
    dict(date="2026-11-06", end=None, label="Comité político", short="Comité político", lane="Cabinet", topic=None),
    dict(date="2026-11-09", end="2026-11-11", label="Cámara floor vote", short="Cámara", lane="Budget 2027", topic="T08"),
    dict(date="2026-11-17", end="2026-11-19", label="Senate floor vote", short="Senate", lane="Budget 2027", topic="T08"),
    dict(date="2026-11-23", end=None, label="Third stage (approx.)", short="3rd stage", lane="Budget 2027", topic="T08"),
    dict(date="2026-11-30", end=None, label="Budget deadline", short="Deadline", lane="Budget 2027", topic="T08", key=True),
    dict(date="2026-11-10", end="2026-12-20", label="Constitutional accusation (filing and vote)", short="Accusation filing and vote", lane="Sentence reductions", topic="T04"),
    dict(date="2026-11-10", end="2027-01-31", label="Hacienda committee and floor; target before Feb", short="Hacienda committee, floor", lane="Sala Cuna", topic="T07"),
    dict(date="2027-01-01", end=None, label="Toll cut takes effect", short="Toll cut in force", lane="Tolls", topic="T16"),
    dict(date="2026-11-27", end=None, label="INE unemployment release (approx.)", short="INE", lane="Employment", topic="T06"),
    dict(date="2026-12-30", end=None, label="INE unemployment release (approx.)", short="INE", lane="Employment", topic="T06"),
]

APPROVAL = [
    dict(poll="Cadem", date="2026-10-04", approve=32, disapprove=63),
    dict(poll="Cadem", date="2026-10-18", approve=30, disapprove=65),
    dict(poll="Cadem", date="2026-10-25", approve=29, disapprove=66),
    dict(poll="Cadem", date="2026-11-01", approve=26, disapprove=69),
    dict(poll="Criteria", date="2026-10-11", approve=27, disapprove=64),
    dict(poll="Criteria", date="2026-10-18", approve=28, disapprove=60),
    dict(poll="Criteria", date="2026-10-25", approve=27, disapprove=64),
]

U = {
 "D01": "https://www.theclinic.cl/2026/09/08/proyecto-sala-cuna-se-aprueba-en-primer-tramite-tras-anos-en-el-congreso-pero-se-cae-formula-de-financiamiento/",
 "D18": "https://www.biobiochile.cl/noticias/nacional/chile/2026/10/20/congreso-despacha-ley-que-permite-a-la-pdi-entrar-a-domicilios-para-ejecutar-expulsiones-de-migrantes.shtml",
 "D26": "https://www.t13.cl/noticia/politica/cadem-jose-antonio-kast-cae-bajo-30-aprobacion-por-primera-vez-desaprobacion-ll-25-10-2026",
 "D48": "https://miradasurtv.cl/cadem-aprobacion-de-kast-cae-al-veintiseis-por-ciento-en-octubre/",
 "D56": "https://www.biobiochile.cl/noticias/nacional/chile/2026/11/05/presupuesto-2027-en-aprietos-rechazan-partida-de-educacion-y-capitulos-clave-de-interior-y-cultura.shtml",
}

# id, date, source, type, url, topic, stream, concept, actor, dir, strength, note
ITEMS = [
 ("D01","2026-09-08","The Clinic","News",U["D01"],"T07","Politics","Vote, one chamber","Senate",1,3,"Passed in particular; financing formula falls"),
 ("D02","2026-09-09","Radio U. de Chile","News","https://radio.uchile.cl/2026/09/09/senado-aprobo-proyecto-de-sala-cuna-universal-y-lo-despacho-a-la-camara/","T07","Politics","Vote","Senate",-1,2,"0.35% contribution fails quorum; co-payment kept"),
 ("D03","2026-09-08","The Clinic","News",U["D01"],"T07","Policy","Frame","Yasna Provoste, DC senator",0,2,"Opposes using unemployment insurance"),
 ("D04","2026-09-21","Radio Gennesis","News","https://www.radiogennesis.cl/2026/09/21/gobierno-pone-en-discusion-inmediata-sala-cuna-universal-y-defiende-que-no-se-afectara-el-fondo-de-cesantia/","T07","Politics","Urgency (discusión inmediata)","José García Ruminot, Segpres",1,3,"Maximum urgency in the Cámara"),
 ("D05","2026-10-06","La Tercera","News","https://www.latercera.com/nacional/noticia/comision-de-trabajo-fija-para-el-20-de-octubre-votacion-en-general-del-proyecto-de-sala-cuna/","T07","Politics","Committee","José Carlos Meza, committee chair",1,2,"Vote set for 20 Oct"),
 ("D06","2026-10-20","Diario Financiero","News","https://www.df.cl/economia-y-politica/laboral-personas/sala-cuna-universal-comision-del-trabajo-de-la-camara-aprueba-idea-de","T07","Politics","Vote","Cámara Labour committee",1,3,"Approved 13–0"),
 ("D07","2026-10-20","Ministerio del Trabajo","Executive document","https://www.mintrab.gob.cl/ministro-tomas-rau-destaca-unanimidad-en-avance-de-proyecto-de-sala-cuna-universal/","T07","Policy","Idea adopted","Tomás Rau",1,3,"Amendments; target before February"),
 ("D08","2026-10-29","BioBioChile","News","https://www.biobiochile.cl/noticias/nacional/chile/2026/10/29/sala-cuna-universal-en-horas-clave-aporte-de-empleadores-tensiona-acuerdo-entre-gobierno-y-oposicion.shtml","T07","Politics","Organised forces","Ximena Ossandón, RN",0,2,"Employer contribution strains the deal"),
 ("D09","2026-10","La Tercera","Think tank","https://www.latercera.com/red-activa/noticia/chilemujeres-propone-a-la-camara-ajustes-para-aprobar-sala-cuna-sin-nuevas-cargas-para-los-empleadores/","T07","Policy","Entrepreneur","Fundación ChileMujeres",1,2,"Proposes a 0.30% contribution"),
 ("D10","2026-11-04","Cooperativa","News","https://www.cooperativa.cl/noticias/pais/politica/camara-baja/sala-cuna-logro-importante-avance-en-la-camara-comision-destrabo-nudo/2026-11-04/215339.html","T07","Politics","Vote","Cámara Labour committee",1,3,"0.30% restored; to Hacienda committee"),
 ("D11","2026-11-04","BioBioChile","News","https://www.biobiochile.cl/noticias/nacional/chile/2026/11/04/sala-cuna-supera-valla-en-la-camara-gobierno-celebra-avance-mientras-oposicion-acusa-negocio.shtml","T07","Policy","Competing frame","Opposition",-1,1,"'Negocio' frame"),
 ("D12","","Ministerio del Trabajo","Executive document","https://www.mintrab.gob.cl/sala-cuna-universal/","T07","Problem","Frame","Ministerio del Trabajo",1,2,"Female unemployment above 10%"),
 ("D13","2026-10-07","La Tribuna","News","https://www.latribuna.cl/politica/2026/10/07/senado-aprueba-las-reglas-de-uso-de-la-fuerza-y-el-proyecto-queda-listo-para-convertirse-en-ley.html","T01","Politics","Vote","Martín Arrau",1,3,"RUF passed 29–15–1"),
 ("D14","2026-10-07","Radio U. de Chile","News","https://radio.uchile.cl/2026/10/07/senado-despacha-a-ley-las-reglas-del-uso-de-la-fuerza-pese-a-criticas-opositoras-por-no-incluir-la-proporcionalidad/","T01","Policy","Competing frame","Juan Luis Castro, PS",0,2,"Cámara 111–23–5; proportionality critique"),
 ("D15","2026-10-07","El Diario Santiago","News","https://eldiariosantiago.cl/2026/10/07/kast-aprobacion-reglas-uso-fuerza-ruf/","T01","Politics","Government intention","President Kast",1,2,"Celebrates; bill from previous government"),
 ("D16","2026-10-08","T13","News","https://www.t13.cl/noticia/nacional/proyecto-quedo-listo-para-ser-ley-cuales-son-las-ocho-reglas-del-uso-fuerza-ruf-8-10-2026","T01","Policy","Bill with specific intervention","Congress",1,3,"Eight graduated rules"),
 ("D17","2026-06-10","Diario Financiero","Poll","https://www.df.cl/economia-y-politica/pais/encuesta-cep-kast-inicia-gobierno-con-desaprobacion-de-52-y-la-deuda","Cross-cutting","Problem","Salience","CEP",1,3,"Crime 57%, health 42% as priorities"),
 ("D18","2026-10-20","BioBioChile","News",U["D18"],"T03","Politics","Passage","Congress",1,3,"Home entry with judicial order"),
 ("D19","2026-10-21","Pauta","News","https://www.pauta.cl/actualidad/2026/10/21/congreso-despacha-proyecto-que-agiliza-expulsiones-y-eleva-a-cinco-anos-la-prohibicion-de-reingreso.html","T03","Policy","Bill with specific intervention","Senate",1,3,"37–0–1; re-entry ban 3→5 years"),
 ("D20","2026-10-20","Cooperativa","News","https://www.cooperativa.cl/noticias/pais/poblacion/inmigrantes/congreso-despacho-a-ley-el-proyecto-que-agiliza-expulsiones/2026-10-20/232214.html","T03","Politics","Government intention","García Ruminot; Longton",1,2,"Promulgation soon"),
 ("D21","2026-10-20","BioBioChile","News",U["D18"],"T03","Politics","Vote (blocking)","President Kast vs deputies",-1,2,"60-day detention rejected"),
 ("D22","2026-10-24","BioBioChile","News","https://www.biobiochile.cl/noticias/internacional/america-latina/2026/10/24/chile-endurece-el-control-migratorio-y-peru-mira-las-cifras-reales-de-las-expulsiones-de-kast.shtml","T03","Problem","Indicator","Undersecretariat of the Interior",0,1,"1,468 expulsions"),
 ("D23","2026-06-10","La Tercera","Poll","https://www.latercera.com/politica/noticia/primera-medicion-del-cep-a-kast-34-aprueba-su-gestion-y-39-tiene-poca-confianza-en-que-cumpla-sus-promesas/","T03","Problem","Salience","CEP",-1,2,"Immigration concern 21→13%"),
 ("D24","2026-10-23","T13","News","https://www.t13.cl/noticia/politica/ministro-rabat-reacciona-eventual-acusacion-constitucional-por-rebaja-condenas-23-10-2026","T04","Problem","Focusing event","Fernando Rabat",1,3,"56 reductions"),
 ("D25","2026-10-25","Radio U. de Chile (TVN Estado Nacional)","Talk show","https://radio.uchile.cl/2026/10/25/ministro-rabat-defiende-decretos-de-rebaja-de-condenas-y-descarta-renunciar-espero-acompanar-al-presidente-sus-4-anos-de-mandato/","T04","Policy","Entrepreneur","Fernando Rabat",1,2,"Announces bill; revocation"),
 ("D26","2026-10-25","T13","Poll",U["D26"],"T04","Problem","Salience","Cadem",1,3,"92% reject reductions"),
 ("D27","2026-10-26","Cadem","Poll","https://cadem.cl/plaza-publica/","T04","Politics","National mood","Cadem",-1,3,"77% disapprove of the minister"),
 ("D28","2026-10-19","Paislobo (secondary)","Poll","https://www.paislobo.cl/2026/10/encuesta-cadem-aprobacion-de-jose.html","T04","Policy","Idea mentioned","Cadem",1,1,"60% back ending pardons"),
 ("D29","2026-10-28","Diario Concepción","News","https://www.diarioconcepcion.cl/politica/2026/10/28/oposicion-acusacion-constitucional-ministro-rabat.html","T04","Politics","Organised forces","Opposition",1,2,"Accusation confirmed"),
 ("D30","2026-10-28","Sabes (secondary)","News","https://sabes.cl/2026/10/28/oposicion-confirma-acusacion-constitucional-contra-el-ministro-fernando-rabat-tras-rebaja-de-penas-a-condenados-por-delitos-sexuales","T04","Problem","Problem broker","Daniela Serrano, PC",1,2,"Minister left without answers"),
 ("D31","2026-10-30","Infobae / EFE","News","https://www.infobae.com/america/agencias/2026/10/30/kast-remueve-al-subsecretario-de-justicia-en-medio-de-polemica-liberacion-de-pederastas/","T04","Politics","Event within government","Silva replaced by Soto",0,3,"Undersecretary removed"),
 ("D32","2026-10-31","La Tercera","News","https://www.latercera.com/nacional/noticia/gobierno-de-kast-suma-59-salidas-de-autoridades-tras-remocion-de-subsecretario-silva/","Cross-cutting","Politics","Event within government","Executive",-1,2,"59 senior departures"),
 ("D33","2026-11-04","Meganoticias","News","https://www.meganoticias.cl/nacional/535587-udi-se-desmarca-acusacion-constitucional-ministro-rabat-rebajas-condenas-04-11-2026.html","T04","Politics","Coalition behaviour","UDI",-1,3,"Refuses to back the accusation"),
 ("D34","2026-11-05","El Desconcierto","News","https://eldesconcierto.cl/actualidad/ac-contra-rabat-tiene-3-capitulos-oposicion-aborda-beneficios-115-extranjeros-condenados-delitos-droga-n5463806","T04","Problem","Indicator change","Opposition",1,2,"Three chapters; 115 foreign nationals"),
 ("D35","2026-11-05","Canal 9","News","https://www.canal9.cl/episodios/2026/11/05/rebajas-a-pederastas-oposicion-estrecha-filas-y-detalla-ofensiva-constitucional-contra-ministro-rabat","T04","Problem","Problem broker","Jaime Gajardo",1,2,"Legal arguments"),
 ("D36","2026-11-05","Emol","News","https://www.emol.com/noticias/Nacional/2026/11/05/1216242/kast-cambio-gabinete-colectividades-politicas.html","Cross-cutting","Politics","Government intention","President Kast",0,2,"No cabinet change"),
 ("D37","2026-11-04","Diario Financiero","News","https://www.df.cl/economia-y-politica/politica/cambio-de-gabinete-kast-convoca-al-comite-politico-el-viernes-a-su","Cross-cutting","Politics","Event within government","Gonzalo Arenas",0,1,"Comité político on 6 Nov"),
 ("D38","2026-10-17","Diario Concepción","News","https://www.diarioconcepcion.cl/economia/2026/10/17/afp-fondos-generacionales-perdidas-jubilacion.html","T05","Problem","Indicator","Superintendencia de Pensiones",1,2,"Fund D −2.29%, E −5.75% (Jan–Aug)"),
 ("D39","2026-10-26","El Clarín","News","https://www.elclarin.cl/2026/10/26/aumentan-perdidas-fondo-pensiones/","T05","Problem","Problem broker","Joaquín Cortez",1,3,"Losses above US$10bn"),
 ("D40","2026-10-22","CNN Chile","News","https://www.cnnchile.com/negocios/afp-cuprum-caida-fondo-e-ahorros-pension/","T05","Politics","Regulator action","Superintendencia de Pensiones",1,2,"Sanction process against 7 AFPs (date approx.)"),
 ("D41","2026-11-03","Cooperativa","News","https://www.cooperativa.cl/noticias/economia/sistema-previsional/fondo-e-repunto-en-octubre-pero-acumula-caida-de-7-56/2026-11-03/114715.html","T05","Problem","Indicator easing","Pedro Pizarro",-1,2,"Fund E +3.16% in Oct; −7.56% year to date"),
 ("D42","2026-11","Diario Financiero","News","https://www.df.cl/mercados/pensiones/cortez-y-caida-del-fondo-e-se-configuraron-carteras-con-duraciones","T05","Problem","Frame","Joaquín Cortez",0,2,"Duration, not derivatives"),
 ("D43","2026-10-21","El Clarín","Opinion","https://www.elclarin.cl/2026/10/21/cuando-las-pensiones-de-chile-pierden-en-wall-street-ganan-bancos-y-el-mercurio-cantinflea/","T05","Problem","Competing frame","Columnist",0,1,"US$7.7bn (Bloomberg, secondary)"),
 ("D44","2026-10-29","INE","Official statistics","https://www.ine.gob.cl/sala-de-prensa/prensa/general/noticia/2026/10/29/la-tasa-de-desocupaci%C3%B3n-nacional-fue-9-8-en-el-trimestre-julio-septiembre-de-2026","T06","Problem","Indicator","INE",1,3,"Unemployment 9.8%, +1.3 pp"),
 ("D45","2026-10-29","INE Bulletin 336","Official statistics","https://www.ine.gob.cl/docs/default-source/ocupacion-y-desocupacion/boletines/2026/nacional/ene-nacional-336.pdf","T06","Problem","Indicator","INE",1,2,"Manufacturing −8.1%, ICT −20.8%"),
 ("D46","2026-10-29","Emol","News","https://www.emol.com/noticias/Economia/2026/10/29/1215510/desempleo-en-chile-ine.html","T06","Problem","Frame","Emol",1,2,"Highest since 2021; −102,875 jobs"),
 ("D47","2026-10-29","T13","News","https://www.t13.cl/noticia/nacional/tasa-desempleo-chile-llega-9-8-trimestre-julio-septiembre-2026-29-10-2026","T06","Problem","Salience","INE",1,2,"Over 1 million unemployed"),
 ("D48","2026-11-01","MiradaSur TV (secondary)","Poll",U["D48"],"T06","Politics","National mood","Cadem",1,3,"Job-instability worry 71%"),
 ("D49","2026-11-04","BioBioChile","Poll","https://www.biobiochile.cl/noticias/nacional/chile/2026/11/04/la-economia-desplaza-a-delincuencia-en-chile-61-preve-un-pais-peor-en-un-ano-y-solo-29-ve-progreso.shtml","T06","Problem","Salience","Feedback Research",1,2,"Economy 61% overtakes crime 59%"),
 ("D50","2026-11-06","La Tercera","News","https://www.latercera.com/pulso/noticia/presupuesto-2027-comision-mixta-rechaza-recursos-de-educacion-y-el-gobierno-se-abriria-a-realizar-cambios/","T14","Politics","Vote (blocking)","Mixed budget committee",-1,3,"Education, SENCE and primary care rejected"),
 ("D51","2026-09-30","Nuevo Ciclo Político (secondary)","News","https://nuevociclopolitico.cl/informativo/presupuesto-2027-chile-ley/","T08","Politics","Budget tool","Executive",1,3,"Budget submitted; +1.5%"),
 ("D52","2026-10-28","BioBioChile","News","https://www.biobiochile.cl/noticias/economia/actualidad-economica/2026/10/28/cfa-advierte-que-los-ingresos-fiscales-de-2027-podrian-quedarse-cortos-y-alerta-sobre-nivel-de-deuda.shtml","T08","Problem","Problem broker","Consejo Fiscal Autónomo",1,3,"Revenue risk"),
 ("D53","2026-10-28","La Tercera","News","https://www.latercera.com/pulso/noticia/cfa-valora-cumplimiento-de-fiscal-este-ano-pero-ve-riesgos-en-proyeccion-de-ingresos-del-gobierno-para-2027/","T08","Problem","Report","Paula Benavides",1,2,"0.5% vs 1.2% spending growth"),
 ("D54","2026-09/10","La Tercera","News","https://www.latercera.com/pulso/noticia/cfa-advierte-desafios-para-cumplimiento-en-la-meta-de-deuda-de-fiscal/","T08","Problem","Report","Consejo Fiscal Autónomo",1,2,"Debt above 45% likely"),
 ("D55","2026-10-11","Emol","Poll","https://www.emol.com/noticias/Nacional/2026/10/11/1213867/encuesta-criteria-aprobacion-presidencial.html","T08","Politics","National mood","Criteria",0,2,"58% see spending as inefficient"),
 ("D56","2026-11-05","BioBioChile","News",U["D56"],"T14","Politics","Vote (blocking)","Mixed budget committee",-1,3,"Education budget rejected"),
 ("D57","2026-10-04","El Universal Chile (secondary)","Poll","https://eluniversal.cl/2026/10/04/cadem-aprobacion-de-kast-baja-a-32-y-la-desaprobacion-llega-a-63/","Cross-cutting","Politics","National mood","Cadem",-1,2,"Approval 32%, disapproval 63%"),
 ("D58","2026-11-03","La Nación","News","https://www.lanacion.cl/senadores-y-gremios-rechazan-recortes-en-salud-del-presupuesto-2027/","T09","Problem","Problem broker","Juan Luis Castro",1,3,"Ricarte Soto cut of $28,000m"),
 ("D59","2026-11-03","Puranoticia","News","https://puranoticia.pnt.cl/nacional/parlamentarios-y-gremios-rechazan-recortes-en-salud-en-presupuesto-2027-y","T11","Problem","Feedback","Castro; health unions",1,2,"Mental health and dental cuts"),
 ("D60","2026-11-04","CNN Chile","News","https://www.cnnchile.com/pais/presupuesto-2027-comision-aprobo-suplementar-recursos-para-ley-ricarte-soto-y-propuesta-para-aumentar-presupuesto-del-servel/","T09","Politics","Budget amendment","Executive",1,3,"Ricarte Soto supplemented"),
 ("D61","2026-11-05","Radio Agricultura","News","https://www.radioagricultura.cl/noticias/politica/presupuesto-2027-avanza-en-el-congreso-aprueban-recursos-para-salud-defensa-hacienda-y-economia_20261105/","T09","Politics","Vote","Mixed budget committee",0,3,"Health 13–11; primary care rejected"),
 ("D62","2026-11-04","La Tercera","News","https://www.latercera.com/pulso/noticia/comision-mixta-avanza-en-la-discusion-del-presupuesto-2027/","T09","Policy","Idea mentioned","Juan Luis Castro",0,2,"Per-capita rise via programme merger"),
 ("D63","2026-Q1","24 Horas","News","https://www.24horas.cl/informe-especial/data/zoom-a-la-lista-de-espera-record-de-cirugias","T10","Problem","Record indicator","Minsal",1,2,"458,109 pending surgeries"),
 ("D64","2026","Minsal","Official statistics","https://www.minsal.cl/eje-tiempos-de-espera/","T10","Problem","Report","Minsal",0,1,"Glosa 06, Q1 report"),
 ("D65","2026-05-24","T13","Poll","https://www.t13.cl/amp/noticia/politica/encuesta-criteria-revela-caida-expectativas-economicas-seguridad-24-5-2026","T10","Problem","Salience","Criteria",1,1,"Health concern rising"),
 ("D66","2026-06-16","Diario Financiero","News","https://www.df.cl/economia-y-politica/df-tax/hacienda-busca-aplicar-impuesto-especifico-a-los-vapeadores-e-igualar-su","T12","Policy","Idea mentioned","Jorge Quiroz",1,2,"Vape tax being drafted"),
 ("D67","2026-06-29","Radio U. de Chile","Academic","https://radio.uchile.cl/2026/06/29/vapeadores-especialistas-u-de-chile-advierten-que-aplicar-impuestos-a-estos-dispositivos-es-necesario-para-proteger-a-adolescentes/","T12","Policy","Entrepreneur","U. de Chile specialists",1,2,"Tax to protect adolescents"),
 ("D68","2026-10-17","Emol","News","https://www.emol.com/noticias/Nacional/2026/10/17/1214405/ley-reconstruccion-diario-oficial-medidas.html","T12","Politics","Precondition met","Executive",1,2,"Ley 21.850 published"),
 ("D69","2026-04-22","Emol","News","https://www.emol.com/noticias/Nacional/2026/04/22/1197929/detalles-proyecto-ley-reconstruccion-kast.html","T13","Policy","Bill with specific intervention","Executive",1,2,"Article 10 on contraband"),
 ("D70","2026-06-06","Araucanía Noticias","News","https://araucanianoticias.cl/2026/becker-impulsa-dura-ofensiva-contra-el-contrabando-de-cigarrillos-proyecto-eleva-penas-hasta-20-anos-y-apunta-al-financiamiento-del-crimen-organizado/0606308465","T13","Policy","Bill (member's motion)","Miguel Becker",1,1,"Penalties up to 20 years"),
 ("D71","2026-10-05","El Dínamo","News","https://www.eldinamo.cl/pais/2026/10/05/presupuesto-2027-quiroz-sentencia-el-fin-de-calles-sin-violencia-tras-cortar-su-financiamiento/","T02","Politics","Budget tool","Jorge Quiroz",-1,3,"Calles sin Violencia ended; Ley Cholito −86%"),
 ("D72","2026-10-05","The Clinic","News","https://www.theclinic.cl/2026/10/05/fin-al-plan-calles-sin-violencia-presupuesto-2027-en-seguridad-no-considera-recursos-para-emblematica-politica-de-gabriel-boric/","T02","Politics","Budget tool","Undersecretariat of Security",-1,3,"$26,017m; Barrio Prioritario −43.4%"),
 ("D73","2026-10-06","El Mostrador","News","https://www.elmostrador.cl/noticias/pais/2026/10/06/pese-a-que-kast-prometio-seguridad-presupuesto-2027-de-quiroz-elimino-plan-calles-sin-violencia/","T02","Problem","Problem broker","Carolina Tohá",1,2,"Homicide reversal; $13,441m"),
 ("D74","2026-10-06","El Dínamo","News","https://www.eldinamo.cl/politica/2026/10/06/gobierno-niega-fin-de-plan-calles-sin-violencia-no-se-ha-recortado-ningun-peso-fue-reformulado/","T02","Policy","Entrepreneur","Pilar Giannini",1,2,"'Reformulated as FOCO'"),
 ("D75","2026-10-07","El Ciudadano","News","https://www.elciudadano.com/politica/presupuesto-2027-borra-calles-sin-violencia-y-traslada-recursos-al-plan-foco-toha-apunta-a-marketing-politico/10/07/","T02","Problem","Competing frame","Carolina Tohá",-1,1,"'Marketing' frame"),
 ("D76","2026-10-18","El Dínamo","Poll","https://www.eldinamo.cl/politica/2026/10/18/encuesta-criteria-kast-alcanza-un-28-de-aprobacion-y-su-desaprobacion-cae-a-60/","T16","Politics","National mood","Criteria",0,2,"44% oppose vs 41% support the concession mechanism"),
 ("D77","2026-10-19","Sabes (secondary)","Poll","https://sabes.cl/2026/10/19/encuesta-cadem-kast-cae-al-30-de-aprobacion-y-la-desaprobacion-llega-al-65","T16","Policy","Idea adopted","Executive",1,3,"Toll cut of 10–25%"),
 ("D78","2026-10-25","Emol","Poll","https://www.emol.com/noticias/Nacional/2026/10/25/1215116/encuesta-criteria-25-octubre-2026.html","T18","Problem","Feedback","Criteria",1,2,"Government worst rated on storms"),
 ("D79","2026-10-25","T13","News",U["D26"],"T19","Politics","Government intention","President Kast",0,1,"Coalición de las Américas"),
 ("D80","2026-11-04","BioBioChile","News",U["D56"],"T17","Politics","Agreement","Quiroz; regional governors",1,2,"Agreement with governors"),
 ("D81","2026-11-02","Radio Polar (secondary)","Poll","https://www.radiopolar.com/cadem-aprobacion-kast-cae-26-alcanza-nivel-crisis-rebaja-condenas","Cross-cutting","Politics","National mood","Cadem",-1,3,"Approval 26%, disapproval 69%"),
 ("D82","2026-10-26","Pauta","Poll","https://www.pauta.cl/actualidad/2026/10/26/cadem-aprobacion-de-kast-cae-por-primera-vez-bajo-el-30-y-desaprobacion-llega-al-66.html","Cross-cutting","Politics","National mood","Cadem",-1,2,"Approval 33→29%"),
 ("D83","2026-10-11","BioBioChile","Poll","https://www.biobiochile.cl/noticias/nacional/chile/2026/10/11/criteria-aprobacion-de-kast-cae-al-27-y-82-afirma-que-gobierno-esta-bajo-sus-expectativas.shtml","Cross-cutting","Politics","National mood","Criteria",-1,2,"82% say government below expectations"),
 ("D84","2026-07-08","Ministerio del Trabajo","Executive document","https://www.mintrab.gob.cl/comision-de-educacion-del-senado-aprueba-proyecto-de-sala-cuna-universal/","T07","Politics","Committee","Tomás Rau",1,2,"Senate Education committee approval"),
 ("D85","2026-08-12","Puranoticia","News","https://puranoticia.pnt.cl/nacional/comision-de-hacienda-del-senado-aprueba-y-despacha-proyecto-de-sala-cuna","T07","Politics","Committee","Senate Hacienda committee",1,2,"0.35% approved"),
 ("D86","2026-01-25","Radio U. de Chile","News","https://radio.uchile.cl/2026/01/25/fin-del-cae-en-suspenso-fes-sigue-en-el-senado-sin-certezas-de-convertirse-en-ley/","T15","Politics","Stalled","Senate Education committee",-1,1,"FES stalled"),
 ("D87","","CNN Chile","News","https://www.cnnchile.com/pais/senadores-seminario-proyecto-fes-financiamiento-educacion-superior/","T15","Politics","Committee","Gustavo Sanhueza",0,1,"Doubts on debt relief"),
 ("D88","2026-11-02","INE","Official statistics","https://www.ine.gob.cl/estadisticas-por-tema/mercado-laboral/ocupacion-y-desocupacion","T06","Problem","Indicator","INE",0,1,"Foreigners' unemployment 7.0%; informality 26.4%"),
 ("D89","2026-11-01","MiradaSur TV (secondary)","News",U["D48"],"T16","Politics","Organised interests","Truckers",-1,1,"San Antonio port blockade"),
]


CONTEXT = dict(
    executive="President José Antonio Kast (Partido Republicano), in office since 11 March 2026.",
    approvalNote="Cadem monthly averages: September 35%, October 30%. Approval fell below 30% in W7 and reached 26% on 1 Nov, the lowest since March.",
    problems=[
        "CEP 96 priorities: crime 57%, health 42%, education 28%, drug trafficking 28%, pensions 18%.",
        "Cadem (1 Nov): worry about job instability 71% (+9).",
        "Feedback Research (20–30 Oct): household economy (61%) overtakes neighbourhood crime (59%).",
    ],
    budget="Budget Law 2027 submitted 30 Sep (+1.5% spending).",
    cabinet="Undersecretary of Justice removed 30 Oct; 59 senior departures since March.",
)

# ---------------------------------------------------------------------------
# Protocol v0.4: problem and politics streams only; four signal levels;
# a potential window needs both streams at level 2 or higher.
# ---------------------------------------------------------------------------
STATUS = {
    "problem": "Problem window",
    "political": "Political window",
    "watch": "Watch (one stream)",
    "closing": "Closing",
    "closed": "Closed",
    "none": "No window",
}
LEVELS = ["No signal", "Weak signal", "Signal", "Strong signal"]

# Base run (W1-W8) to v0.4: keep problem and politics; the policy level moves to the policy check.
for t in TOPICS:
    t["traj"] = [lv[:2] if lv else None for lv in t["traj"]]
    t.pop("Pol", None); t.pop("conf", None); t.pop("agenda", None)

items = [dict(id=i[0], date=i[1], source=i[2], type=i[3], url=i[4], topic=i[5], stream=i[6], concept=i[7],
              actor=i[8], strength=i[10], note=i[11], context="", quote="", week="") for i in ITEMS]
approval = list(APPROVAL)
calendar = list(CALENDAR)
context = dict(CONTEXT)
weeks = list(WEEKS)
reviews = []
discovery = []
run_extras = {}
report = {}
stories = []
coverage = {}
generated = "2026-11-05"

def week_of(date):
    for w in reversed(weeks):
        if date and date >= w["start"]:
            return w["id"]
    return ""

# Codebook (protocol 3.5): concept -> stream and plain-language definition, shown as hover help on the site.
CONCEPTS = {
    "Focusing event": ("Problem", "A sudden, visible event (a crisis, disaster, scandal, strike, or a vote that fails) that draws attention to a problem at once."),
    "Indicator change": ("Problem", "A movement in a regular measure (inflation, unemployment, crime, growth, waiting lists) that shows a problem getting worse or better."),
    "Feedback": ("Problem", "Evidence on how an existing programme or decision works: evaluations, audits, implementation failures, complaints."),
    "Salience": ("Problem", "How much the public attends to the issue: its rank among the 'most important problems' in polls, or sustained heavy coverage."),
    "Frame consensus": ("Problem", "Actors on different sides describe the issue the same way and agree it is a problem."),
    "Government approval": ("Politics", "Approval of the President or government in polls. Low approval narrows room for unpopular moves; high approval widens it."),
    "National mood": ("Politics", "Broad public sentiment that pushes for or against action, such as support for a demand or economic pessimism."),
    "Agenda tool used (urgency)": ("Politics", "The executive puts a legislative urgency on a bill (simple, suma or discusión inmediata), forcing a timetable."),
    "Agenda tool used (budget)": ("Politics", "Funding is added, cut or restored through the Budget Law or by decree."),
    "Government intention": ("Politics", "The executive announces a plan, files a bill or makes a commitment in a speech."),
    "Coalition or vote": ("Politics", "Party positions, vote counts and votes in Congress that show whether a measure can pass."),
    "Organised forces": ("Politics", "Unions, business groups, NGOs and other organised interests mobilising, striking or lobbying."),
    "Events within government": ("Politics", "Cabinet changes, resignations or internal disputes that shift who decides."),
}
# Labels used before Protocol v0.4 (weeks 1-8), mapped to the current codebook or given their own note.
CONCEPT_ALIASES = {
    "Indicator": "Indicator change", "Record indicator": "Indicator change", "Indicator easing": "Indicator change", "Report": "Feedback",
    "Regulator action": "Feedback", "Frame": "Frame consensus", "Vote": "Coalition or vote", "Vote (blocking)": "Coalition or vote",
    "Vote, one chamber": "Coalition or vote", "Coalition behaviour": "Coalition or vote", "Committee": "Coalition or vote", "Passage": "Coalition or vote",
    "Agreement": "Coalition or vote", "Stalled": "Coalition or vote", "Budget tool": "Agenda tool used (budget)", "Budget amendment": "Agenda tool used (budget)",
    "Urgency (discusión inmediata)": "Agenda tool used (urgency)", "Organised interests": "Organised forces", "Event within government": "Events within government",
    "Bill (member's motion)": "Government intention", "Precondition met": "Government intention",
}
CONCEPT_OLD = {
    "Problem broker": "v0.3 label: an actor who frames a condition as a public problem and pushes it onto the agenda.",
    "Competing frame": "v0.3 label: actors describe the issue in conflicting ways (the opposite of frame consensus).",
    "Entrepreneur": "v0.3 label (policy stream): a person or group pushing a specific proposal.",
    "Idea mentioned": "v0.3 label (policy stream): a policy idea mentioned in public debate.",
    "Idea adopted": "v0.3 label (policy stream): a policy idea taken up by a decision-maker.",
    "Bill with specific intervention": "v0.3 label (policy stream): a bill that sets out a concrete intervention.",
}

COUNTRY = "CL"
weekly_files = sorted(glob.glob(os.path.join(OUT, "weekly", COUNTRY, "*.json")))
for wf in weekly_files:
    with open(wf, encoding="utf-8") as f:
        W = json.load(f)
    wk = W["week"]; weeks.append({k: wk[k] for k in ("id", "label", "start")})
    n = len(weeks)
    for t in TOPICS:
        t["traj"] = (t["traj"] + [None] * n)[:n]
    for nt in W.get("newTopics", []):
        nt = dict(nt); nt["traj"] = [None] * n
        TOPICS.append(nt)
    by = {t["id"]: t for t in TOPICS}
    for tid, lv in W["levels"].items():
        by[tid]["traj"][n - 1] = list(lv)
    for tid, upd in W.get("topicUpdates", {}).items():
        by[tid].update(upd)
    POLICY_CHECKS.update(W.get("policyChecks", {}))
    approval += W.get("approval", [])
    if "calendar" in W: calendar = W["calendar"]
    context.update(W.get("context", {}))
    for it in W.get("items", []):
        it = dict(it); it.setdefault("context", ""); it.setdefault("quote", ""); it["week"] = wk["id"]
        items.append(it)
    reviews.append(dict(week=wk["id"], label=wk["label"], status=W.get("reviewStatus", "proposed"), reviewNote=W.get("reviewNote", ""),
                        note=W.get("note", ""), signals=W.get("signals", []),
                        conceptSignals=W.get("conceptSignals", [])))
    discovery += [dict(week=wk["id"], text=d) for d in W.get("discovery", [])]
    generated = W.get("generated", generated)
    stories = W.get("stories", [])
    report = W.get("report") or {}
    coverage = W.get("coverage", {})
    run_extras = {k: W.get(k) for k in ("requests", "audit", "frame", "completeness") if W.get(k) is not None}

# Reviewer leads for weeks not yet run: dated polls and a short note shown on the site before the weekly run.
interim = None
done = {os.path.basename(f)[:-5] for f in weekly_files}
for lf in sorted(glob.glob(os.path.join(BACKEND, "leads", COUNTRY, "*.json"))):
    with open(lf, encoding="utf-8") as f:
        L = json.load(f)
    approval += L.get("approval", [])
    if os.path.basename(lf)[:-5] not in done:
        interim = L.get("note")
        if L.get("approvalNote"): context["approvalNote"] = L["approvalNote"]
seen = set(); dedup = []
for a in sorted(approval, key=lambda a: (a["poll"], a["date"])):
    if (a["poll"], a["date"]) not in seen:
        seen.add((a["poll"], a["date"])); dedup.append(a)
approval = dedup

for it in items:
    if not it["week"]:
        it["week"] = week_of(it["date"]) if len(it["date"]) == 10 else ""

# Current levels = latest observed week.
for t in TOPICS:
    last = next((lv for lv in reversed(t["traj"]) if lv), [0, 0])
    t["P"], t["Po"] = last
    t["policyCheck"] = t["id"] in POLICY_CHECKS and t.get("openWeek") is not None
    assert t["status"] in STATUS, (t["id"], t["status"])

windows = [t for t in TOPICS if t["status"] in ("problem", "political")]
latest = weeks[-1]

METHOD = dict(
    framework="The monitor applies a modified version of Kingdon's Multiple Streams Framework, adapted with Zahariadis and, for Latin America's presidential systems, Sanjurjo (2020). Every week it reads a bounded list of sources for each country, rates the problem and politics streams for each topic, and flags a potential policy window when both show a signal. The policy stream (ideas, entrepreneurs, bills and their evidence) is analysed separately once a window is flagged.",
    process=[
        "Collect and transcribe the week's material from the country's source list: headlines and descriptions for everything, full text or transcripts only for items on monitored topics and for the weekly political review programmes.",
        "Analyse the material for common themes against the concepts of the problem stream (focusing events, indicator changes, feedback, salience, frame consensus) and the politics stream (government approval, government intentions and agenda tools, national mood, organised forces, events within government). Each coded item keeps its context: source, programme, speaker and date.",
        "Read each signal against the topic's precedents (past episodes such as strikes, protests or earlier windows on the same issue) and its own baseline of attention.",
        "Weigh each concept by corroboration: it gains strength when it appears in more than one independent source in the same week.",
        "Propose a level for each stream and topic, with a short rationale citing the items behind it.",
        "A reviewer reads the proposed signals and their rationales and approves, changes or rejects them.",
        "Publish approved signals and levels.",
    ],
    sourceTypes=[
        ["Written press and online news", "Focusing events, reports of indicators and feedback, government decisions"],
        ["Opinion pieces and columns", "Framing, problem brokers and elite positions, especially weekend opinion pages"],
        ["Radio and TV news, including morning shows", "Salience as the public meets it; ministers' and legislators' statements"],
        ["Political interviews, talk shows and podcasts", "Statements that create attention; announced intentions; party positions"],
        ["Opinion polls", "Changes in the most important problems (salience); approval and national mood"],
        ["Key indicators and official reports", "Changes in growth, inflation, unemployment, investment, crime"],
        ["Congress records", "Bills, urgencies, unusual votes and coalition behaviour"],
        ["Executive documents and speeches", "Programme, presidential messages, budget, speeches at business and civil-society events"],
        ["Lobby registers", "Organised interests' access to decision-makers"],
        ["Calendar of moments", "Budget debate, scheduled votes, elections, anniversaries (for the timing dimension)"],
        ["Data journalism and analytics newsletters", "Indicator changes with historical precedent; poll aggregation"],
    ],
    publicLimitations=[
        "Windows are hard to anticipate; the monitor estimates likely windows and can be wrong.",
        "Levels rest on reviewer judgement. Explicit level descriptions, quotes with context and corroboration reduce, but do not remove, subjectivity.",
        "A bounded source list can miss what happens outside it; a discovery net for coverage spikes and reviewers' additions partly correct this.",
        "Some sources are behind paywalls or only available as audio or video.",
        "Media attention favours dramatic topics over technical ones; polls and indicators partly balance this.",
        "A flagged window is a likely opening, not a certainty, and not an endorsement of any proposal.",
    ],
    period=f"8 September – 12 November 2026 ({len(weeks)} weeks)",
    protocol="Policy Window Monitor Protocol v0.4",
    levels=LEVELS,
    steps=[
        "Collected W9 (6–12 Nov) from the Chile source log: news, radio and TV sites, polls, official statistics and Congress news.",
        "Coded each item to a topic, a stream and one concept, with its context (programme, speaker) and a short quote where one supports the code.",
        "Weighed concepts by corroboration across independent sources in the same week.",
        "Proposed problem and politics levels for every topic, with a rationale, and listed them in the Review tab.",
        "Re-rated W1–W8 under v0.4: the policy level was dropped from the weekly grid and windows were re-flagged with the two-stream rule.",
        "Added one topic (fuel prices) through the discovery net.",
    ],
    volume=f"{len(items)} coded items in total; {sum(1 for i in items if i['week'] == latest['id'])} new in {latest['id']}.",
    rules=[
        "A potential window is flagged when the problem and politics streams are both at level 2 or 3 in the same week.",
        "Whichever stream reached level 2 first sets the coupling: problem window (consequential) or political window (doctrinal).",
        "The politics level is lowered by one when approval or national mood is clearly against the move, or when coalition arithmetic suggests blocking.",
        "Executive signals take precedence over congressional ones.",
        "A level carries forward up to two weeks without new items, then drops one level.",
        "The policy stream is checked only for topics where a window has been flagged.",
        "From W10 each stream level rests on concept checks: one check per topic and concept (for example, fuel prices as a focusing event, and separately as a salient issue), each with its own rationale, evidence and strength (1 a mention or single source; 2 substantive, from two or more independent sources or one first-hand source; 3 decisive). The reviewer approves the concept checks first and the stream level second.",
        "Budget topics count in the problem stream only when there is an event: a cut that draws coverage, a line rejected or not approved, a failed vote or a deadlock. Routine budget debate is technical and is coded in the politics stream (from W10, reviewer's rule).",
    ],
    limitations=[
        (f"{latest['id']} levels are proposed and await human review (Review tab)." if reviews[-1]["status"] == "proposed" else (reviews[-1].get("reviewNote") or f"{latest['id']} levels were reviewed by a person.")) + " Earlier weeks were rated by one analyst without double coding.",
        "W9 collection searched by topic rather than sweeping each source: it missed the national truckers' strike, the withdrawal of the fuel bill and a student march, all added by the reviewer on 16 Nov. 25 of 33 logged news, TV, talk-show, podcast and poll sources produced no item. From W10 each run sweeps every source, records headlines scanned per source and runs a completeness check.",
        "W10 is a partial week (13–16 Nov), run early on Monday 16 Nov; the Friday run completes it.",
        "Audio and video sources (talk shows, podcasts, radio) were read through their written coverage; no transcription yet. No written coverage was found for Tolerancia Cero (15 Nov), Radio Duna, Al Pan Pan, Lo Que Importa or the matinales this week.",
        "El Mercurio is behind a full paywall. La Tercera (including Cómo te lo explico) and El País could not be fetched; their interviews were read through other outlets. The Clinic's pages did not load (coded from headlines).",
        "Evidence states in policy checks come from analyst knowledge and need verification in Epistemonikos, Cochrane, Campbell or 3ie.",
    ],
    validation=[
        "Sala Cuna, Rules on the Use of Force and expulsions were flagged before their decisions. Pass.",
        "Sentence reductions detected in W7, within 7 days. Pass.",
        "The v0.4 two-stream rule would not have flagged tolls (T16) and regional funding (T17), both decided through politics alone with a weak problem stream. Politics-only decisions are a known blind spot of the rule.",
        "Calles sin Violencia → FOCO moves from 'open' (v0.3) to 'watch' (v0.4): the budget decision is going ahead without public attention.",
    ],
    nextVersion=[
        "Version 2: prediction — how stories are being prepared and how coverage will shift the agenda (journalists as a user group).",
        "Read Cámara and Senate records directly for votes by chapter.",
        "Transcribe the weekly political review programmes.",
    ],
)

SRC_CSV = os.path.join(BACKEND, "sources", "cl.csv")
with open(SRC_CSV, encoding="utf-8") as f:
    SOURCE_LOG = list(csv.DictReader(f))

n_prob = sum(t["status"] == "problem" for t in TOPICS)
n_pol = sum(t["status"] == "political" for t in TOPICS)
data = dict(
    sourceLog=SOURCE_LOG,
    meta=dict(country="Chile", iso="CL", run="2026-11", generated=generated, latestWeek=latest["id"],
              title="Policy Window Monitor — Chile", protocol="v0.4",
              reviewUrl="https://claude.ai/artifact/RWMPPYMYwcmQ9hfegbZtPh",
              headline=f"{len(windows)} policy windows are open in Chile: {n_prob} opened by a problem, {n_pol} by politics. The fuel-price window is likely to close this week with a law; approval fell to new lows.",
              topicsHeadline="Three windows have no evidence-based alternative in circulation yet, including the new one on fuel prices.",
              siteNotice=W.get("siteNotice"),  # optional {"en", "es"} notice set on the latest weekly file (e.g. a holiday pause)
              interim=interim, note=("Pilot run. The latest week's levels are proposed and await review." if (reviews and reviews[-1]["status"] == "proposed") else ("Pilot run. The latest week was published after a partial review: " + reviews[-1]["reviewNote"].split(": ", 1)[-1] if reviews and reviews[-1]["status"] == "partly reviewed" and reviews[-1].get("reviewNote") else "Pilot run. Levels are reviewed by a person each week.")) + " A flagged window is a likely opening, not a certainty, and not an endorsement of any proposal."),
    weeks=weeks, statusLabels=STATUS, levels=LEVELS, topics=TOPICS, policyChecks=POLICY_CHECKS,
    calendar=calendar, approval=approval, context=context, method=METHOD, report=report, reviews=reviews, discovery=discovery, stories=stories, coverage=coverage,
    items=items,
    concepts={k: dict(stream=v[0], definition=v[1]) for k, v in CONCEPTS.items()},
    conceptAliases=CONCEPT_ALIASES, conceptOld=CONCEPT_OLD,
)

ids = {t["id"] for t in TOPICS}
for it in items:
    assert it["topic"] in ids or it["topic"] == "Cross-cutting", it
item_ids = {i["id"] for i in items}
assert len(item_ids) == len(items), "duplicate item ids"
for r in reviews:
    for sg in r["signals"]:
        for x in sg["items"]:
            assert x in item_ids, (sg, x)

# Back end: everything, including the source log, coverage, the run's requests and audit.
full = dict(data, run=run_extras)
os.makedirs(os.path.join(BACKEND, "data"), exist_ok=True)
with open(os.path.join(BACKEND, "data", "cl.js"), "w", encoding="utf-8") as f:
    f.write("(window.PWM_BACKEND = window.PWM_BACKEND || {}).CL = ")
    json.dump(full, f, ensure_ascii=False)
    f.write(";\n")

# Public site: no source log, coverage, discovery net or run details.
public = {k: v for k, v in data.items() if k not in ("sourceLog", "coverage", "discovery")}
public["meta"] = {k: v for k, v in data["meta"].items() if k not in ("reviewUrl", "headline", "topicsHeadline", "interim")}
public["method"] = {k: v for k, v in data["method"].items() if k not in ("steps", "limitations", "validation", "nextVersion", "protocol", "period", "volume")}
_types = {}
for row in SOURCE_LOG:
    _types[row["source_type"]] = _types.get(row["source_type"], 0) + 1
public["sourceTypeCounts"] = _types
public["reviews"] = [dict(r, signals=[{k: v for k, v in sg.items() if k != "review"} for sg in r["signals"]],
                          conceptSignals=[{k: v for k, v in c.items() if k != "review"} for c in r["conceptSignals"]]) for r in reviews]
with open(os.path.join(OUT, "chile-2026-11.json"), "w", encoding="utf-8") as f:
    json.dump(public, f, ensure_ascii=False, indent=1)
with open(os.path.join(OUT, "chile-2026-11.js"), "w", encoding="utf-8") as f:
    f.write("window.PWM_DATA = ")
    json.dump(public, f, ensure_ascii=False)
    f.write(";\n")
with open(os.path.join(OUT, "coded-items.csv"), "w", encoding="utf-8", newline="") as f:
    cols = ["id", "week", "date", "source", "type", "url", "topic", "stream", "concept", "actor", "strength", "note", "context", "quote"]
    w = csv.writer(f); w.writerow(cols)
    for i in items:
        w.writerow([i.get(c, "") for c in cols])
with open(os.path.join(OUT, "topics.csv"), "w", encoding="utf-8", newline="") as f:
    w = csv.writer(f)
    w.writerow(["id", "topic", "ministry", "cap_major_topic", "problem", "politics", "status", "window_type", "coupling", "opened", "timing", "open_week", "close_week"])
    for t in TOPICS:
        w.writerow([t["id"], t["name"], t["ministry"], t["cap"], t["P"], t["Po"], t["statusLabel"], t["type"], t["coupling"], t["opened"], t["timing"], t.get("openWeek") or "", t.get("closeWeek") or ""])
# Version stamps on index.html asset links, so browsers fetch new scripts after each push
import hashlib, re
_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for _page in ["index.html", "index-es.html"]:
    _ix = os.path.join(_root, _page)
    if not os.path.exists(_ix):
        continue
    _html = open(_ix, encoding="utf-8").read()
    for _a in ["assets/style.css", "assets/app.js", "assets/i18n-es.js", "data/chile-2026-11.js", "data/cl-es.js"]:
        _f = os.path.join(_root, _a)
        if os.path.exists(_f):
            _v = hashlib.md5(open(_f, "rb").read()).hexdigest()[:8]
            _html = re.sub(r'(["\'])' + re.escape(_a) + r'(\?v=[0-9a-f]+)?(["\'])', r"\g<1>" + _a + "?v=" + _v + r"\g<3>", _html)
    open(_ix, "w", encoding="utf-8").write(_html)

print("ok", len(TOPICS), "topics", len(items), "items", len(weeks), "weeks", len(windows), "windows")
