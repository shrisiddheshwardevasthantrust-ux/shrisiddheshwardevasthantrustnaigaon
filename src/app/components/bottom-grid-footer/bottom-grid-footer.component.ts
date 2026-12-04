import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-bottom-grid-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bottom-grid-footer.component.html',
  styleUrl: './bottom-grid-footer.component.scss'
})
export class BottomGridFooterComponent {
  @Input() lang: 'en' | 'mr' = 'en';
}
