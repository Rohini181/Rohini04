import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

   name = "Mahesh Babu";

 role = "Indian Actor | Film Producer";

 imageUrl = 'assets/Mahesh.jpg';

 showButton = true;

 contactMe(){
   alert("Thanks for Contacting Me");
 }

}
