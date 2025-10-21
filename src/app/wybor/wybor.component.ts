import { Component } from '@angular/core';
import { Wybor } from '../wybor';
import { WyborService } from '../wybor.service';

@Component({
  selector: 'app-wybor',
  standalone: true,
  imports: [],
  templateUrl: './wybor.component.html',
  styleUrl: './wybor.component.css'
})
export class WyborComponent {
  galeria:Wybor[]=[]
  constructor(private serwis:WyborService){
    this.galeria=this.serwis.getWybrane()
  }
}
