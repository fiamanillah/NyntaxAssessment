import { useEffect, useMemo, useState } from 'react';
import Scoreboard from './components/Scoreboard';
import type { HistoryEntry, Player } from './types/types';
import HistoryList from './components/HistoryList';
import { lastChar, lookupWordMeaning, normalize } from './utils/utils';
import RuleBar from './components/RuleBar';
import Controls from './components/Controls';
import Settings from './components/Settings';
import { useInterval } from './hooks/useInterval';

/**
 * Multiplayer Shiritori Game React + TypeScript App
 */

// ----------------------------- Main App -----------------------------
export default function App() {
    const [players] = useState<Player[]>([
        { id: 1, name: 'Player 1' },
        { id: 2, name: 'Player 2' },
    ]);
    const [scores, setScores] = useState<number[]>([0, 0]);
    const [currentPlayer, setCurrentPlayer] = useState(0);
    const [turnSeconds, setTurnSeconds] = useState(15);
    const [minWordLen, setMinWordLen] = useState(4);
    const [secondsLeft, setSecondsLeft] = useState(turnSeconds);
    const [input, setInput] = useState('');
    const [history, setHistory] = useState<HistoryEntry[]>([]);
    const [status, setStatus] = useState('');
    const [loading, setLoading] = useState(false);

    const lastWord = history.length ? history[history.length - 1].text : null;
    const requiredStart = lastWord ? lastChar(lastWord) : null;
    const used = useMemo(() => new Set(history.map(h => normalize(h.text))), [history]);

    useEffect(() => {
        setSecondsLeft(turnSeconds);
    }, [turnSeconds, currentPlayer]);

    useInterval(
        () => {
            setSecondsLeft(s => {
                if (s <= 1) {
                    punishAndSwitch("⏳ Time's up! −1 point.");
                    return turnSeconds;
                }
                return s - 1;
            });
        },
        1000,
        true
    );

    function switchPlayer() {
        setCurrentPlayer(p => (p + 1) % players.length);
        setSecondsLeft(turnSeconds);
    }

    function mutateScore(idx: number, delta: number) {
        setScores(sc => sc.map((v, i) => (i === idx ? v + delta : v)));
    }

    function punishAndSwitch(msg: string) {
        setStatus(msg);
        mutateScore(currentPlayer, -1);
        switchPlayer();
        setInput('');
    }

    async function handleSubmit() {
        if (loading) return;
        const raw = input;
        const word = normalize(raw);

        if (!word || word.length < minWordLen) {
            return punishAndSwitch(`❌ Word must be at least ${minWordLen} letters.`);
        }
        if (/[^a-zA-Z]/.test(word)) {
            return punishAndSwitch('❌ Letters A–Z only, no spaces or symbols.');
        }
        if (requiredStart && word[0] !== requiredStart) {
            return punishAndSwitch(`❌ Must start with "${requiredStart}".`);
        }
        if (used.has(word)) {
            return punishAndSwitch('❌ Already used.');
        }

        setLoading(true);
        const res = await lookupWordMeaning(word);
        setLoading(false);

        if (!res.ok) {
            return punishAndSwitch('❌ Not found in dictionary (invalid word).');
        }

        const entry: HistoryEntry = {
            text: word,
            meaning: res.meaning,
            playerIdx: currentPlayer,
            playerName: players[currentPlayer].name,
        };
        setHistory(h => [...h, entry]);
        mutateScore(currentPlayer, +1);
        setStatus('✅ Nice! +1 point.');
        setInput('');
        switchPlayer();
    }

    function handleSkip() {
        punishAndSwitch('↩️ Skipped turn. −1 point.');
    }

    function handleReset() {
        setScores([0, 0]);
        setCurrentPlayer(0);
        setSecondsLeft(turnSeconds);
        setInput('');
        setHistory([]);
        setStatus('Game reset.');
    }

    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-slate-50 to-blue-50 text-slate-900">
            <div className="max-w-5xl mx-auto px-4 py-8">
                <header className="mb-6">
                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                        Shiritori — Two Players
                    </h1>
                    <p className="mt-1 text-sm text-gray-600">
                        Dictionary validation via{' '}
                        <a
                            className="underline"
                            href="https://dictionaryapi.dev/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            DictionaryAPI
                        </a>
                        . No API key needed.
                    </p>
                </header>

                <Scoreboard
                    players={players}
                    scores={scores}
                    currentPlayer={currentPlayer}
                    secondsLeft={secondsLeft}
                />

                <div className="mt-4 grid gap-4">
                    <RuleBar lastWord={lastWord} minLen={minWordLen} />
                    <Settings
                        turnSeconds={turnSeconds}
                        setTurnSeconds={setTurnSeconds}
                        minWordLen={minWordLen}
                        setMinWordLen={setMinWordLen}
                    />
                    <Controls
                        input={input}
                        setInput={setInput}
                        onSubmit={handleSubmit}
                        onSkip={handleSkip}
                        onReset={handleReset}
                        disabled={loading}
                        placeholder={
                            requiredStart ? `Start with "${requiredStart}"…` : 'Type your word…'
                        }
                    />
                    {status && (
                        <div className="text-sm px-3 py-2 rounded-lg border bg-white shadow-sm">
                            {status}
                        </div>
                    )}
                    <HistoryList words={history} />
                </div>
            </div>
        </div>
    );
}
