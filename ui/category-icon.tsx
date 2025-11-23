import { ItemSelect } from '@/lib/db/types';
import React from 'react';
import {
  Ambulance,
  Briefcase,
  Car,
  CircleDollarSign,
  Coins,
  CreditCard,
  Dumbbell,
  FerrisWheel,
  GraduationCap,
  Heart,
  House,
  Plane,
  VenetianMask,
} from 'lucide-react';

interface IProps {
  category: ItemSelect['category'];
  className?: string;
  strokeWidth?: number;
}

export const CategoryIcon: React.FC<IProps> = ({ category, ...props }) => {
  if (!category) return <CircleDollarSign {...props} />;

  switch (category) {
    case 'work':
      return <Briefcase {...props} />;
    case 'transport':
      return <Car {...props} />;
    case 'credit':
      return <CreditCard {...props} />;
    case 'family':
      return <Heart {...props} />;
    case 'health':
      return <Ambulance {...props} />;
    case 'sport':
      return <Dumbbell {...props} />;
    case 'travel':
      return <Plane {...props} />;
    case 'utilities':
      return <House {...props} />;
    case 'entertainment':
      return <FerrisWheel {...props} />;
    case 'personal':
      return <VenetianMask {...props} />;
    case 'education':
      return <GraduationCap {...props} />;
    case 'savings':
      return <Coins {...props} />;
    case 'other':
      return <CircleDollarSign {...props} />;
    default:
      return <CircleDollarSign {...props} />;
  }
};
