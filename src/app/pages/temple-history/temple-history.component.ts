import {Component, ChangeDetectionStrategy, signal} from '@angular/core';
interface HistorySection {
  title: string;
  description: string;
  icon: string;
}
interface TimelineItem {
  year: string;
  title: string;
  description: string;
}
@Component({
  selector: 'app-temple-history',
  templateUrl: './temple-history.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './temple-history.component.scss'
})
export class TempleHistoryComponent {

  historySections = signal<HistorySection[]>([
    {
      title: 'मंदिराचा ऐतिहासिक वारसा',
      description:
              'स्थानिक परंपरेनुसार श्री सिद्धेश्वर देवस्थानाला अनेक शतकांचा इतिहास लाभलेला आहे. मंदिर परिसरातील बारवेवरील शिलालेखात १६व्या शतकाचा उल्लेख असल्याची माहिती आहे.',
      icon: 'bi-bank'
    },
    {
      title: 'प्राचीन स्थापत्यकला',
      description:
              'मंदिराची वास्तुरचना प्राचीन हेमाडपंथी शैलीशी साधर्म्य दर्शवणारी असल्याचे स्थानिक जाणकार सांगतात. दगडी बांधकाम आणि वैशिष्ट्यपूर्ण रचना मंदिराचे वेगळेपण दर्शवतात.',
      icon: 'bi-bricks'
    },
    {
      title: 'श्री सिद्धेश्वर आणि माता जोगेश्वरी',
      description:
              'श्री सिद्धेश्वर महाराज तथा सिद्धनाथ आणि कालभैरव स्वरूप तसेच माता जोगेश्वरी ही देवस्थानाची प्रमुख आराध्य दैवते आहेत. भाविकांची श्रद्धा पिढ्यान्‌पिढ्या कायम आहे.',
      icon: 'bi-flower1'
    },
    {
      title: 'छत्रपती शिवाजी महाराजांची आख्यायिका',
      description:
              'स्थानिक ज्येष्ठ नागरिक आणि जाणकारांच्या सांगण्यानुसार छत्रपती शिवाजी महाराजांनी या देवस्थानाला भेट दिली होती, अशी आख्यायिका प्रचलित आहे.',
      icon: 'bi-shield-fill'
    },
    {
      title: 'चैत्र पौर्णिमा यात्रा',
      description:
              'दरवर्षी चैत्र पौर्णिमेला श्री सिद्धेश्वर महाराज आणि माता जोगेश्वरी यांची यात्रा भरते. या यात्रेतील मानाच्या काठ्यांची शिखर भेट स्पर्धा विशेष आकर्षण असते.',
      icon: 'bi-calendar-heart'
    },
    {
      title: 'ट्रस्टची स्थापना आणि विकास',
      description:
              'श्री सिद्धेश्वर देवस्थान ट्रस्ट, नायगाव यांची स्थापना सन १९९१ मध्ये झाली. देवस्थानाचे जतन, व्यवस्थापन आणि विकासासाठी ट्रस्ट कार्यरत आहे.',
      icon: 'bi-building'
    }
  ]);


  milestones = signal<TimelineItem[]>([
    {
      year: '१६वे शतक',
      title: 'शिलालेखातील ऐतिहासिक संदर्भ',
      description:
              'मंदिर परिसरातील बारवेवरील शिलालेखात १६व्या शतकाचा उल्लेख असल्याची माहिती आहे.'
    },
    {
      year: '१९९१',
      title: 'देवस्थान ट्रस्टची स्थापना',
      description:
              'श्री सिद्धेश्वर देवस्थान ट्रस्ट, नायगाव यांची स्थापना झाली.'
    },
    {
      year: 'आज',
      title: 'श्रद्धा, सेवा आणि परंपरा',
      description:
              'मंदिराच्या धार्मिक परंपरा जतन करण्यासाठी आणि देवस्थानाच्या विकासासाठी कार्य सुरू आहे.'
    }
  ]);

  galleryImages = signal([
    {
      src: 'assets/images/temple/temple-1.jpg',
      alt: 'श्री सिद्धेश्वर मंदिर'
    },
    {
      src: 'assets/images/temple/temple-2.jpg',
      alt: 'मंदिर परिसर'
    },
    {
      src: 'assets/images/temple/temple-3.jpg',
      alt: 'मंदिरातील धार्मिक वातावरण'
    }
  ]);

  readonly videoUrl =
          'https://www.youtube.com/watch?v=FdggA5ZTfaU';

  openVideo(videoUrl: string): void {
    window.open(
            videoUrl,
            '_blank',
            'noopener,noreferrer'
    );
  }

}
