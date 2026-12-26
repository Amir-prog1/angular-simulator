import { Component, EventEmitter, Input, Output } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { PhonePipe } from '../../shared/pipes/phone.pipe';
import { BoldDirective } from '../../shared/directives/bold.directive';
import { GradientDirective } from '../../shared/directives/gradient.directive';
import { User } from '../../models/user';

@Component({
  selector: 'app-user-card',
  standalone: true,
  imports: [UpperCasePipe, PhonePipe, BoldDirective, GradientDirective],
  templateUrl: './user-card.component.html',
  styleUrl: './user-card.component.scss',
})
export class UserCardComponent {

  @Input({ required: true }) user!: User;
  @Output() deleteUser: EventEmitter<number> = new EventEmitter<number>();

  onDelete(): void {
    this.deleteUser.emit(this.user.id);
  }

}