import { ChangeDetectionStrategy, Component, signal, WritableSignal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { IMAGES_DATA } from "../../model/images_data";
import { PictureDetails } from "../picture-details/picture-details";
import { PictureAddForm } from "../picture-add-form/picture-add-form";

@Component({
  imports: [FormsModule, PictureDetails, PictureAddForm],
  selector: "app-picture-gallery",
  styleUrl: "./picture-gallery.css",
  templateUrl: "./picture-gallery.html",
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PictureGallery {
  private readonly PER_PAGINA: number = 3;

  imatges: WritableSignal<any[]> = signal([]);
  imatgeSel: WritableSignal<any> = signal(null);
  mostrarFormulari: WritableSignal<boolean> = signal(false);
  inici: WritableSignal<number> = signal(0);

  cerca: string = "";


  constructor() {
    let guardades = localStorage.getItem("IMATGES");

    if(guardades != null) {
      this.imatges.set(JSON.parse(guardades));
    }else{
      this.imatges.set(IMAGES_DATA);
    }
  }

  guardar() {
    localStorage.setItem("IMATGES", JSON.stringify(this.imatges()));
  }

  filtrar(): any[] {
    let text = this.cerca.toLowerCase();

    if(text == "") {
      return this.imatges();
    }

    return this.imatges().filter((imatge: any) => {
      return imatge.title.toLowerCase().includes(text) || imatge.location.toLowerCase().includes(text);
    });
  }

  visibles(): any[] {
    return this.filtrar().slice(this.inici(), this.inici() + this.PER_PAGINA);
  }

  anterior() {
    if(this.inici() > 0) {
      this.inici.update((pos) => pos - 1);
    }
  }

  seguent() {
    if(this.inici() + this.PER_PAGINA < this.filtrar().length) {
      this.inici.update((pos) => pos + 1);
    }
  }

  seleccionar(imatge: any) {
    this.imatgeSel.set(imatge);
    this.mostrarFormulari.set(false);
  }

  tancarDetalls() {
    this.imatgeSel.set(null);
  }

  obrirFormulari() {
    this.imatgeSel.set(null);
    this.mostrarFormulari.set(true);
  }

  tancarFormulari() {
    this.mostrarFormulari.set(false);
  }

  canviarFavorit(imatge: any, event: Event) {
    event.stopPropagation();

    imatge.favorite = !imatge.favorite;
    this.imatges.update((llista) => [...llista]);
    this.guardar();
  }

  canviarFavoritSeleccionat() {
    let imatge = this.imatgeSel();

    if(imatge != null) {
      imatge.favorite = !imatge.favorite;
      this.imatges.update((llista) => [...llista]);
      this.guardar();
    }
  }

  afegirImatge(imatge: any) {
    this.imatges.update((llista) => [...llista, imatge]);
    this.guardar();

    //aixo es perque es vegi la imatge nova a la ultima pagina
    this.cerca = "";
    this.inici.set(Math.max(0, this.imatges().length - this.PER_PAGINA));
  }
}
