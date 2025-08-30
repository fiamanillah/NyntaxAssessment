import type { HistoryEntry } from '../types/types';
import Badge from './Badge';
import Card from './Card';

function HistoryList({ words }: { words: HistoryEntry[] }) {
    return (
        <Card>
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Word History</h3>
                <Badge className="border-gray-300 text-gray-600">{words.length} used</Badge>
            </div>
            <ol className="mt-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-2 list-decimal list-inside">
                {words.map((w, i) => (
                    <li
                        key={i}
                        title={w.meaning || 'No meaning cached'}
                        className="px-3 py-2 rounded-lg border bg-gray-50"
                    >
                        <div className="flex items-center justify-between">
                            <span className="font-medium">{w.text}</span>
                            <span className="text-xs text-gray-500">by {w.playerName}</span>
                        </div>
                        {w.meaning && (
                            <p className="mt-1 text-xs text-gray-600 line-clamp-2">{w.meaning}</p>
                        )}
                    </li>
                ))}
            </ol>
        </Card>
    );
}

export default HistoryList;
