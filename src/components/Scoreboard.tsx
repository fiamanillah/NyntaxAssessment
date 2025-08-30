import type { Player } from '../types/types';
import Badge from './Badge';
import Card from './Card';

function Scoreboard({
    players,
    scores,
    currentPlayer,
    secondsLeft,
}: {
    players: Player[];
    scores: number[];
    currentPlayer: number;
    secondsLeft: number;
}) {
    return (
        <Card>
            <div className="flex items-center justify-between gap-4">
                {players.map((p, idx) => (
                    <div
                        key={p.id}
                        className={`flex-1 ${idx === currentPlayer ? '' : 'opacity-70'}`}
                    >
                        <div className="flex items-center gap-2">
                            <h3 className="text-lg font-semibold">{p.name}</h3>
                            {idx === currentPlayer && (
                                <Badge className="border-blue-500 text-blue-600">Your turn</Badge>
                            )}
                        </div>
                        <div className="mt-1 text-3xl font-bold">{scores[idx]}</div>
                        {idx === currentPlayer && (
                            <div className="mt-1 text-sm">
                                Time left: <span className="font-semibold">{secondsLeft}s</span>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </Card>
    );
}

export default Scoreboard;
