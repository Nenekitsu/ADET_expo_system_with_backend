import { ReactNode } from 'react';
import { Image, Text, View } from 'react-native';

type Props = { title: string; description: string; image?: string; author?: string; edited?: boolean; actions?: ReactNode; compact?: boolean; surface?: 'white' | 'glass' };
export default function Card({ title, description, image, author, edited, actions, compact = false, surface = 'white' }: Props) {
  const name = author || 'Unknown';
  const glass = surface === 'glass';
  return <View style={{ overflow: 'hidden', backgroundColor: glass ? 'rgba(255,255,255,0.10)' : '#FFFFFF' }}>
    <View className={`flex-row items-center ${compact ? 'p-2' : 'p-3'}`}><View className={`mr-2 items-center justify-center rounded-full ${glass ? 'bg-white/20' : 'bg-[#DC2626]'} ${compact ? 'h-7 w-7' : 'h-9 w-9'}`}><Text className="font-bold text-white">{name[0].toUpperCase()}</Text></View><Text numberOfLines={1} className={`flex-1 font-bold ${compact ? 'text-xs' : ''} ${glass ? 'text-white' : 'text-zinc-900'}`}>{name}</Text>{actions}</View>
    {image && <Image source={{ uri: image }} className={`${compact ? 'h-40' : 'h-64'} w-full bg-gray-200`} resizeMode="cover"/>}
    <View className={`gap-1 ${compact ? 'p-3' : 'p-4'}`}><Text numberOfLines={2} className={`${compact ? 'text-sm' : 'text-lg'} font-bold ${glass ? 'text-white' : 'text-zinc-900'}`}>{title}</Text><Text numberOfLines={compact ? 2 : undefined} className={glass ? 'text-white/85' : 'text-zinc-700'}>{description}</Text>{edited && <Text className={glass ? 'text-xs text-white/60' : 'text-xs text-gray-500'}>(edited)</Text>}</View>
  </View>;
}
