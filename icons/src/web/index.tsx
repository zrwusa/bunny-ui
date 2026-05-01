import {
  ChevronDown,
  Heart,
  Key,
  type LucideIcon,
  MessageCircle,
  Play,
  Share2,
  Tag,
  ThumbsUp,
  User,
  Users,
  X,
} from 'lucide-react';
import type { ComponentProps } from 'react';
import { type IconName, iconRegistry } from '../registry';

export type { IconName } from '../registry';
export type { LucideIcon, LucideProps } from 'lucide-react';

export { ChevronDown, Heart, Key, MessageCircle, Play, Share2, Tag, ThumbsUp, User, Users, X };

const webIconMap = {
  chevronDown: ChevronDown,
  heart: Heart,
  share: Share2,
  profile: User,
  social: Users,
  close: X,
} as const satisfies Partial<Record<IconName, LucideIcon>>;

export interface IconProps extends Omit<ComponentProps<LucideIcon>, 'ref'> {
  name: keyof typeof webIconMap;
}

/**
 * Governed web icon entrypoint.
 *
 * Named Lucide exports are kept for migration parity with the frozen
 * `@vfh/icons/web` package. New shared icon usage should prefer this wrapper
 * when the icon can be represented by the Bunny registry.
 */
export function Icon({ name, ...props }: IconProps) {
  const Component = webIconMap[name];
  return <Component aria-hidden="true" focusable="false" {...props} />;
}

export { iconRegistry, webIconMap };
