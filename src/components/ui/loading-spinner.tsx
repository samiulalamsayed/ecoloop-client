interface LoadingSpinnerProps {
    size?: "sm" | "md" | "lg";
    text?: string;
}

export default function LoadingSpinner({
    size = "md",
    text,
}: LoadingSpinnerProps) {
    const sizes = {
        sm: "h-4 w-4 border-2",
        md: "h-6 w-6 border-[3px]",
        lg: "h-10 w-10 border-4",
    };

    return (
        <div className="flex items-center gap-3">
            <div
                className={`${sizes[size]} animate-spin rounded-full border-green-100 border-t-green-600`}
            />

            {text && (
                <span className="text-sm text-gray-600">
                    {text}
                </span>
            )}
        </div>
    );
}