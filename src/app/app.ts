import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormDelcarationPollution } from './form-delcaration-pollution/form-delcaration-pollution';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormDelcarationPollution],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('TP02-Alix-MIEHE');
}
