import { ChangeDetectionStrategy, Component, input, InputSignal, output, OutputEmitterRef } from "@angular/core";

@Component({
  imports: [],
  selector: "app-picture-details",
  styleUrl: "./picture-details.css",
  templateUrl: "./picture-details.html",
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PictureDetails {
  public imatge: InputSignal<any> = input.required<any>();
  public favorit: OutputEmitterRef<void> = output();
  public tancar: OutputEmitterRef<void> = output();

  marcarFavorit() {
    this.favorit.emit();
  }

  tancarDetalls() {
    this.tancar.emit();
  }
}
