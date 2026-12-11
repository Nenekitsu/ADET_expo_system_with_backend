import Svg, { Defs, LinearGradient, Stop, Text as SvgText } from 'react-native-svg';

type Props = { text: string; size?: number };

export default function GradientText({ text, size = 32 }: Props) {
  const width = size * 3.8;
  const height = size * 1.25;

  return (
    <Svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <Defs>
        <LinearGradient id="vibely-wordmark" x1="0%" y1="0%" x2="100%" y2="0%">
          <Stop offset="0%" stopColor="#C347EA" />
          <Stop offset="55%" stopColor="#8545E9" />
          <Stop offset="100%" stopColor="#168FF0" />
        </LinearGradient>
      </Defs>
      <SvgText
        x="0"
        y={size}
        fill="url(#vibely-wordmark)"
        fontSize={size}
        fontWeight="900"
        letterSpacing={-size * 0.045}
      >
        {text}
      </SvgText>
    </Svg>
  );
}
