import {Component, ChangeDetectionStrategy, computed, signal, HostListener} from '@angular/core';
interface TrustActivity {
  title: string;
  description: string;
  image: string;
  icon: string;
}

interface Trustee {
  name: string;
  designation: string;
  image: string;
  description: string;
}

@Component({
  selector: 'app-about-us',
  imports: [],
  templateUrl: './about-us.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './about-us.component.scss'
})
export class AboutUsComponent {
  readonly activities = signal<TrustActivity[]>([
    {
      title: 'देवस्थान व्यवस्थापन',
      description:
              'श्री सिद्धेश्वर देवस्थानाची देखभाल, व्यवस्थापन, स्वच्छता आणि विकासासाठी विविध उपक्रम राबविणे.',
      image: 'assets/images/temple-hero.jpeg',
      icon: 'bi bi-building'
    },
    {
      title: 'धार्मिक उत्सव व कार्यक्रम',
      description:
              'विविध धार्मिक सण, उत्सव, पूजा, आरती आणि पारंपरिक कार्यक्रमांचे आयोजन करणे.',
      image: 'assets/images/diwali.jpeg',
      icon: 'bi bi-flower1'
    },
    {
      title: 'शैक्षणिक उपक्रम',
      description:
              'स्थानिक विद्यार्थ्यांना शिक्षणाच्या सुविधा उपलब्ध करून देण्यासाठी शैक्षणिक विकासास प्रोत्साहन देणे.',
      image: 'assets/images/school.jpeg',
      icon: 'bi bi-book'
    },
    {
      title: 'सामाजिक व सामुदायिक कार्य',
      description:
              'स्थानिक समाजाच्या कल्याणासाठी आणि गावाच्या सर्वांगीण विकासासाठी प्रयत्न करणे.',
      image: 'assets/images/republic_day.jpeg',
      icon: 'bi bi-people'
    }
  ]);

  trustees = signal<Trustee[]>([
    {
      name: 'दत्तात्रय कड',
      designation: 'अध्यक्ष',
      image: 'assets/images/datta-kad.jpg',
      description: 'देवस्थान ट्रस्टच्या कार्याचे मार्गदर्शन आणि व्यवस्थापन.'
    },
    {
      name: 'अतुल खेसे',
      designation: 'उपाध्यक्ष',
      image: 'assets/trustees/atul-khese.jpg',
      description: ''
    },
    {
      name: 'बाळासाहेब शेंडगे',
      designation: 'सचिव',
      image: 'assets/trustees/balasaheb-shendge.jpg',
      description: ''
    },
    {
      name: 'बाळासाहेब भागवत',
      designation: 'खजिनदार',
      image: 'assets/trustees/balasaheb-bhagwat.jpg',
      description: ''
    },
    {
      name: 'प्रवीण चोपडा',
      designation: 'विश्वस्त',
      image: 'assets/trustees/pravin-chopda.jpg',
      description: ''
    },
    {
      name: 'दशरथ ठवाळ',
      designation: 'विश्वस्त',
      image: 'assets/trustees/dashrath-thawal.jpg',
      description: ''
    },
    {
      name: 'भाऊसाहेब कड',
      designation: 'विश्वस्त',
      image: 'assets/trustees/bhausaheb-kad.jpg',
      description: ''
    }
  ]);

  readonly missionPoints = [
    'धार्मिक परंपरा आणि संस्कृतीचे जतन व संवर्धन करणे.',
    'देवस्थानाची देखभाल व विकास साधणे.',
    'शैक्षणिक आणि सामाजिक विकासाला प्रोत्साहन देणे.',
    'धार्मिक उत्सव आणि सांस्कृतिक कार्यक्रमांचे आयोजन करणे.'
  ];

  readonly visionPoints = [
    'भक्ती, संस्कृती आणि समाजसेवेचे केंद्र निर्माण करणे.',
    'नायगावच्या शैक्षणिक व सामाजिक विकासासाठी प्रयत्न करणे.',
    'भावी पिढ्यांसाठी धार्मिक आणि सांस्कृतिक परंपरा जतन करणे.',
    'एक सशक्त आणि एकजूट समाज निर्माण करणे.'
  ];

  readonly selectedTrustee = signal<Trustee | null>(null);

  readonly trusteeCount = computed(
          () => this.trustees().length
  );

  openTrustee(trustee: Trustee): void {
    this.selectedTrustee.set(trustee);
  }

  closeTrustee(): void {
    this.selectedTrustee.set(null);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeTrustee();
  }
}
