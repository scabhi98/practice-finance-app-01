import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar, NavbarLinkProps } from './shared/components/navbar/navbar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('My Finance App');
  links: NavbarLinkProps[] = [
    {
      linkFragments: ['dashboard'],
      title: 'Dashboard'
    },
    {
      linkFragments: ['tasks'],
      title: 'Tasks'
    },
    {
      linkFragments: ['reports'],
      title: 'Reports'
    },
    {
      linkFragments: ['settings'],
      title: 'Settings'
    }
  ];
}
