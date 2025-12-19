import { Injectable } from '@angular/core';

export interface Blog {
  id: number;
  title: string;
  content: string;
  category: string;
  author: string;
  date: string;
  image?: string;
}

@Injectable({ providedIn: 'root' })
export class BlogService {
  private blogs: Blog[] = [];
  private id = 1;

  constructor() {
    // Seed with a couple of sample posts so admin UI isn't empty
    this.addBlog({
      title: 'Welcome to Optimistic PR',
      content: 'This is the first admin post. Edit or delete to experiment with the admin dashboard.',
      category: 'Announcements',
      author: 'System',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80'
    });

    this.addBlog({
      title: 'Event Trends 2025',
      content: 'Key trends shaping experiences in 2025.',
      category: 'Trends',
      author: 'Editorial',
      image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587200?auto=format&fit=crop&w=900&q=80'
    });
  }

  getBlogs() {
    return this.blogs;
  }

  addBlog(blog: Omit<Blog, 'id' | 'date'>) {
    this.blogs.push({
      ...blog,
      id: this.id++,
      date: new Date().toLocaleDateString()
    });
  }

  updateBlog(id: number, changes: Partial<Omit<Blog, 'id' | 'date'>>) {
    const idx = this.blogs.findIndex(b => b.id === id);
    if (idx === -1) return false;
    this.blogs[idx] = {
      ...this.blogs[idx],
      ...changes
    };
    return true;
  }

  deleteBlog(id: number) {
    this.blogs = this.blogs.filter(b => b.id !== id);
  }
}
