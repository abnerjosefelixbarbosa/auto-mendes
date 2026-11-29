import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { firstValueFrom } from "rxjs";
import { Model } from "../model/model";

interface ModelRequest {
  name: string | null;
  brandName: string | null | undefined;
}

@Injectable({
  providedIn: 'root',
})
export class ModelService {
  private url = 'http://localhost:8080';

  constructor(private http: HttpClient) {}

  registerModel(model: Model): Promise<Model> {
    const request: ModelRequest = {
      name: model.name,
      brandName: model.brand?.name 
    };

    return firstValueFrom(this.http.post<Model>(`${this.url}/models`, request));
  }
}