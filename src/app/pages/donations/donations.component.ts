import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-donations',
  imports: [],
  templateUrl: './donations.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './donations.component.scss'
})
export class DonationsComponent {
  donationWorks = [
    {
      icon: 'bi-building',
      title: 'मंदिर देखभाल व जीर्णोद्धार',
      description:
              'मंदिराची नियमित देखभाल, आवश्यक दुरुस्ती, वास्तूचे जतन आणि मंदिर परिसराचे सुशोभीकरण.',
      image: 'assets/images/donation/temple-renovation.jpg'
    },
    {
      icon: 'bi-flower1',
      title: 'धार्मिक उत्सव व यात्रा',
      description:
              'चैत्र पौर्णिमा यात्रा, महापूजा, महाआरती आणि विविध धार्मिक कार्यक्रमांच्या आयोजनासाठी सहकार्य.',
      image: 'assets/images/donation/festival-work.jpg'
    },
    {
      icon: 'bi-people',
      title: 'भाविकांसाठी सुविधा',
      description:
              'मंदिरात येणाऱ्या भाविकांसाठी स्वच्छता, पिण्याचे पाणी आणि आवश्यक सोयीसुविधा.',
      image: 'assets/images/donation/devotee-facilities.jpg'
    },
    {
      icon: 'bi-lamp',
      title: 'धार्मिक परंपरांचे जतन',
      description:
              'मंदिरातील धार्मिक विधी, पूजा-अर्चा आणि पारंपरिक धार्मिक परंपरा जपण्यासाठी योगदान.',
      image: 'assets/images/donation/temple-puja.jpg'
    }
  ];
}
