import type {Control} from "react-hook-form";
import type {FormType} from "../../sections/Forms/forms.schema.ts";

export type PlaceholderType = 'Телефон' | "+7(___)___-__-__"

export type InputPhoneProps = {
  control: Control<FormType>;
};