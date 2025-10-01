import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Auth } from './auth/auth';
import { Api } from '../../services/api';
import { User } from '../../interfaces/interface';
import { Post } from './post/post';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { Tools } from '../../services/tools';

@Component({
  selector: 'app-nav',
  imports: [
    RouterModule,
    Auth,
    Post,
    NzDropDownModule,
    NzButtonModule,
    NzMenuModule,
  ],
  templateUrl: './nav.html',
  styleUrl: './nav.scss',
})
export class Nav implements OnInit {
  constructor(private api: Api, private tools: Tools) {}

  ngOnInit(): void {
    this.getUserData();
  }

  public isValid: boolean = false;

  public toggleAuthPop: boolean = false;
  public togglePostPop: boolean = false;

  toggleauth() {
    this.toggleAuthPop = !this.toggleAuthPop;
  }

  togglePost() {
    this.togglePostPop = !this.togglePostPop;
  }

  receiveAuthData(data: boolean) {
    if (data) {
      this.toggleauth();
      this.getUserData();
    }
  }

  receivePostData(data: boolean) {
    if (data) {
      this.togglePost();
      this.getUserData();
    }
  }

  public userData?: User;
  getUserData() {
    this.api.getUser().subscribe({
      next: (data: any) => {
        console.log(data);
        this.userData = data;
        this.tools.userSubject.next(data);
        this.isValid = true;
        this.tools.triggerRefresh();
      },
      error: (error: any) => {
        console.log(error);
        this.isValid = false;
        this.tools.triggerRefresh();
      },
    });
  }

  logout() {
    sessionStorage.removeItem('psy-token');
    this.getUserData();
    this.tools.triggerRefresh();
  }
}
