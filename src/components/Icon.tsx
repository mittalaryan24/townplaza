import { Snowflake, Wifi, Tv, Droplets, Clock, Sparkles, Zap, Heart, type LucideProps } from "lucide-react";

const map = { snowflake: Snowflake, wifi: Wifi, tv: Tv, droplets: Droplets, clock: Clock, sparkles: Sparkles, zap: Zap, heart: Heart };
export default function Icon({ name, ...p }: { name: keyof typeof map } & LucideProps) {
  const C = map[name];
  return <C {...p} />;
}
