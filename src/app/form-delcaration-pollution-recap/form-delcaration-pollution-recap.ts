import { Component, Input } from '@angular/core';
import { SubmittedPollution } from '../submittedPollution/submitted-pollution';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-form-delcaration-pollution-recap',
  imports: [DatePipe],
  templateUrl: './form-delcaration-pollution-recap.html',
  styleUrl: './form-delcaration-pollution-recap.scss'
})
export class FormDelcarationPollutionRecap {

  @Input({ required: true }) pollution : SubmittedPollution = new SubmittedPollution
  
}
