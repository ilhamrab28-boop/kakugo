import React, { useRef, useState } from 'react';
import { IMMERSION_STORIES } from '../data/curriculumN5';
import { speakJapanese } from '../utils/learningEngine';

export default function ImmersionStoryView({ masteredKanji, onToggleKanjiMastery }) {
  const story = IMMERSION_STORIES[0];
  const [listenStep, setListenStep] = useState(1); // 1: Blind, 2: Quiz, 3: Transcript & Shadowing
  const [quizAnswer, setQuizAnswer] = useState(null);
  const [dynamicFurigana, setDynamicFurigana] = useState(true);
  const [selectedKey, setSelectedKey] = useState('nihongo');

  // Voice Shadowing Recorder (Web MediaRecorder API on HTTPS / Vercel / localhost)
  const [isRecording, setIsRecording] = useState(false);
  const [recordedUrl, setRecordedUrl] = useState(null);
  const [micNote, setMicNote] = useState('');
  const recorderRef = useRef(null);
  const chunksRef = useRef([]);

  const wordTokens = story.tokens.filter((t) => t.key);
  const inspected = wordTokens.find((t) => t.key === selectedKey) || wordTokens[0];

  function isTokenMastered(tok) {
    if (!tok.kanjiChars || tok.kanjiChars.length === 0) return true;
    return tok.kanjiChars.every((ch) => Boolean(masteredKanji[ch]));
  }

  async function toggleRecording() {
    if (isRecording && recorderRef.current) {
      recorderRef.current.stop();
      setIsRecording(false);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const rec = new MediaRecorder(stream);
      chunksRef.current = [];
      rec.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      rec.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        setRecordedUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
      };
      recorderRef.current = rec;
      rec.start();
      setIsRecording(true);
      setMicNote('Sedang merekam suara Anda... Bacalah kalimat Jepang di atas lalu tekan Berhenti.');
    } catch {
      setMicNote('Izin mikrofon belum diaktifkan di browser. Anda tetap bisa berlatih Shadowing dengan mendengarkan audio Native TTS.');
    }
  }

  const inspectedMastered = isTokenMastered(inspected);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* STEP 1-3 BLIND-FIRST LISTENING STUDIO */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
          <div>
            <span className="badge badge-keisei">{story.comprehensionRate}</span>
            <h2 style={{ fontSize: 20, marginTop: 6 }}>{story.title}</h2>
          </div>

          <div style={{ display: 'inline-flex', gap: 4, padding: 4, borderRadius: 12, background: 'var(--color-bg-subtle)' }}>
            {[
              [1, '1. Blind Audio'],
              [2, '2. Kuis Paham'],
              [3, '3. Teks & Shadowing']
            ].map(([st, label]) => (
              <button
                key={st}
                type="button"
                onClick={() => setListenStep(st)}
                style={{
                  padding: '6px 11px',
                  borderRadius: 9,
                  border: 'none',
                  fontSize: 12,
                  fontWeight: 600,
                  background: listenStep === st ? 'var(--color-semantic-keisei)' : 'transparent',
                  color: listenStep === st ? '#FFFFFF' : 'var(--color-ink-secondary)'
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {listenStep === 1 && (
          <div className="card-canvas" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
            <div style={{ maxWidth: 640 }}>
              <div style={{ fontWeight: 700, fontSize: 15 }}>🎧 Langkah 1: Dengarkan Tanpa Melihat Teks</div>
              <div style={{ fontSize: 13, color: 'var(--color-ink-secondary)', marginTop: 2 }}>
                Jangan langsung membaca transkrip! Putar suara Jepang terlebih dahulu agar telinga menangkap ritme partikel dan kata kerja secara aktif.
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" className="btn btn-primary" onClick={() => speakJapanese(story.audioText, 0.88)}>
                ▶ Putar Audio Jepang
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => setListenStep(2)}>
                Jawab Kuis →
              </button>
            </div>
          </div>
        )}

        {listenStep === 2 && (
          <div className="card-canvas" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-ink-keisei)' }}>
              KUIS PEMAHAMAN AUDIO: {story.quizQuestion}
            </div>
            <div className="grid-3">
              {story.quizOptions.map((opt) => {
                const picked = quizAnswer === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setQuizAnswer(opt.id);
                      if (opt.correct) setListenStep(3);
                    }}
                    className="btn btn-subtle"
                    style={{
                      justifyContent: 'flex-start',
                      textAlign: 'left',
                      background: picked
                        ? opt.correct
                          ? 'var(--color-semantic-bushu-soft)'
                          : 'var(--color-accent-hanko-soft)'
                        : 'var(--color-bg-surface)',
                      borderColor: picked
                        ? opt.correct
                          ? 'var(--color-semantic-bushu)'
                          : 'var(--color-accent-hanko)'
                        : 'var(--color-border-subtle)'
                    }}
                  >
                    {opt.text}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* DYNAMIC FURIGANA READER + WORD/BUSHU INSPECTOR */}
      <div className="split-studio">
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <span className="badge badge-bushu">Dynamic Furigana Reader (Terhubung FSRS)</span>
            <label style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12.5, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={dynamicFurigana}
                onChange={(e) => setDynamicFurigana(e.target.checked)}
              />
              <span>Sembunyikan Furigana pada Kanji Dikuasai</span>
            </label>
          </div>

          <div className="story-flow" style={{ filter: listenStep === 1 ? 'blur(5px)' : 'none', transition: 'filter 0.25s ease' }}>
            {story.tokens.map((tok, idx) => {
              if (tok.type === 'plain') {
                return <span key={idx} className="font-jp" style={{ fontSize: 22, paddingBottom: 4 }}>{tok.text}</span>;
              }
              if (tok.type === 'particle') {
                return (
                  <span
                    key={idx}
                    className="font-jp"
                    style={{ fontSize: 19, fontWeight: 700, color: 'var(--color-ink-particle)', padding: '0 4px 4px' }}
                  >
                    {tok.text}
                  </span>
                );
              }
              const mastered = isTokenMastered(tok);
              const selected = tok.key === selectedKey;
              const showRuby = !dynamicFurigana || !mastered || selected;

              return (
                <button
                  key={tok.key}
                  type="button"
                  onClick={() => {
                    setSelectedKey(tok.key);
                    if (listenStep === 1) setListenStep(3);
                    speakJapanese(tok.ruby || tok.word, 0.92);
                  }}
                  className={`ruby-token ${selected ? 'selected' : ''}`}
                >
                  <span className="ruby-top">{showRuby ? tok.ruby : ''}</span>
                  <span className={`ruby-word ${mastered && tok.kanjiChars.length > 0 ? 'mastered' : ''}`}>
                    {tok.word}
                  </span>
                </button>
              );
            })}
          </div>

          {listenStep === 1 && (
            <div style={{ fontSize: 12, color: 'var(--color-ink-hanko)', fontWeight: 600 }}>
              * Teks sengaja diburamkan selama Mode Blind Audio. Klik &ldquo;3. Teks &amp; Shadowing&rdquo; atau jawab kuis untuk membuka transkrip!
            </div>
          )}

          {/* Shadowing Controls */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <button type="button" className="btn btn-subtle" onClick={() => speakJapanese(story.audioText, 0.85)}>
                🔊 Putar Kalimat Utuh
              </button>
              <button
                type="button"
                className={`btn ${isRecording ? 'btn-primary' : 'btn-secondary'}`}
                onClick={toggleRecording}
              >
                {isRecording ? '⏹ Hentikan Rekaman' : '🎙️ Rekam Suara Shadowing'}
              </button>
            </div>

            {recordedUrl && (
              <audio controls src={recordedUrl} style={{ height: 34, maxWidth: 220 }} />
            )}
          </div>

          {micNote && (
            <div style={{ fontSize: 12, color: 'var(--color-ink-secondary)' }}>{micNote}</div>
          )}
        </div>

        {/* INSPECTOR PANEL */}
        <div className="card" style={{ borderColor: 'var(--color-border-strong)', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-ink-hanko)' }}>
              Inspector Kata &amp; Dekonstruksi
            </span>
            <span className={`badge ${inspectedMastered ? 'badge-bushu' : 'badge-keisei'}`}>
              {inspectedMastered ? 'Dikuasai (Furigana Off)' : 'Kata Baru (+1)'}
            </span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div className="font-jp" style={{ fontSize: 13, color: 'var(--color-ink-secondary)' }}>{inspected.ruby}</div>
              <div className="font-kyokasho" style={{ fontSize: 36, fontWeight: 600, lineHeight: 1.2 }}>{inspected.word}</div>
              <div style={{ fontSize: 15, fontWeight: 700, marginTop: 2 }}>{inspected.mean}</div>
            </div>
            <button type="button" className="btn btn-subtle btn-icon" onClick={() => speakJapanese(inspected.ruby || inspected.word)}>
              🔊 Ucapkan
            </button>
          </div>

          <div className="card-subtle" style={{ fontSize: 13 }}>
            <div style={{ fontWeight: 700, color: 'var(--color-ink-bushu)', marginBottom: 3 }}>Pecahan Komponen Bushu:</div>
            <div>{inspected.bushu}</div>
          </div>

          {inspected.kanjiChars && inspected.kanjiChars.length > 0 && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onToggleKanjiMastery(inspected.kanjiChars, !inspectedMastered)}
            >
              {inspectedMastered
                ? 'Tandai Lupa → Munculkan Furigana & Masuk Antrean FSRS'
                : '✓ Tandai Sudah Hafal → Sembunyikan Furigana'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
