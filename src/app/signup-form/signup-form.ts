import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NameField } from '../name-field/name-field';

@Component({
  selector: 'app-signup-form',
  imports: [FormsModule, NameField],
  templateUrl: './signup-form.html',
  styleUrl: './signup-form.css'
})
export class SignupForm {
  email = signal('');   // champ 1 : signal + [(ngModel)]
  name = signal('');    // champ 2 : relié au model() de l'enfant
  sent = signal(false);

  submit() {
    this.sent.set(true);
  }

  reset() {
    this.email.set('');
    this.name.set('');
    this.sent.set(false);
  }
}