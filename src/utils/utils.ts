export const normalize = (w: string) => (w || '').trim().toLowerCase();
export const lastChar = (w: string) => (w && w.length ? w[w.length - 1] : '');

export async function lookupWordMeaning(word: string): Promise<{ ok: boolean; meaning?: string }> {
    try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/${encodeURIComponent(word)}`);
        if (!res.ok) return { ok: false };
        const data = await res.json();
        const first = data?.[0];
        const meaning = first?.meanings?.[0]?.definitions?.[0]?.definition || '';
        return { ok: true, meaning };
    } catch {
        return { ok: false };
    }
}
