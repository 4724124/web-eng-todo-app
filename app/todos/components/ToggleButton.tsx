"use client";

type ToggleButtonProps = {
    id: number;
    completed: boolean;
};

export function ToggleButton({ id,completed }: ToggleButtonProps) {

    const word = completed ? "未完了" : "完了";

    const handleClick = () => {
        console.log(id);
    }

    return (
        <button onClick={handleClick}>
            {word}
        </button>
    );
}