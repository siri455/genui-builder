export type ComponentType =
  | 'card'
  | 'chart'
  | 'table'
  | 'form'
  | 'list'
  | 'banner'
  | 'buttonGroup';

export type CardVariant = 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'purple';

export interface CardComponent {
  id: string;
  type: 'card';
  title: string;
  value: string | number;
  subtitle?: string;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon?: string;
  variant?: CardVariant;
}

export type ChartType = 'line' | 'bar' | 'area' | 'pie';

export interface DataKeyConfig {
  key: string;
  label: string;
  color?: string;
}

export interface ChartComponent {
  id: string;
  type: 'chart';
  title: string;
  chartType: ChartType;
  xAxisKey: string;
  dataKeys: DataKeyConfig[];
  data: Array<Record<string, any>>;
  description?: string;
}

export interface TableComponent {
  id: string;
  type: 'table';
  title: string;
  description?: string;
  columns: string[];
  rows: Array<Record<string, any>>;
}

export interface FormField {
  id: string;
  name: string;
  label: string;
  type: 'text' | 'number' | 'email' | 'select' | 'textarea' | 'date' | 'checkbox';
  placeholder?: string;
  options?: string[];
  required?: boolean;
  value?: any;
}

export interface FormComponent {
  id: string;
  type: 'form';
  title: string;
  description?: string;
  submitLabel?: string;
  fields: FormField[];
}

export interface ListItem {
  id: string;
  text: string;
  status?: 'pending' | 'completed' | 'in_progress' | string;
  tag?: string;
  subtitle?: string;
}

export interface ListComponent {
  id: string;
  type: 'list';
  title: string;
  items: ListItem[];
}

export interface BannerComponent {
  id: string;
  type: 'banner';
  title: string;
  message: string;
  variant?: 'info' | 'success' | 'warning' | 'danger';
}

export interface ActionButton {
  id: string;
  label: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  actionMessage?: string;
  icon?: string;
}

export interface ButtonGroupComponent {
  id: string;
  type: 'buttonGroup';
  title?: string;
  buttons: ActionButton[];
}

export type UIComponent =
  | CardComponent
  | ChartComponent
  | TableComponent
  | FormComponent
  | ListComponent
  | BannerComponent
  | ButtonGroupComponent;

export interface UISchema {
  title: string;
  description?: string;
  category?: string;
  components: UIComponent[];
}

export interface SavedSchema {
  id: string;
  name: string;
  prompt: string;
  createdAt: string;
  schema: UISchema;
}
