import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Api {
  constructor(private http: HttpClient) {}

  private url: string = 'https://localhost:7239/api';

  register(regBody: any) {
    return this.http.post(this.url + '/auth/register', regBody);
  }

  login(loginBody: any) {
    return this.http.post(this.url + '/auth/login', loginBody);
  }

  getAllPosts() {
    return this.http.get(this.url + '/posts/all');
  }

  togglePostLike(id: number) {
    return this.http.post(this.url + `/posts/${id}/like`, {});
  }

  getUser() {
    return this.http.get(this.url + '/user');
  }

  createPost(body: any) {
    return this.http.post(this.url + '/posts/create', body);
  }

  editPost(id: any, body: any) {
    return this.http.put(this.url + `/posts/edit/${id}`, body);
  }

  deletePost(id: any) {
    return this.http.delete(this.url + `/posts/delete/${id}`);
  }
}
