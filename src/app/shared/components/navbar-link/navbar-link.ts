import { Component, Input } from '@angular/core';
import { NavbarTitle } from "../navbar-title/navbar-title";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-navbar-link',
  imports: [RouterLink],
  templateUrl: './navbar-link.html',
  styleUrl: './navbar-link.css',
})
export class NavbarLink {
  @Input() fragments: string[] = [];
  @Input() title: string = '';
}
