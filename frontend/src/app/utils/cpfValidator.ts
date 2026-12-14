import { ValidatorFn, AbstractControl, ValidationErrors } from '@angular/forms';
import { validate } from 'gerador-validador-cpf';

export function cpfValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const cpf = control.value;

    if (!cpf) {
      return null;
    }

    return validate(cpf) ? null : { invalidCPF: true };
  };
}