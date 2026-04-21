export interface Card {
  id: string;
  icon: string;
  title: string;
  description: string;
  tags: string[];
}

export interface Stat {
  value: string;
  label: string;
}

export interface ContactButton {
  label: string;
  icon: string;
  href: string;
  primary?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}
