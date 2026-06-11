import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <p>© {{ year }} ShopEasy. All rights reserved.</p>
    </footer>
  `,
  styles: [`
    .footer {
      background: #222;
      color: #aaa;
      text-align: center;
      padding: 20px;
      font-size: 14px;
      margin-top: auto;
      width: 100%;
    }
  `]
})
export class FooterComponent {
  year = new Date().getFullYear();
}
