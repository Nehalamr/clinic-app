import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { ControlValueAccessor, NgControl } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-custom-input',
  imports: [MatFormFieldModule, MatInputModule],
  templateUrl: './custom-input.html',
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class CustomInput implements ControlValueAccessor {
  label = input.required<string>();
  type = input('text');

  value = signal<string | number | null>('');
  disabled = signal(false);
  ngControl = inject(NgControl, { self: true });

  matcher: ErrorStateMatcher = {
    isErrorState: () => !!(this.ngControl.invalid && this.ngControl.touched),
  };

  onChange: (value: string | number | null) => void = () => {};
  onTouched: () => void = () => {};

  constructor() {
    this.ngControl.valueAccessor = this;
  }

  writeValue(value: string | number | null) { this.value.set(value); }
  registerOnChange(fn: (value: string | number | null) => void) { this.onChange = fn; }
  registerOnTouched(fn: () => void) { this.onTouched = fn; }
  setDisabledState(isDisabled: boolean) { this.disabled.set(isDisabled); }

  typing(text: string) {
    const value = this.type() === 'number' ? (text === '' ? null : Number(text)) : text;
    this.value.set(value);
    this.onChange(value);
  }
}