import { Component, signal } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { Header } from "./view/header/header";
import { PictureGallery } from "./view/picture-gallery/picture-gallery";

@Component({
  imports: [RouterOutlet, Header, PictureGallery],
  selector: "app-root",
  styleUrl: "./app.css",
  templateUrl: "./app.html",
})
export class App {
  protected readonly title = signal("dawllery");
}
