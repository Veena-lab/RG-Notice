import React, { useState, useRef, useEffect } from 'react';
import {
  Mic,
  Square,
  Sparkles,
  Printer,
  ChevronLeft,
  RotateCcw,
  Loader2,
  Check,
  FileText,
  AlertCircle,
} from 'lucide-react';

const FONT_IMPORT =
  'https://fonts.googleapis.com/css2?family=Source+Serif+4:wght@400;600;700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap';

const LOGO_SRC =
  'data:image/jpeg;base64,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';

const TONE_META = {
  'Formal & Standard': { badge: 'Standard', color: '#1B2A4A' },
  'Concise & Direct': { badge: 'Concise', color: '#8A5A2B' },
  'Detailed & Elaborate': { badge: 'Detailed', color: '#2F6B4F' },
};

function todayLong() {
  const d = new Date();
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  return `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
}

const STEPS = ['Record', 'Choose draft', 'Customize', 'Preview & print'];

export default function NoticePublisher() {
  const [stepIdx, setStepIdx] = useState(0);
  const [issuedBy, setIssuedBy] = useState('Dr. Atul Sharma');
  const [designation, setDesignation] = useState('Professor & Head');
  const [deptName, setDeptName] = useState('Energy and Human Sciences');
  const [instituteName, setInstituteName] = useState(
    'Rajiv Gandhi Institute of Petroleum Technology'
  );
  const [accreditation, setAccreditation] = useState(
    '(Institute of National Importance established under the Act of Parliament)'
  );
  const [instituteAddress, setInstituteAddress] = useState(
    'Jais, Amethi-229304 (U.P.), India'
  );
  const [phone, setPhone] = useState('');
  const [docType, setDocType] = useState('NOTICE');
  const [addressee, setAddressee] = useState('All Concerned');
  const [transcript, setTranscript] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [drafts, setDrafts] = useState([]);
  const [selectedIdx, setSelectedIdx] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [date] = useState(todayLong());

  const recognitionRef = useRef(null);
  const finalTextRef = useRef('');

  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) setSpeechSupported(false);
  }, []);

  const startRecording = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      setSpeechSupported(false);
      return;
    }
    finalTextRef.current = transcript ? transcript + ' ' : '';
    const recognition = new SR();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';
    recognition.onresult = (event) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const t = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalTextRef.current += t + ' ';
        else interim += t;
      }
      setTranscript(finalTextRef.current + interim);
    };
    recognition.onerror = () => setIsRecording(false);
    recognition.onend = () => setIsRecording(false);
    recognitionRef.current = recognition;
    recognition.start();
    setIsRecording(true);
  };

  const stopRecording = () => {
    recognitionRef.current?.stop();
    setIsRecording(false);
  };

  const generateDrafts = async () => {
    setLoading(true);
    setError('');
    const prompt = `You are an AI agent that drafts official institutional notices.

Institute: ${instituteName || 'the institute'}
Department: ${deptName || 'the department'}
Document type: ${docType || 'NOTICE'}
Addressed to: ${addressee || 'All Concerned'}

Spoken agenda from the person requesting the notice (transcribed, may be informal or short):
"""
${transcript}
"""

Produce exactly 3 distinct professional drafts based on this agenda, one for each tone below. Each draft is the BODY TEXT ONLY (the "To," and addressee line are already shown separately, so do not repeat them). Do not include a signature line, sign-off, or "Issued by" - that is added separately.

Tone 1: "Formal & Standard" - traditional, measured administrative register.
Tone 2: "Concise & Direct" - short, to the point, minimal words.
Tone 3: "Detailed & Elaborate" - fuller context, background, and next steps.

Respond with ONLY valid JSON, no markdown fences, no preamble, in exactly this shape:
{"drafts":[{"tone":"Formal & Standard","subject":"...","body":"..."},{"tone":"Concise & Direct","subject":"...","body":"..."},{"tone":"Detailed & Elaborate","subject":"...","body":"..."}]}

Use \n\n between paragraphs inside "body". Keep each body under 90 words so all three fit.`;

    const extractJSON = (text) => {
      const clean = text.replace(/```json|```/g, '').trim();
      const start = clean.indexOf('{');
      const end = clean.lastIndexOf('}');
      const jsonSlice =
        start >= 0 && end >= 0 ? clean.slice(start, end + 1) : clean;
      return JSON.parse(jsonSlice);
    };

    // Path 1: Puter.js — free, no API key, works on any standalone page.
    // Add <script src="https://js.puter.com/v2/"></script> to index.html to enable this.
    if (typeof window !== 'undefined' && window.puter && window.puter.ai) {
      try {
        const resp = await window.puter.ai.chat(prompt, {
          model: 'claude-sonnet-5',
        });
        const text =
          typeof resp === 'string'
            ? resp
            : resp?.message?.content || resp?.toString() || '';
        const parsed = extractJSON(text);
        if (!parsed.drafts || parsed.drafts.length === 0)
          throw new Error('empty');
        setDrafts(parsed.drafts);
        setStepIdx(1);
        setLoading(false);
        return;
      } catch (e) {
        // fall through to next path
      }
    }

    // Path 2: direct Anthropic call — works automatically for free inside the claude.ai artifact panel.
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-6',
          max_tokens: 1000,
          messages: [{ role: 'user', content: prompt }],
        }),
      });
      const data = await response.json();
      const text = (data.content || []).map((b) => b.text || '').join('');
      const parsed = extractJSON(text);
      if (!parsed.drafts || parsed.drafts.length === 0)
        throw new Error('empty');
      setDrafts(parsed.drafts);
      setStepIdx(1);
    } catch (e) {
      setError(
        'Couldn\'t generate drafts. If you\'re running this outside claude.ai, add <script src="https://js.puter.com/v2/"></script> to index.html for free AI access, then try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const chooseDraft = (idx) => {
    setSelectedIdx(idx);
    setSubject(drafts[idx].subject);
    setBody(drafts[idx].body);
    setStepIdx(2);
  };

  const goPreview = () => setStepIdx(3);

  const buildPrintableHTML = () => {
    const esc = (s) =>
      String(s || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    return `<!DOCTYPE html><html><head><meta charset="utf-8" />
<title>${esc(docType || 'Notice')} - ${esc(subject)}</title>
<style>
@import url('${FONT_IMPORT}');
body { margin: 0; padding: 24px; background: #fff; display: flex; justify-content: center; }
.np-doc { width: 100%; max-width: 640px; background: #fff; padding: 40px 46px; font-family: 'Source Serif 4', serif; }
.np-doc-header { display: flex; align-items: flex-start; gap: 16px; }
.np-doc-logo { width: 62px; height: auto; flex-shrink: 0; margin-top: 2px; }
.np-doc-headtext { flex: 1; text-align: right; font-family: 'Inter', sans-serif; }
.np-doc-headtext p { margin: 0 0 2px; }
.np-doc-signer { font-weight: 700; font-size: 14px; }
.np-doc-role { font-weight: 700; font-size: 13px; }
.np-doc-inst { font-weight: 700; font-size: 13px; }
.np-doc-accred { font-style: italic; font-size: 11px; color: #5B6472; }
.np-doc-addr { font-size: 11.5px; color: #5B6472; }
.np-doc-date { font-family: 'Inter', sans-serif; font-size: 13px; margin: 26px 0 16px; }
.np-doc-title { text-align: center; font-weight: 700; font-size: 16px; text-decoration: underline; text-underline-offset: 4px; margin-bottom: 16px; font-family: 'Inter', sans-serif; }
.np-doc-subject { font-weight: 700; font-size: 14.5px; margin-bottom: 16px; font-family: 'Inter', sans-serif; }
.np-doc-to { font-family: 'Inter', sans-serif; font-size: 13.5px; margin: 0 0 2px; }
.np-doc-addressee { font-weight: 700; font-size: 13.5px; margin: 0 0 16px; font-family: 'Inter', sans-serif; }
.np-doc-body { font-size: 14px; line-height: 1.8; white-space: pre-wrap; color: #232B3A; text-align: justify; margin-bottom: 30px; }
.np-doc-sign { font-family: 'Inter', sans-serif; }
.np-doc-sign p { margin: 0 0 2px; }
.np-doc-sign-und { font-size: 13px; margin-bottom: 10px; }
.np-doc-sign-name { font-weight: 700; font-size: 13.5px; }
.np-doc-sign-role { font-size: 13px; }
@media print { body { padding: 0; } }
</style></head><body>
<div class="np-doc">
  <div class="np-doc-header">
    <img class="np-doc-logo" src="${LOGO_SRC}" alt="Institute logo" />
    <div class="np-doc-headtext">
      <p class="np-doc-signer">${esc(issuedBy)}</p>
      <p class="np-doc-role">${esc(designation)}${
      deptName ? ', ' + esc(deptName) : ''
    }</p>
      <p class="np-doc-inst">${esc(instituteName)}</p>
      ${
        accreditation
          ? `<p class="np-doc-accred">${esc(accreditation)}</p>`
          : ''
      }
      <p class="np-doc-addr">${esc(instituteAddress)}</p>
      ${phone ? `<p class="np-doc-addr">Ph: ${esc(phone)}</p>` : ''}
    </div>
  </div>
  <p class="np-doc-date">Date: ${esc(date)}</p>
  <p class="np-doc-title">${esc((docType || 'NOTICE').toUpperCase())}</p>
  <p class="np-doc-subject">Subject: ${esc(subject)}</p>
  <p class="np-doc-to">To,</p>
  <p class="np-doc-addressee">${esc(addressee)}</p>
  <div class="np-doc-body">${esc(body)}</div>
  <div class="np-doc-sign">
    <p class="np-doc-sign-und">Undersigned</p>
    <p class="np-doc-sign-name">${esc(issuedBy)}</p>
    <p class="np-doc-sign-role">${esc(designation)}${
      deptName ? ', ' + esc(deptName) : ''
    }</p>
    <p class="np-doc-sign-role">Date: ${esc(date)}</p>
  </div>
</div>
<script>window.onload = function() { window.print(); };</script>
</body></html>`;
  };

  const printNotice = () => {
    try {
      const html = buildPrintableHTML();
      const blob = new Blob([html], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const win = window.open(url, '_blank');
      if (!win) {
        setError(
          'Your browser blocked the new tab. Allow pop-ups for this site, then try again.'
        );
      }
    } catch (e) {
      try {
        window.print();
      } catch (e2) {
        setError(
          "Couldn't open print. Try viewing this app in its own browser tab instead of an embedded preview."
        );
      }
    }
  };

  const resetAll = () => {
    setStepIdx(0);
    setTranscript('');
    setDrafts([]);
    setSelectedIdx(null);
    setSubject('');
    setBody('');
    setError('');
  };

  return (
    <>
      <style>{`
        @import url('${FONT_IMPORT}');
        .np-app { font-family: 'Inter', sans-serif; color: #1B2A4A; background: #EEF1F5; min-height: 100vh; padding: 32px 20px; }
        .np-shell { max-width: 780px; margin: 0 auto; }
        .np-title { font-family: 'Source Serif 4', serif; font-size: 26px; font-weight: 700; margin: 0 0 4px; letter-spacing: -0.01em; }
        .np-sub { font-size: 14px; color: #5B6472; margin: 0 0 28px; }
        .np-steps { display: flex; gap: 6px; margin-bottom: 28px; }
        .np-step { flex: 1; }
        .np-step-bar { height: 3px; border-radius: 2px; background: #D9DEE6; margin-bottom: 8px; }
        .np-step-bar.active { background: #B08D57; }
        .np-step-bar.done { background: #1B2A4A; }
        .np-step-label { font-size: 11px; letter-spacing: 0.04em; text-transform: uppercase; color: #93989E; }
        .np-step-label.active { color: #1B2A4A; font-weight: 600; }
        .np-panel { background: #FFFFFF; border: 1px solid #E1E4E9; border-radius: 12px; padding: 28px; }
        .np-field { margin-bottom: 18px; }
        .np-label { display: block; font-size: 13px; font-weight: 600; margin-bottom: 6px; color: #1B2A4A; }
        .np-hint2 { font-size: 12px; color: #93989E; margin: -4px 0 8px; }
        .np-input, .np-textarea { width: 100%; box-sizing: border-box; border: 1px solid #D2D6DD; border-radius: 8px; padding: 10px 12px; font-family: 'Inter', sans-serif; font-size: 14px; color: #1B2A4A; background: #FBFBFA; }
        .np-input:focus, .np-textarea:focus { outline: none; border-color: #B08D57; box-shadow: 0 0 0 3px rgba(176,141,87,0.15); }
        .np-textarea { min-height: 110px; resize: vertical; line-height: 1.6; }
        .np-row { display: flex; gap: 16px; }
        .np-row > div { flex: 1; }
        .np-mic-wrap { display: flex; flex-direction: column; align-items: center; gap: 14px; padding: 30px 0 20px; }
        .np-mic-btn { width: 76px; height: 76px; border-radius: 50%; border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: transform 0.15s ease; }
        .np-mic-btn.idle { background: #1B2A4A; }
        .np-mic-btn.rec { background: #C4453B; }
        .np-mic-btn:active { transform: scale(0.95); }
        .np-wave { display: flex; align-items: center; gap: 4px; height: 26px; }
        .np-bar { width: 3px; background: #C4453B; border-radius: 2px; animation: np-pulse 1s ease-in-out infinite; }
        @keyframes np-pulse { 0%,100% { height: 6px; } 50% { height: 24px; } }
        .np-spin { animation: np-spin 0.8s linear infinite; }
        @keyframes np-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .np-hint { font-size: 13px; color: #5B6472; text-align: center; }
        .np-btn { border: none; border-radius: 8px; padding: 11px 20px; font-size: 14px; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; font-family: 'Inter', sans-serif; }
        .np-btn-primary { background: #1B2A4A; color: #fff; }
        .np-btn-primary:disabled { background: #A9B0BC; cursor: not-allowed; }
        .np-btn-ghost { background: transparent; color: #1B2A4A; border: 1px solid #D2D6DD; }
        .np-btn-gold { background: #B08D57; color: #fff; }
        .np-actions { display: flex; justify-content: space-between; align-items: center; margin-top: 22px; }
        .np-error { display: flex; gap: 8px; align-items: flex-start; background: #FCEBEB; color: #791F1F; border-radius: 8px; padding: 10px 12px; font-size: 13px; margin-bottom: 16px; }
        .np-draft-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
        .np-draft-card { border: 1.5px solid #E1E4E9; border-radius: 10px; padding: 16px; cursor: pointer; display: flex; flex-direction: column; gap: 10px; background: #FBFBFA; transition: border-color 0.15s ease; }
        .np-draft-card:hover { border-color: #B08D57; }
        .np-draft-badge { align-self: flex-start; font-size: 11px; font-weight: 600; padding: 3px 9px; border-radius: 20px; color: #fff; }
        .np-draft-subject { font-weight: 600; font-size: 14px; line-height: 1.4; }
        .np-draft-body { font-size: 12.5px; color: #5B6472; line-height: 1.6; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 6; -webkit-box-orient: vertical; }
        .np-draft-pick { margin-top: auto; font-size: 13px; font-weight: 600; color: #1B2A4A; display: flex; align-items: center; gap: 6px; }
        .np-doc-outer { display: flex; justify-content: center; padding: 20px 0; }
        .np-doc { width: 100%; max-width: 640px; background: #FFFFFF; border: 1px solid #E1E4E9; padding: 40px 46px; font-family: 'Source Serif 4', serif; box-shadow: 0 1px 3px rgba(0,0,0,0.06); }
        .np-doc-header { display: flex; align-items: flex-start; gap: 16px; }
        .np-doc-logo { width: 62px; height: auto; flex-shrink: 0; margin-top: 2px; }
        .np-doc-headtext { flex: 1; text-align: right; font-family: 'Inter', sans-serif; }
        .np-doc-headtext p { margin: 0 0 2px; }
        .np-doc-signer { font-weight: 700; font-size: 14px; }
        .np-doc-role { font-weight: 700; font-size: 13px; }
        .np-doc-inst { font-weight: 700; font-size: 13px; }
        .np-doc-accred { font-style: italic; font-size: 11px; color: #5B6472; }
        .np-doc-addr { font-size: 11.5px; color: #5B6472; }
        .np-doc-date { font-family: 'Inter', sans-serif; font-size: 13px; margin: 26px 0 16px; }
        .np-doc-title { text-align: center; font-weight: 700; font-size: 16px; text-decoration: underline; text-underline-offset: 4px; margin-bottom: 16px; font-family: 'Inter', sans-serif; }
        .np-doc-subject { font-weight: 700; font-size: 14.5px; margin-bottom: 16px; font-family: 'Inter', sans-serif; }
        .np-doc-to { font-family: 'Inter', sans-serif; font-size: 13.5px; margin: 0 0 2px; }
        .np-doc-addressee { font-weight: 700; font-size: 13.5px; margin: 0 0 16px; font-family: 'Inter', sans-serif; }
        .np-doc-body { font-size: 14px; line-height: 1.8; white-space: pre-wrap; color: #232B3A; text-align: justify; margin-bottom: 30px; }
        .np-doc-sign p { margin: 0 0 2px; font-family: 'Inter', sans-serif; }
        .np-doc-sign-und { font-size: 13px; margin-bottom: 10px; }
        .np-doc-sign-name { font-weight: 700; font-size: 13.5px; }
        .np-doc-sign-role { font-size: 13px; }
        @media print {
          .no-print { display: none !important; }
          .np-app { background: #fff; padding: 0; }
          .np-doc { box-shadow: none; border: none; max-width: 100%; }
        }
      `}</style>

      <div className="np-app">
        <div className="np-shell">
          <div className="no-print">
            <p className="np-title">Notice Publisher</p>
            <p className="np-sub">
              Speak the agenda, pick an AI-drafted version, and print the notice
              on your letterhead.
            </p>

            <div className="np-steps">
              {STEPS.map((label, i) => (
                <div className="np-step" key={label}>
                  <div
                    className={`np-step-bar ${
                      i === stepIdx ? 'active' : i < stepIdx ? 'done' : ''
                    }`}
                  />
                  <div
                    className={`np-step-label ${i === stepIdx ? 'active' : ''}`}
                  >
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {error && (
            <div className="np-error no-print">
              <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>{error}</span>
            </div>
          )}

          {stepIdx === 0 && (
            <div className="np-panel no-print">
              <div className="np-row">
                <div className="np-field">
                  <label className="np-label">
                    Authority name (issuing this notice)
                  </label>
                  <input
                    className="np-input"
                    value={issuedBy}
                    onChange={(e) => setIssuedBy(e.target.value)}
                    placeholder="e.g. Dr. Atul Sharma"
                  />
                </div>
                <div className="np-field">
                  <label className="np-label">Designation</label>
                  <input
                    className="np-input"
                    list="np-designation-options"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="e.g. Professor & Head"
                  />
                  <datalist id="np-designation-options">
                    <option value="Professor & Head" />
                    <option value="Dean" />
                    <option value="Registrar" />
                    <option value="Director" />
                    <option value="Principal" />
                    <option value="Controller of Examinations" />
                    <option value="Assistant Professor" />
                    <option value="Associate Professor" />
                    <option value="Professor" />
                  </datalist>
                </div>
              </div>
              <div className="np-row">
                <div className="np-field">
                  <label className="np-label">Department name</label>
                  <input
                    className="np-input"
                    value={deptName}
                    onChange={(e) => setDeptName(e.target.value)}
                    placeholder="e.g. Energy and Human Sciences"
                  />
                </div>
                <div className="np-field">
                  <label className="np-label">Institute name</label>
                  <input
                    className="np-input"
                    value={instituteName}
                    onChange={(e) => setInstituteName(e.target.value)}
                    placeholder="e.g. Rajiv Gandhi Institute of Petroleum Technology"
                  />
                </div>
              </div>
              <div className="np-field">
                <label className="np-label">
                  Accreditation / sub-line (italic, optional)
                </label>
                <input
                  className="np-input"
                  value={accreditation}
                  onChange={(e) => setAccreditation(e.target.value)}
                  placeholder="(Institute of National Importance...)"
                />
              </div>
              <div className="np-row">
                <div className="np-field">
                  <label className="np-label">Institute address</label>
                  <input
                    className="np-input"
                    value={instituteAddress}
                    onChange={(e) => setInstituteAddress(e.target.value)}
                    placeholder="City, State, Country"
                  />
                </div>
                <div className="np-field">
                  <label className="np-label">Phone (optional)</label>
                  <input
                    className="np-input"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 ..."
                  />
                </div>
              </div>
              <div className="np-row">
                <div className="np-field">
                  <label className="np-label">Document type</label>
                  <input
                    className="np-input"
                    value={docType}
                    onChange={(e) => setDocType(e.target.value)}
                    placeholder="NOTICE"
                  />
                </div>
                <div className="np-field">
                  <label className="np-label">Addressed to</label>
                  <input
                    className="np-input"
                    value={addressee}
                    onChange={(e) => setAddressee(e.target.value)}
                    placeholder="e.g. All Library Staff"
                  />
                </div>
              </div>

              {speechSupported ? (
                <div className="np-mic-wrap">
                  <button
                    className={`np-mic-btn ${isRecording ? 'rec' : 'idle'}`}
                    onClick={isRecording ? stopRecording : startRecording}
                    aria-label={
                      isRecording ? 'Stop recording' : 'Start recording'
                    }
                  >
                    {isRecording ? (
                      <Square size={26} color="#fff" fill="#fff" />
                    ) : (
                      <Mic size={28} color="#fff" />
                    )}
                  </button>
                  {isRecording ? (
                    <div className="np-wave">
                      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                        <div
                          key={i}
                          className="np-bar"
                          style={{ animationDelay: `${i * 0.1}s` }}
                        />
                      ))}
                    </div>
                  ) : (
                    <p className="np-hint">
                      Tap the mic and speak the notice agenda in short — what
                      it's about, who it concerns, key dates.
                    </p>
                  )}
                </div>
              ) : (
                <p className="np-hint" style={{ padding: '16px 0' }}>
                  Voice input isn't supported in this browser. Type the agenda
                  below instead.
                </p>
              )}

              <div className="np-field">
                <label className="np-label">Agenda transcript (editable)</label>
                <textarea
                  className="np-textarea"
                  value={transcript}
                  onChange={(e) => setTranscript(e.target.value)}
                  placeholder="e.g. Daily morning readiness check of the library system before opening..."
                />
              </div>

              <div className="np-actions">
                <span />
                <button
                  className="np-btn np-btn-primary"
                  disabled={!transcript.trim() || loading}
                  onClick={generateDrafts}
                >
                  {loading ? (
                    <Loader2 size={16} className="np-spin" />
                  ) : (
                    <Sparkles size={16} />
                  )}
                  {loading ? 'Generating drafts…' : 'Generate 3 notice drafts'}
                </button>
              </div>
            </div>
          )}

          {stepIdx === 1 && (
            <div className="np-panel no-print">
              <p
                style={{
                  fontSize: 14,
                  color: '#5B6472',
                  marginTop: 0,
                  marginBottom: 18,
                }}
              >
                Pick the version that fits best. You can edit the text on the
                next step.
              </p>
              <div className="np-draft-grid">
                {drafts.map((d, i) => (
                  <div
                    className="np-draft-card"
                    key={i}
                    onClick={() => chooseDraft(i)}
                  >
                    <span
                      className="np-draft-badge"
                      style={{
                        background: TONE_META[d.tone]?.color || '#1B2A4A',
                      }}
                    >
                      {TONE_META[d.tone]?.badge || d.tone}
                    </span>
                    <div className="np-draft-subject">{d.subject}</div>
                    <div className="np-draft-body">{d.body}</div>
                    <div className="np-draft-pick">
                      <Check size={14} /> Use this draft
                    </div>
                  </div>
                ))}
              </div>
              <div className="np-actions">
                <button
                  className="np-btn np-btn-ghost"
                  onClick={() => setStepIdx(0)}
                >
                  <ChevronLeft size={16} /> Back
                </button>
                <button
                  className="np-btn np-btn-ghost"
                  onClick={generateDrafts}
                  disabled={loading}
                >
                  {loading ? (
                    <Loader2 size={16} className="np-spin" />
                  ) : (
                    <RotateCcw size={16} />
                  )}{' '}
                  Regenerate
                </button>
              </div>
            </div>
          )}

          {stepIdx === 2 && (
            <div className="np-panel no-print">
              <div className="np-field">
                <label className="np-label">Subject</label>
                <input
                  className="np-input"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>
              <div className="np-field">
                <label className="np-label">Notice body</label>
                <textarea
                  className="np-textarea"
                  style={{ minHeight: 180 }}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                />
              </div>
              <div className="np-row">
                <div className="np-field">
                  <label className="np-label">Authority name</label>
                  <input
                    className="np-input"
                    value={issuedBy}
                    onChange={(e) => setIssuedBy(e.target.value)}
                  />
                </div>
                <div className="np-field">
                  <label className="np-label">Designation</label>
                  <input
                    className="np-input"
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                  />
                </div>
              </div>
              <div className="np-actions">
                <button
                  className="np-btn np-btn-ghost"
                  onClick={() => setStepIdx(1)}
                >
                  <ChevronLeft size={16} /> Back
                </button>
                <button className="np-btn np-btn-primary" onClick={goPreview}>
                  <FileText size={16} /> Preview notice
                </button>
              </div>
            </div>
          )}

          {stepIdx === 3 && (
            <>
              <div className="np-doc-outer">
                <div className="np-doc">
                  <div className="np-doc-header">
                    <img
                      className="np-doc-logo"
                      src={LOGO_SRC}
                      alt="Institute logo"
                    />
                    <div className="np-doc-headtext">
                      <p className="np-doc-signer">{issuedBy}</p>
                      <p className="np-doc-role">
                        {designation}
                        {deptName ? `, ${deptName}` : ''}
                      </p>
                      <p className="np-doc-inst">{instituteName}</p>
                      {accreditation && (
                        <p className="np-doc-accred">{accreditation}</p>
                      )}
                      <p className="np-doc-addr">{instituteAddress}</p>
                      {phone && <p className="np-doc-addr">Ph: {phone}</p>}
                    </div>
                  </div>
                  <p className="np-doc-date">Date: {date}</p>
                  <p className="np-doc-title">
                    {(docType || 'NOTICE').toUpperCase()}
                  </p>
                  <p className="np-doc-subject">Subject: {subject}</p>
                  <p className="np-doc-to">To,</p>
                  <p className="np-doc-addressee">{addressee}</p>
                  <div className="np-doc-body">{body}</div>
                  <div className="np-doc-sign">
                    <p className="np-doc-sign-und">Undersigned</p>
                    <p className="np-doc-sign-name">{issuedBy}</p>
                    <p className="np-doc-sign-role">
                      {designation}
                      {deptName ? `, ${deptName}` : ''}
                    </p>
                    <p className="np-doc-sign-role">Date: {date}</p>
                  </div>
                </div>
              </div>
              <div className="np-actions no-print">
                <button
                  className="np-btn np-btn-ghost"
                  onClick={() => setStepIdx(2)}
                >
                  <ChevronLeft size={16} /> Edit
                </button>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button className="np-btn np-btn-ghost" onClick={resetAll}>
                    <RotateCcw size={16} /> Start over
                  </button>
                  <button className="np-btn np-btn-gold" onClick={printNotice}>
                    <Printer size={16} /> Print / save as PDF
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
