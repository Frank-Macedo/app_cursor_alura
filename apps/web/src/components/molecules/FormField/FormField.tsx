import { Input, type InputProps } from '../../atoms/Input/Input'
import { Label } from '../../atoms/Label/Label'

export type FormFieldProps = {
  id: string
  label: string
  error?: string
  inputProps?: Omit<InputProps, 'id' | 'className'>
}

export function FormField({ id, label, error, inputProps }: FormFieldProps) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} className={error ? 'border-danger-bright' : undefined} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} {...inputProps} />
      {error ? (
        <p id={`${id}-err`} className="text-xs text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}
