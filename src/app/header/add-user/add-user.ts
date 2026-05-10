import { Component, output, Output, signal } from '@angular/core';
import { User } from '../../../models/users';
import { AbstractControl, Form, FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { email, maxLength } from '@angular/forms/signals';

@Component({
  selector: 'app-add-user',
  imports: [ReactiveFormsModule],
  templateUrl: './add-user.html',
  styleUrl: './add-user.css',
})
export class AddUser {

  cancel = output<void>();
  add = output<User>();

   categoriesList = [
    'Sport',
    'Music',
    'Coding',
    'Travel'
  ];

  matchPasswords(group: AbstractControl) {

  const password =
    group.get('password')?.value;

  const confirmPassword =
    group.get('confirmPassword')?.value;

  return password === confirmPassword
    ? null
    : { passwordsMismatch: true };

}

  form = new FormGroup({
    name: new FormGroup({
      first: new FormControl('', [Validators.required, Validators.maxLength(18)]),
      last: new FormControl('', [Validators.required, Validators.maxLength(18)])
    }),
    email: new FormControl('', Validators.email),
    credentails: new FormGroup({
      password: new FormControl('', Validators.minLength(8)),
      confirmPassword: new FormControl('', Validators.minLength(8)),
    }, { validators: this.matchPasswords }),
    categories: new FormArray(
      this.categoriesList.map(() => new FormControl(false))
    )

  })

 onSubmit() {

  if (this.form.invalid) {
    this.form.markAllAsTouched();
    return;
  }

  const formValue = this.form.value;

  const selectedCategories =
    (formValue.categories ?? [])
      .map((checked, index) =>
        checked ? this.categoriesList[index] : null
      )
      .filter((x): x is string => x !== null);

  const newUser: User = {
    id: 0,
    firstName: formValue.name?.first || "",
    lastName: formValue.name?.last || "",
    email: formValue.email!,
    img:'assets/user4.png',
    categories: selectedCategories
  };

  this.add.emit(newUser);

  this.cancel.emit();

  // איפוס טופס
  this.form.reset();
  this.form.markAsPristine();
  this.form.markAsUntouched();
}


 onCancel() {

  this.form.reset();
  this.form.markAsPristine();
  this.form.markAsUntouched();

  this.cancel.emit();
}
}
