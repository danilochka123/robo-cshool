import './Forms.scss'
import {useForm} from "react-hook-form";
import {formSchema} from './forms.schema.ts'
import type {FormType} from './forms.schema.ts'
import {zodResolver} from "@hookform/resolvers/zod";
import InputPhone from "../../components/InputPhone";

const Forms = () => {
  const {
    register,
    control,
    handleSubmit,
    formState: {errors}
  } = useForm<FormType>({
    resolver: zodResolver(formSchema),
    defaultValues: {phone: ""}
  })

  const onSubmit = (data: FormType) => {
    const cleanData = {
      ...data,
      phone: data.phone.replace(/\D/g, '')
    }
    console.log('отправлено на сервер:', cleanData)
  }

  return (
    <section
      className='forms'
      id='forms'
    >
      <div className="forms__inner container-mini">
        <div className="forms__info">
          <h3 className="forms__title">Запишитесь на курс <br/> со скидкой 10%</h3>
          <p
            className="forms__description"
          >Акция действительна до 10 марта 2022 года
          </p>
        </div>

        <form
          action="" className="forms__form" onSubmit={handleSubmit(onSubmit)}
        >
          <input
            type="text" placeholder='Имя' autoComplete='on'
            className='forms__form-input'
            {...register("name")}
          />
          {errors.name && <p className='forms__form-error'>{errors.name.message}</p>}


          <InputPhone
            control={control}
          />
          {errors.phone && <p className='forms__form-error'>{errors.phone.message}</p>}

          <input
            type="text" placeholder='E-mail' autoComplete='on'
            className='forms__form-input'
            {...register('email')}
          />
          {errors.email && <p className='forms__form-error'>{errors.email.message}</p>}


          <button
            type='submit'
            className='forms__form-button'
          >Оформить заявку</button>
        </form>
      </div>
    </section>
  )
}

export default Forms