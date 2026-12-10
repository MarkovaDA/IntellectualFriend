export interface Option<T extends string> {
  id: T;
  label: string;
}

export interface OptionGroupProps<T extends string> {
  title: string;
  options: Option<T>[];
  selected?: T;
  disabled?: boolean;
  onSelect: (id: T) => void;
}
