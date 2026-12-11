import { Text, TextInput, TextInputProps, View } from 'react-native'

interface InputProps extends TextInputProps {
    label: string
}

export default function Input({ label, ...props }: InputProps) {
    return (
        <View>
            <Text className="mb-1 font-semibold text-gray-700">{label}</Text>
            <TextInput
                style={{ borderRadius: 16, paddingHorizontal: 16, paddingVertical: 13, fontSize: 16, color: '#3F0A12', backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: 'rgba(153,27,27,0.24)' }}
                placeholderTextColor='#9F1239'
                {...props}
            />
        </View>
    )
}
