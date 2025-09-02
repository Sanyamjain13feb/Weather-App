import { Component, OnInit } from '@angular/core';
import { WeatherService } from '../weather.service';


@Component({
  selector: 'app-weather',
  templateUrl: './weather.component.html',
  styleUrls: ['./weather.component.css']
})
export class WeatherComponent implements OnInit {
city :string='';
weatherData:any;
error:string='';
  constructor(private weatherService:WeatherService) { }

  ngOnInit(): void {
    this.getWeather();

  }

  getWeather(){
    this.weatherService.getWeather(this.city).subscribe({
      next:(data)=>{
        console.log(data);
    
        this.weatherData=data;
        
      },
    
    })

  }
    onCityChange(event:Event){
      const input=event.target as HTMLInputElement;
      this.city=input.value;
    }



  }
  


