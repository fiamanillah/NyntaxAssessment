import { lastChar } from '../utils/utils';
import Badge from './Badge';
import Card from './Card';

function RuleBar({ lastWord, minLen }: { lastWord: string | null; minLen: number }) {
    const needStart = lastWord ? lastChar(lastWord) : null;
    return (
        <Card className="bg-gradient-to-r from-indigo-50 to-blue-50">
            <div className="flex flex-wrap items-center gap-3 text-sm">
                <Badge className="border-gray-300">Min length: {minLen}</Badge>
                <Badge className="border-gray-300">No repeats</Badge>
                <Badge className="border-gray-300">English words only</Badge>
                {needStart ? (
                    <Badge className="border-green-500 text-green-700">
                        Must start with "{needStart}"
                    </Badge>
                ) : (
                    <Badge className="border-purple-500 text-purple-700">Any starting letter</Badge>
                )}
            </div>
        </Card>
    );
}

export default RuleBar;
