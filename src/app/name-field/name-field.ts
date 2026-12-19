import { Component, model } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-name-field',
  imports: [FormsModule],
  templateUrl: './name-field.html',
  styleUrl: './name-field.css'
})
export class NameField {
  // model() = input + output : compatible avec [(value)]
  value = model('');
}