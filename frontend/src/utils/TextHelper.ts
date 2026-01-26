class TextHelper {
    calcFontSize = (length: number, base: number, min: number, max: number, step: number) => {
        const scale = Math.max(0, length) * step;
        const size = base - scale;
        return Math.max(min, Math.min(max, size));
    };
}

export default new TextHelper;
