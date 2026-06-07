import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

   projects = [
  {
    title:'Pokiri',
    description:'A dynamic Lead role'
  },
  {
    title:'Varanasi',
    description:'A mythological film'
  }
 ];

}
