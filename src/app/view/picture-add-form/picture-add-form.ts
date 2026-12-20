import { ChangeDetectionStrategy, Component, output, OutputEmitterRef } from "@angular/core";
import { FormsModule } from "@angular/forms";

@Component({
  imports: [FormsModule],
  selector: "app-picture-add-form",
  styleUrl: "./picture-add-form.css",
  templateUrl: "./picture-add-form.html",
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PictureAddForm {
  public afegir: OutputEmitterRef<any> = output();
  public tancar: OutputEmitterRef<void> = output();

  id: string = "";
  url: string = "";
  title: string = "";
  location: string = "";
  description: string = "";
  error: string = "";

  afegirImatge() {
    if(this.id == "" || this.url == "" || this.title == "" || this.location == "" || this.description == "") {
      this.error = "Has d'omplir tots els camps";
      return;
    }

    this.afegir.emit({
      id: this.id,
      url: this.url,
      title: this.title,
      location: this.location,
      description: this.description,
      favorite: false
    });

    this.esborrar();
  }

  esborrar() {
    this.id = "";
    this.url = "";
    this.title = "";
    this.location = "";
    this.description = "";
    this.error = "";
  }

  cancelar() {
    this.esborrar();
    this.tancar.emit();
  }
}
