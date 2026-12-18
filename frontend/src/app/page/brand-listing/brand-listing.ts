import { Component, inject, OnInit } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { BrandResponse, BrandService } from '../../service/brand-service';
import { ToastService } from '../../service/toast-service';

@Component({
  imports: [Navbar],
  selector: 'app-brand-listing',
  styleUrl: './brand-listing.css',
  templateUrl: './brand-listing.html',
})
export class BrandListing implements OnInit {
  private brandService = inject(BrandService);
  private toastService = inject(ToastService); 

  brands: BrandResponse[] = [];

  constructor() {}

  async listBrands() {
    try {
      await (await this.brandService.listBrands()).forEach((brand) => {
        this.brands.push(brand);
      });

      console.log(this.brands);
    } catch (error) {
      if (error instanceof Error) {
        this.toastService.error(error.message);
      }
    }
  }

  atualizar(brand: BrandResponse) {
    console.log(brand.id)
  }

  ngOnInit(): void {
    this.listBrands();
  }
}
