import Button from './Button';
import Card from './Card';
import TextInput from './TextInput';

function Controls({
    input,
    setInput,
    onSubmit,
    disabled,
    placeholder,
    onSkip,
    onReset,
}: {
    input: string;
    setInput: (v: string) => void;
    onSubmit: () => void;
    disabled?: boolean;
    placeholder?: string;
    onSkip: () => void;
    onReset: () => void;
}) {
    const handleKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') onSubmit();
    };
    return (
        <Card>
            <div className="flex flex-col sm:flex-row items-stretch gap-3">
                <div className="flex-1">
                    <TextInput
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={handleKey}
                        placeholder={placeholder}
                        disabled={disabled}
                    />
                </div>
                <div className="flex gap-2">
                    <Button onClick={onSubmit} className="border-blue-600 text-blue-700">
                        Submit
                    </Button>
                    <Button onClick={onSkip} className="border-amber-600 text-amber-700">
                        Skip Turn (−1)
                    </Button>
                    <Button onClick={onReset} className="border-gray-400 text-gray-700">
                        Reset
                    </Button>
                </div>
            </div>
        </Card>
    );
}

export default Controls;
