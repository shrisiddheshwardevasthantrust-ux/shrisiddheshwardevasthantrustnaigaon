import { Component, Input } from '@angular/core';

import { QUICK_ACTIONS, QuickActionItem } from '../../data/temple-data';

@Component({
  selector: 'app-quick-actions',
  standalone: true,
  imports: [],
  templateUrl: './quick-actions.component.html',
  styleUrl: './quick-actions.component.scss'
})
export class QuickActionsComponent {
  @Input() lang: 'en' | 'mr' = 'mr';
  actions: QuickActionItem[] = QUICK_ACTIONS;
}
