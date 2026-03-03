import { FieldOtp } from './field-otp';
import { FieldText } from './field-text';

export const fieldComponents = {
  text: FieldText,
  email: FieldText,
  otp: FieldOtp,
} as const;

export type FieldType = keyof typeof fieldComponents;
export type FieldComponent<TFieldType extends FieldType> =
  (typeof fieldComponents)[TFieldType];

export type FieldComponentProps<TFieldType extends FieldType> =
  React.ComponentProps<FieldComponent<TFieldType>>;
