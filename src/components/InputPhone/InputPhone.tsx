import './InputPhone.scss'
import {Controller} from "react-hook-form";
import {IMaskInput} from "react-imask";
import {useState} from "react";
import type {InputPhoneProps, PlaceholderType} from "./types.ts";

const InputPhone = (props: InputPhoneProps) => {
  const [placeholder, setPlaceholder] = useState<PlaceholderType>('Телефон')

  const {control} = props

  return (
    <>
      <Controller
        name='phone'
        control={control}
        render={({field}) => (
          <IMaskInput
            {...field}
            mask="+{7}(000)000-00-00"
            unmask={false}
            onAccept={(value: string) => field.onChange(value)}
            onFocus={() => setPlaceholder("+7(___)___-__-__")}
            onBlur={() => setPlaceholder("Телефон")}
            placeholder={placeholder}
            autoComplete='on'
            className='forms__form-input forms__form-input--phone'
          />
        )}
      />
    </>
  )
}

export default InputPhone