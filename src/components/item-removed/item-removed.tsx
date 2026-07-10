import { useEffect, useState } from "react";
import { FaTrash } from "react-icons/fa";

type ItemRemovedProps = {
    onDismiss?: () => void;
};

export function ItemRemoved({ onDismiss }: ItemRemovedProps) {
    const [isVisible, setIsVisible] = useState(true);
    const [isFading, setIsFading] = useState(false);

    useEffect(() => {
        const fadeTimer = setTimeout(() => setIsFading(true), 4500);
        const hideTimer = setTimeout(() => {
            setIsVisible(false);
            onDismiss?.();
        }, 5000);

        return () => {
            clearTimeout(fadeTimer);
            clearTimeout(hideTimer);
        };
    }, [onDismiss]);

    if (!isVisible) return null;

    return (
        <div
            className={`p-6 md:w-1/2 mx-auto transition-opacity duration-500 ${
                isFading ? "opacity-0" : "opacity-100"
            }`}
        >
            <div className="flex items-center gap-2 justify-between bg-danger p-4 rounded-md">
                <p>Item removido da lista com sucesso!</p>
                <button
                    type="button"
                    aria-label="Fechar aviso"
                    className="text-gray-100 hover:text-gray-200 cursor-pointer"
                    onClick={() => {
                        setIsFading(true);
                        setTimeout(() => {
                            setIsVisible(false);
                            onDismiss?.();
                        }, 500);
                    }}
                >
                    <FaTrash />
                </button>
            </div>
        </div>
    );
}
