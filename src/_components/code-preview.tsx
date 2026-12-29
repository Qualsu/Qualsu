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
        <div className="flex items-center gap-2 bg-[#222228] px-3 py-2 text-white/65 sm:gap-3">
            <div className="flex shrink-0 gap-1.5 sm:gap-2" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-red-400 sm:size-3" />
                <span className="size-2.5 rounded-full bg-amber-300 sm:size-3" />
                <span className="size-2.5 rounded-full bg-green-400 sm:size-3" />
            </div>
            <span className="flex-1 text-center">{title}</span>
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
        <div className="flex w-full min-w-0 flex-col font-mono text-xs sm:text-sm lg:flex-1 xl:text-base">
            <div className="w-11/12 overflow-hidden rounded-2xl bg-[#14141b]">
                <WindowBar title={file} />
                <pre className="overflow-x-auto p-3 leading-relaxed sm:p-6 xl:p-8"><code>{highlight(code)}</code></pre>
            </div>
            {children}
        </div>
    );
}
