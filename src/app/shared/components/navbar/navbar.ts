import { Component, Input } from '@angular/core';
import { NavbarLink } from "../navbar-link/navbar-link";
import { NavbarTitle } from "../navbar-title/navbar-title";

export interface NavbarLinkProps {
    linkFragments: string[]
    title: string;
}

@Component({
  selector: 'app-navbar',
  imports: [NavbarLink, NavbarTitle],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  @Input() title = '';

  @Input() links: NavbarLinkProps[] = [];


}
