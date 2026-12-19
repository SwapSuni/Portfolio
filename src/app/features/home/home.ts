import { Component } from '@angular/core';
import { Hero } from './sections/hero/hero';
import {About} from './sections/about/about';
import { Experience } from './sections/experience/experience';
import { Skills } from './sections/skills/skills';
import { Projects } from './sections/projects/projects';
import { Contact } from './sections/contact/contact';
import { Footer } from './sections/footer/footer';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Hero, About, Experience, Skills, Projects, Contact, Footer],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {}