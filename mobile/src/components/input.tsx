import { Text, TextInput, TextInputProps, View } from 'react-native'

interface InputProps extends TextInputProps {
    label: string
}

export default function Input({ label, ...props }: InputProps) {
    return (
        <View>
            <Text className='mb-1 font-semibold text-gray-700'>{label}</Text>
            <TextInput
                className='rounded-2xl bg-gray-100 px-4 py-3 text-base'
                placeholderTextColor='#999'
                {...props}
            />
        </View>
    )
}
