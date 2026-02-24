import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent implements OnInit {

  annio: string = "";
  constructor() { 
    this.annio = new Date().getFullYear().toString();
  }

  ngOnInit(): void {
  }

}
