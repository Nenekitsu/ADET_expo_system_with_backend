import { LinearGradient } from 'expo-linear-gradient'
import { Text, TouchableOpacity, TouchableOpacityProps } from 'react-native'
interface BtnProps extends TouchableOpacityProps { label: string; variant?: 'primary' | 'outline' }
export default function Button({ label, variant = 'primary', ...props }: BtnProps) {
 const primary = variant === 'primary';
 return <TouchableOpacity style={{ minHeight: 48, paddingHorizontal: 18, alignItems: 'center', justifyContent: 'center', borderRadius: 999, overflow: 'hidden', backgroundColor: primary ? undefined : '#FFFFFF', borderWidth: primary ? 0 : 1, borderColor: '#C43C3D', shadowColor: '#7F1D1D', shadowOpacity: primary ? 0.28 : 0.08, shadowRadius: 10, shadowOffset: { width: 0, height: 5 }, elevation: primary ? 3 : 1, opacity: props.disabled ? 0.65 : 1 }} {...props}>
  {primary && <LinearGradient colors={['#FF6B78', '#D93850', '#8F182B']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 }}/>}
  <Text style={{ fontSize: 15, fontWeight: '800', color: primary ? '#fff' : '#7F1D1D' }}>{label}</Text>
 </TouchableOpacity>
}
