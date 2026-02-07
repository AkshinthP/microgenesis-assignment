import { Component, OnDestroy, OnInit, signal, Inject, PLATFORM_ID, NgZone } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

interface Product {
  name: string;
  price: string;
  originalPrice: string;
  image: string;
  rating: number;
  sale?: boolean;
}

@Component({
  selector: 'app-bestselling',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bestselling.component.html',
  styleUrl: './bestselling.component.scss'
})
export class BestsellingComponent implements OnInit, OnDestroy {
  products: Product[] = [
    {
      name: 'Stylish Cricket & Walking Light Weight Shoes',
      price: '$140.00',
      originalPrice: '$280',
      image: 'assets/products/shoe1.png',
      rating: 4,
      sale: true
    },
    {
      name: 'Combo Pack of 2 Sports Shoes Running Shoes',
      price: '$280.00',
      originalPrice: '$320',
      image: 'assets/products/shoe2.png',
      rating: 4
    },
    {
      name: 'Combo Pack of 2 Sports Shoes Running Shoes',
      price: '$280.00',
      originalPrice: '$320',
      image: 'assets/products/shoe2.png',
      rating: 4
    },
    {
      name: 'Men\'s Running Shoes',
      price: '$120.00',
      originalPrice: '$200',
      image: 'assets/products/shoe1.png',
      rating: 5,
      sale: true
    },
    {
      name: 'Casual Sneakers',
      price: '$90.00',
      originalPrice: '$150',
      image: 'assets/products/shoe2.png',
      rating: 3
    }
  ];

  currentIndex = signal(0);
  private autoSlideInterval: any;

  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private ngZone: NgZone
  ) { }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.startAutoSlide();
    }
  }

  ngOnDestroy() {
    this.stopAutoSlide();
  }

  startAutoSlide() {
    this.ngZone.runOutsideAngular(() => {
      this.autoSlideInterval = setInterval(() => {
        this.ngZone.run(() => {
          this.next();
        });
      }, 3000);
    });
  }

  stopAutoSlide() {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
    }
  }

  next() {
    // Show 3 items at a time. Max index is length - 3.
    const maxIndex = this.products.length - 3;
    this.currentIndex.update(index => index >= maxIndex ? 0 : index + 1);
  }

  prev() {
    const maxIndex = this.products.length - 3;
    this.currentIndex.update(index => index <= 0 ? maxIndex : index - 1);
  }

  getStars(rating: number): boolean[] {
    return Array(5).fill(false).map((_, i) => i < rating);
  }
}
