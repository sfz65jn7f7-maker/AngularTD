import { Component, inject, signal } from '@angular/core';
import { Header } from './header/header';
import { TaskList } from './task-list/task-list';
import { SignalDemo } from './signal-demo/signal-demo';
import { Shop } from './shop/shop';
import { Cart } from './cart/cart';
import { SignupForm } from './signup-form/signup-form';
import { CartService } from './services/cart.service';

@Component({
  imports: [Header, TaskList, SignalDemo, Shop, Cart, SignupForm],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('my-project');
  cart = inject(CartService);
  page = signal<'tasks' | 'shop' | 'cart' | 'form' | 'demo'>('tasks');
}