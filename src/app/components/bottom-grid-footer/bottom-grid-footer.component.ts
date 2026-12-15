import { Component, Input } from '@angular/core';


@Component({
  selector: 'app-bottom-grid-footer',
  standalone: true,
  imports: [],
  templateUrl: './bottom-grid-footer.component.html',
  styleUrl: './bottom-grid-footer.component.scss'
})
export class BottomGridFooterComponent {
  @Input() lang: 'en' | 'mr' = 'mr';
}
