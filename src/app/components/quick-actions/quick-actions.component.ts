import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { QUICK_ACTIONS, QuickActionItem } from '../../data/temple-data';

@Component({
  selector: 'app-quick-actions',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './quick-actions.component.html',
  styleUrl: './quick-actions.component.scss'
})
export class QuickActionsComponent {
  @Input() lang: 'en' | 'mr' = 'en';
  actions: QuickActionItem[] = QUICK_ACTIONS;
}
