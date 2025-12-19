import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { BlogService, Blog } from '../../Service/blogs';

interface BlogPost { title: string; excerpt: string; image: string; link?: string; publishDate: string }

@Component({
  selector: 'app-blogs',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './blogs.html',
  styleUrls: ['./blogs.css'],
})
export class Blogs {
  blogPosts: Blog[] = [];

  constructor(private blogService: BlogService) {
    this.blogPosts = blogService.getBlogs();
  }
}
