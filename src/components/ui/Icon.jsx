import {
  AudioWaveform, BadgeCheck, BookOpen, Brain, Carrot, Compass, Droplets, Eye, Feather,
  Fingerprint, FlaskConical, Flower, Flower2, Footprints, Gem, Hand, Heart, HeartHandshake,
  HeartPulse, Home, Layers, Leaf, Magnet, MonitorSmartphone, Moon, Orbit, ShieldCheck,
  Sparkles, Sprout, Target, Wind, Zap,
} from 'lucide-react';

const icons = {
  AudioWaveform, BadgeCheck, BookOpen, Brain, Carrot, Compass, Droplets, Eye, Feather,
  Fingerprint, FlaskConical, Flower, Flower2, Footprints, Gem, Hand, Heart, HeartHandshake,
  HeartPulse, Home, Layers, Leaf, Magnet, MonitorSmartphone, Moon, Orbit, ShieldCheck,
  Sparkles, Sprout, Target, Wind, Zap,
};

export default function Icon({ name, ...props }) {
  const Cmp = icons[name] || Sparkles;
  return <Cmp aria-hidden="true" {...props} />;
}
