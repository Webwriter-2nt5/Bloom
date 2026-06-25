import { Flower, Scissors, Mountain, Droplets, TreePine, Sun, MapPin, Leaf } from 'lucide-react';

export function getIcon(name: string, props: any = {}) {
  switch (name) {
    case 'Flower': return <Flower {...props} />;
    case 'Scissors': return <Scissors {...props} />;
    case 'Mountain': return <Mountain {...props} />;
    case 'Droplets': return <Droplets {...props} />;
    case 'TreePine': return <TreePine {...props} />;
    case 'Sun': return <Sun {...props} />;
    case 'MapPin': return <MapPin {...props} />;
    default: return <Leaf {...props} />;
  }
}
