import { Component } from '@angular/core';
import {DomSanitizer, SafeResourceUrl} from "@angular/platform-browser";

@Component({
  imports: [],
  selector: 'app-contact-us',
  styleUrl: './contact-us.component.scss',
  templateUrl: './contact-us.component.html',
})
export class ContactUsComponent {
  phone = '';
  email = '';

  address =
          'श्री सिद्धेश्वर देवस्थान, नायगाव, ता. पुरंदर, जि. पुणे, महाराष्ट्र - 412104';

  mapUrl =
          'https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d682.7385268966343!2d74.23702011909724!3d18.365419776564377!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sin!4v1797319867819!5m2!1sen!2sin';

  safeMapUrl: SafeResourceUrl;

  directionsUrl =
          'https://www.google.com/maps/dir/?api=1&destination=18.365419776564377,74.23702011909724&travelmode=driving';

  constructor(private sanitizer: DomSanitizer) {
    this.safeMapUrl =
            this.sanitizer.bypassSecurityTrustResourceUrl(this.mapUrl);
  }
}
