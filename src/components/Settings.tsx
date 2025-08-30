import Card from './Card';

function Settings({
    turnSeconds,
    setTurnSeconds,
    minWordLen,
    setMinWordLen,
}: {
    turnSeconds: number;
    setTurnSeconds: (n: number) => void;
    minWordLen: number;
    setMinWordLen: (n: number) => void;
}) {
    return (
        <Card>
            <div className="flex flex-wrap items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                    <label className="font-medium">Turn Timer (sec)</label>
                    <input
                        type="number"
                        min={3}
                        max={120}
                        value={turnSeconds}
                        onChange={e => setTurnSeconds(parseInt(e.target.value || '0', 10))}
                        className="w-24 px-3 py-2 rounded-lg border"
                    />
                </div>
                <div className="flex items-center gap-2">
                    <label className="font-medium">Min Word Length</label>
                    <input
                        type="number"
                        min={3}
                        max={10}
                        value={minWordLen}
                        onChange={e => setMinWordLen(parseInt(e.target.value || '0', 10))}
                        className="w-24 px-3 py-2 rounded-lg border"
                    />
                </div>
            </div>
        </Card>
    );
}

export default Settings;
