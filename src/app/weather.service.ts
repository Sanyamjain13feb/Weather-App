import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http'
import { Observable } from 'rxjs';



@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  private apikey='10fcf97cead27c0ab324c7b9b0d71eaa';  //Get it from https://openweathermap.org/api
  private apiUrl='https://api.openweathermap.org/data/2.5/weather';
  constructor(private httpClient :HttpClient) { }

  getWeather(city:String):Observable<any>{
    return this.httpClient.get(`${this.apiUrl}?q=${city}&appid=${this.apikey}&units=metric`);
  }

}
