import { Component, ChangeDetectionStrategy, OnInit, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ScrollRevealDirective } from '@app/shared/directives';

@Component({
  selector: 'app-hero-section',
  imports: [ScrollRevealDirective, RouterModule],
  templateUrl: './hero-section.component.html',
  styleUrls: ['./hero-section.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroSectionComponent implements OnInit {
  nameText = signal('');
  titleText = signal('');
  
  private readonly name = 'BILAL ASGHAR';
  private readonly title = 'Frontend Developer';
  private readonly typingSpeed = 100; // milliseconds per character
  private readonly erasingSpeed = 50; // milliseconds per character (faster for erasing)
  private readonly delayBetweenTexts = 1000; // delay before starting second text
  private readonly delayBeforeErase = 2000; // delay before erasing after both texts are complete
  private readonly delayBeforeRestart = 500; // delay before restarting the animation

  ngOnInit(): void {
    this.startTypingAnimation();
  }

  private startTypingAnimation(): void {
    // Type the name first
    this.typeText(this.name, this.nameText, () => {
      // After name is complete, wait then type the title
      setTimeout( () => {
        this.typeText(this.title, this.titleText, () => {
          // After both texts are complete, wait then start erasing
          setTimeout( () => {
            this.eraseAndRestart();
          }, this.delayBeforeErase );
        });
      }, this.delayBetweenTexts );
    });
  }

  private typeText( text: string, signalRef: typeof this.nameText | typeof this.titleText, onComplete: () => void ): void {
    let index = 0;
    const interval = setInterval(() => {
      if (index < text.length) {
        signalRef.set(text.substring(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
        onComplete();
      }
    }, this.typingSpeed);
  }

  private eraseText( signalRef: typeof this.nameText | typeof this.titleText, onComplete: () => void ): void {
    const currentText = signalRef();
    if ( currentText.length === 0 ) {
      onComplete();
      return;
    }

    let index = currentText.length;
    const interval = setInterval(() => {
      if ( index > 0 ) {
        signalRef.set( currentText.substring( 0, index - 1 ) );
        index--;
      } else {
        clearInterval( interval );
        onComplete();
      }
    }, this.erasingSpeed );
  }

  private eraseAndRestart(): void {
    // Erase title first, then name
    this.eraseText( this.titleText, () => {
      setTimeout( () => {
        this.eraseText( this.nameText, () => {
          // After both are erased, wait then restart
          setTimeout( () => {
            this.startTypingAnimation();
          }, this.delayBeforeRestart );
        });
      }, 300);
    });
  }
}
