import { Text, TouchableOpacity, TouchableOpacityProps } from 'react-native'

interface BtnProps extends TouchableOpacityProps {
    label: string
    variant?: 'primary' | 'outline'
}

export default function Button({ label, variant = 'primary', ...props }: BtnProps) {
    const primary = variant === 'primary'

    return (
        <TouchableOpacity
            className={`h-12 items-center justify-center rounded-full ${primary ? 'bg-[#e60023]' : 'border border-[#e60023] bg-white'}`}
            {...props}
        >
            <Text className={`text-base font-bold ${primary ? 'text-white' : 'text-[#e60023]'}`}>{label}</Text>
        </TouchableOpacity>
    )
}
