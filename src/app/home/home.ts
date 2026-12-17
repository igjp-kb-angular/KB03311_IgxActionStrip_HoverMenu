import { ChangeDetectionStrategy, Component, ElementRef, viewChild } from '@angular/core';
import { IgxActionStripComponent } from '@infragistics/igniteui-angular/action-strip';
import { IgxButtonDirective } from '@infragistics/igniteui-angular/directives';
import { IgxIconComponent } from '@infragistics/igniteui-angular/icon';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxActionStripComponent, IgxButtonDirective, IgxIconComponent],
})
export class Home {
  protected readonly actionStrip = viewChild.required(IgxActionStripComponent);
  private readonly paragraph = viewChild.required<ElementRef<HTMLElement>>('myParagraph');

  protected textDelete() {
    this.paragraph().nativeElement.classList.add('text-strike-through');
  }

  protected textRestore() {
    this.paragraph().nativeElement.classList.remove('text-strike-through');
  }
}
