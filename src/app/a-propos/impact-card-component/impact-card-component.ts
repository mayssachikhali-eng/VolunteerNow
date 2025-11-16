import { Component, Input, OnChanges, SimpleChanges, OnDestroy } from '@angular/core';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-impact-card-component',
  imports: [],
  templateUrl: './impact-card-component.html',
  styleUrl: './impact-card-component.css',
})
export class ImpactCardComponent implements OnChanges, OnDestroy {
  @Input() icon!: string;
  @Input() value!: number;
  @Input() label!: string;

  displayValue = 0;
  private counterInterval?: ReturnType<typeof setInterval>;

  ngOnChanges(changes: SimpleChanges): void {
    if ('value' in changes && this.isValidValue()) {
      this.startCounter();
    }
  }

  ngOnDestroy(): void {
    this.clearCounterInterval();
  }

  private startCounter(): void {
    this.clearCounterInterval();

    if (!this.isValidValue()) {
      return;
    }

    const duration = 1500;
    const steps = 60;
    const increment = this.value / steps;

    let currentStep = 0;

    this.displayValue = 0;

    this.counterInterval = setInterval(()=>{

      currentStep++;

      this.displayValue = Math.floor(increment * currentStep);

      if (currentStep >= steps) {
        this.displayValue = this.value;
        this.clearCounterInterval();
      }
    }, duration / steps);
  }

  private isValidValue(): boolean {
    return typeof this.value === 'number' && !isNaN(this.value);
  }

  private clearCounterInterval(): void {
    if (this.counterInterval) {
      clearInterval(this.counterInterval);
      this.counterInterval = undefined;
    }
  }
}
