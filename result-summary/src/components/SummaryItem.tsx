type Props = {
    icon: string;
    title: string;
    value: number;
    color: string;
}

export default function SummaryItem(
    { icon, title, value, color }: Props
) {
    return <div className="flex justify-between p-3 rounded-xl"
        style={{
            backgroundColor: `color-mix(in srgb, var(--color-${color}) 10%, transparent)`
        }}
    >
        <div className="flex gap-2">
            <img src={icon} />
            <span className="font-medium text-sm"
            style={{
                color: `var(--color-${color})`
            }}>{title}</span>
        </div>
        <div className="text-base self-center">
            <span className="font-bold">{value}</span>
            <span className="text-gray-400"> / 100</span>
        </div>
    </div>
}