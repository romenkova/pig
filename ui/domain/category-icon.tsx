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
  const iconProps = { ...props, 'aria-hidden': true };

  if (!category) return <CircleDollarSign {...iconProps} />;

  switch (category) {
    case 'work':
      return <Briefcase {...iconProps} />;
    case 'transport':
      return <Car {...iconProps} />;
    case 'credit':
      return <CreditCard {...iconProps} />;
    case 'family':
      return <Heart {...iconProps} />;
    case 'health':
      return <Ambulance {...iconProps} />;
    case 'sport':
      return <Dumbbell {...iconProps} />;
    case 'travel':
      return <Plane {...iconProps} />;
    case 'utilities':
      return <House {...iconProps} />;
    case 'entertainment':
      return <FerrisWheel {...iconProps} />;
    case 'personal':
      return <VenetianMask {...iconProps} />;
    case 'education':
      return <GraduationCap {...iconProps} />;
    case 'savings':
      return <Coins {...iconProps} />;
    case 'other':
      return <CircleDollarSign {...iconProps} />;
    default:
      return <CircleDollarSign {...iconProps} />;
  }
};
