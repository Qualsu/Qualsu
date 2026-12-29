import type { ReactNode } from "react";

function highlight(code: string) {
    const tokens = /("[^"]*"|<[^\n>]+>|#include|\b(?:int|return|while|func|if|end|for|to|App)\b|\b\d+\b|\w+(?=\())/g;

    return code.split(tokens).map((token, index, parts) => {
        if (index % 2 === 0) return token;
        if (token.startsWith('"') || token.startsWith("<")) return <span key={index} className="text-green-300">{token}</span>;
        if (/^\d/.test(token)) return <span key={index} className="text-orange-300">{token}</span>;
        if (parts[index + 1].startsWith("(")) return <span key={index} className="text-sky-300">{token}</span>;
        return <span key={index} className="text-purple-300">{token}</span>;
    });
}

export function WindowBar({ title }: { title: string }) {
    return (
        <div className="relative flex items-center justify-center bg-[#222228] py-2 text-white/65">
            <div className="absolute left-5 flex gap-2" aria-hidden="true">
                <span className="size-3 rounded-full bg-red-400" />
                <span className="size-3 rounded-full bg-amber-300" />
                <span className="size-3 rounded-full bg-green-400" />
            </div>
            {title}
        </div>
    );
}

type CodePreviewProps = {
    file: string;
    code: string;
    children: ReactNode;
};

export default function CodePreview({ file, code, children }: CodePreviewProps) {
    return (
        <div className="flex min-w-0 flex-1 flex-col font-mono text-[min(1.15vw,2dvh)]">
            <div className="w-11/12 overflow-hidden rounded-2xl bg-[#14141b]">
                <WindowBar title={file} />
                <pre className="p-[min(2rem,4dvh)] leading-relaxed"><code>{highlight(code)}</code></pre>
            </div>
            {children}
        </div>
    );
}
