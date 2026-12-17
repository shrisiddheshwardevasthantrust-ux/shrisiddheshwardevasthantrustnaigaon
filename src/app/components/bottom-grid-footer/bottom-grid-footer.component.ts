import { Component, Input, ChangeDetectionStrategy } from '@angular/core';


@Component({
  selector: 'app-bottom-grid-footer',
  standalone: true,
  imports: [],
  templateUrl: './bottom-grid-footer.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './bottom-grid-footer.component.scss'
})
export class BottomGridFooterComponent {
  @Input() lang: 'en' | 'mr' = 'mr';
}
